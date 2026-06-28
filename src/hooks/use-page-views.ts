"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { TrafficSource } from "@/lib/attribution";
import { getContentParams, getPageInfo } from "@/lib/analytics";
import { classifySource, readUtm, touchSession } from "@/lib/attribution";
import { resolveConsentStatus } from "@/lib/consent";
import { mayTrack, mixpanelPageView, mixpanelRegister, mixpanelTrack } from "@/lib/mixpanel";

// Long enough for streamed metadata to land, short enough that a page whose title really doesn't change still counts.
const TITLE_WAIT_MS = 1000;

// Reads as how the entry was reached, so a click from another entry shows as "internal_link" rather than a channel.
const CONTENT_SOURCES: Record<TrafficSource, string> = {
  internal: "internal_link",
  search: "organic_search",
  social: "social",
  ai: "ai",
  email: "email",
  referral: "referral",
  direct: "direct"
};

/*
  A client-side navigation changes the URL before Next.js swaps in the new <title>, so a view sent at once would be
  filed under the title of the page before. Sending it once the title has changed keeps them apart. A new path or
  query string is a page view; a hash-only change (TOC and heading jumps) isn't.
*/
export function usePageViews(): void {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const previousTitle = useRef<string | null>(null);
  // Only the document's first page can be credited to the referrer; every later one was reached through the site.
  const isFirstPage = useRef(true);

  useEffect(() => {
    function send(): void {
      const title = document.title;
      previousTitle.current = title;
      // Without the fragment, so one page isn't split across its anchors in reports.
      const location = new URL(window.location.href);
      location.hash = "";
      const contentParams = getContentParams(pathname);
      const page = getPageInfo(pathname);
      const referrerSource: TrafficSource = isFirstPage.current ? classifySource() : "internal";
      isFirstPage.current = false;
      const utm = readUtm();
      // Registered so the errors, rage clicks and page_leave that follow on this page can be split by what it is.
      mixpanelRegister(contentParams);
      // Resolved first so the first page of a visit carries the reader's real status, not a guess made before the
      // region answer arrived; and so no session id is stored for a reader who said no.
      resolveConsentStatus().then((consentStatus) => {
        if (!mayTrack(consentStatus)) return;

        // The contact page isn't recorded as the last page, so the form can still name the page that led to it.
        const { session, isNew } = touchSession(
          referrerSource,
          page.page_type === "contact" ? undefined : { id: page.page_id, type: page.page_type }
        );
        // On every later event, so any report can be split by session or by the channel that started it.
        mixpanelRegister({ session_id: session.id, initial_source: session.source });

        if (isNew) {
          mixpanelTrack(
            "session_started",
            {
              session_id: session.id,
              first_landing_page: session.landingPage,
              initial_source: session.source,
              initial_medium: session.medium,
              initial_campaign: session.campaign,
              utm_source: utm.utm_source
            },
            { status: consentStatus }
          );
        }

        mixpanelPageView(
          {
            page_title: title,
            page_location: location.href,
            page_type: page.page_type,
            page_slug: page.entry?.id ?? "",
            landing_page: session.landingPage,
            referrer_source: referrerSource,
            ...utm,
            ...contentParams,
            consent_status: consentStatus
          },
          consentStatus
        );

        // Its own event rather than a filtered page view, so the reading funnel starts from a single named step.
        if (page.entry) {
          mixpanelTrack(
            "entry_opened",
            {
              entry_id: page.entry.id,
              entry_title: page.entry.title,
              content_type: page.entry.type,
              content_source: CONTENT_SOURCES[referrerSource],
              ...contentParams
            },
            { status: consentStatus }
          );
        }
      });
    }

    // The first page's title is already in the server HTML, so there's nothing to wait for.
    if (previousTitle.current === null || document.title !== previousTitle.current) {
      send();
      return;
    }

    let sent = false;
    const observer = new MutationObserver(() => {
      if (document.title !== previousTitle.current) finish();
    });
    const timer = setTimeout(finish, TITLE_WAIT_MS);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });

    function finish(): void {
      if (sent) return;
      sent = true;
      observer.disconnect();
      clearTimeout(timer);
      send();
    }

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [pathname, search]);
}
