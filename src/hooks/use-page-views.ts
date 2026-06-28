"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { TrafficSource } from "@/lib/attribution";
import { getContentParams, getPageInfo } from "@/lib/analytics";
import { classifySource, readUtm, touchSession } from "@/lib/attribution";
import type { ConsentStatus } from "@/lib/consent";
import { CONSENT_GRANTED_EVENT, resolveConsentStatus } from "@/lib/consent";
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
  filed under the title of the page before. Sending it once the title has changed keeps them apart. Only a new path is
  a page view, as in the blog's own count; a new query string or hash (TOC and heading jumps) isn't.
*/
export function usePageViews(): void {
  const pathname = usePathname();
  const previousTitle = useRef<string | null>(null);
  // Only the document's first page can be credited to the referrer; every later one was reached through the site.
  const isFirstPage = useRef(true);
  // Kept until a session starts, since a reader who answers the banner a page later still came from the referrer.
  const landingSource = useRef<TrafficSource | null>(null);
  // Dropped instead of held, the page the reader accepts on would never be counted.
  const heldView = useRef<((status: ConsentStatus) => void) | null>(null);

  useEffect(() => {
    function onGranted(): void {
      heldView.current?.("granted");
      heldView.current = null;
    }

    window.addEventListener(CONSENT_GRANTED_EVENT, onGranted);
    return () => window.removeEventListener(CONSENT_GRANTED_EVENT, onGranted);
  }, []);

  useEffect(() => {
    // The page before is gone, so accepting now mustn't count it.
    heldView.current = null;
    // Kept from the start, since the reader may be on another page by the time consent or the SDK is ready.
    const { href, pathname: urlPath, search: urlSearch } = window.location;

    function send(title: string | null): void {
      const contentParams = getContentParams(pathname);
      const page = getPageInfo(pathname);
      const referrerSource: TrafficSource = isFirstPage.current ? classifySource() : "internal";
      if (isFirstPage.current) landingSource.current = referrerSource;
      isFirstPage.current = false;
      const utm = readUtm();
      // Registered so the errors, rage clicks and page_leave that follow on this page can be split by what it is.
      mixpanelRegister(contentParams);

      function sendView(consentStatus: ConsentStatus): void {
        // The contact page isn't recorded as the last page, so the form can still name the page that led to it.
        const { session, isNew } = touchSession(
          landingSource.current ?? referrerSource,
          page.page_type === "contact" ? undefined : { id: page.page_id, type: page.page_type }
        );
        landingSource.current = null;
        // On every later event, so any report can be split by session or by the channel that started it; registered
        // before session_started, so that carries them too. The page view's utm_* carry the campaign.
        mixpanelRegister({ session_id: session.id, initial_source: session.source, consent_status: consentStatus });

        if (isNew) {
          mixpanelTrack(
            "session_started",
            {
              first_landing_page: session.landingPage,
              initial_medium: session.medium,
              initial_campaign: session.campaign
            },
            { status: consentStatus }
          );
        }

        /*
          The title, the URL and the content params are sent although Mixpanel would add them itself, because it reads
          them late and would describe the next page to a reader who has moved on. The status is sent rather than left
          to the super property, which may not be registered yet on the first page.
        */
        mixpanelPageView(
          {
            ...contentParams,
            $current_url: href,
            current_url_path: urlPath,
            current_url_search: urlSearch,
            current_page_title: title,
            page_type: page.page_type,
            referrer_source: referrerSource,
            ...utm,
            consent_status: consentStatus
          },
          consentStatus
        );

        // Its own event rather than a filtered page view, so the reading funnel starts from a single named step.
        if (page.entry) {
          mixpanelTrack(
            "entry_opened",
            {
              ...contentParams,
              $current_url: href,
              entry_id: page.entry.id,
              entry_title: page.entry.title,
              content_source: CONTENT_SOURCES[referrerSource]
            },
            { status: consentStatus }
          );
        }
      }

      // Resolved first so the first page of a visit carries the reader's real status, not a guess made before the
      // region answer arrived; and so no session id is stored for a reader who said no.
      resolveConsentStatus().then((consentStatus) => {
        if (mayTrack(consentStatus)) sendView(consentStatus);
        else if (window.location.pathname === urlPath) heldView.current = sendView;
      });
    }

    // Empty for a moment while Next.js swaps the old <title> for the new one, which isn't a title to send.
    function hasNewTitle(): boolean {
      return document.title !== "" && document.title !== previousTitle.current;
    }

    // The first page's title is already in the server HTML, so there's nothing to wait for.
    if (previousTitle.current === null || hasNewTitle()) {
      previousTitle.current = document.title;
      send(document.title);
      return;
    }

    let sent = false;
    function finish(title: string | null): void {
      if (sent) return;
      sent = true;
      clearTimeout(timer);
      send(title);
    }

    // Left running after the timeout, so a title that lands late isn't mistaken for the next page's.
    const observer = new MutationObserver(() => {
      // The next page's title can arrive before this effect is cleaned up, and isn't this page's to send.
      if (window.location.pathname !== urlPath || !hasNewTitle()) return;
      observer.disconnect();
      previousTitle.current = document.title;
      finish(document.title);
    });
    const timer = setTimeout(() => finish(document.title), TITLE_WAIT_MS);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });

    // A reader who leaves before the title lands was still here; the tab may hold another page's title by now.
    function finishEarly(): void {
      finish(getPageInfo(pathname).entry?.title ?? null);
    }
    function onVisibilityChange(): void {
      if (document.visibilityState === "hidden") finishEarly();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      finishEarly();
    };
  }, [pathname]);
}
