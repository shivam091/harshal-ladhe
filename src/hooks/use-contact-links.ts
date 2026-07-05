"use client";

import { useEffect } from "react";
import { socialLinks } from "@/data/navigation";
import { getPageInfo, trackEvent } from "@/lib/analytics";
import type { PageType } from "@/lib/analytics";

// The ways a reader can get in touch or follow; the résumé and feed already have events of their own.
type ContactLinkType = "email" | "contact_form" | "github" | "linkedin" | "bluesky" | "instagram";

// Host and path only, so http/https, "www." and a trailing slash don't stop a profile link matching.
function linkKey(url: URL): string {
  return `${url.hostname.replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}`.toLowerCase();
}

// Built from the same data the links render from, so a new profile in socialLinks is tracked without touching this hook.
const PROFILE_TYPES = new Map<string, ContactLinkType>(
  socialLinks
    // An empty href (a profile not filled in) would throw in new URL() and take the hook down with it.
    .filter((link) => link.href && (link.type === "github" || link.type === "linkedin" || link.type === "bluesky" || link.type === "instagram"))
    .map((link) => [linkKey(new URL(link.href)), link.type as ContactLinkType])
);

// Coarser than PageType, so contacts can be credited to reading, the goodies or the home page in one breakdown.
const CONTENT_SOURCES: Record<PageType, string> = {
  post: "post",
  tutorial: "post",
  snippet: "post",
  portfolio_index: "project",
  home: "landing_page",
  series: "other",
  contact: "other",
  listing: "other",
  other: "other"
};

// The page region the link sits in, so the footer's links can be compared with ones in an entry or the about page.
function linkLocation(link: Element): string {
  const region = link.closest("header, footer, nav, aside, main");
  return region ? region.tagName.toLowerCase() : "other";
}

// Only links that reach the author; any other outbound link (a repository named in a post) isn't a contact.
function classify(href: string): { type: ContactLinkType; destination: string } | null {
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  // The address is left out, since it's the same for every click and an event is no place for it.
  if (url.protocol === "mailto:") return { type: "email", destination: "mailto" };
  if (url.origin === window.location.origin && url.pathname.replace(/\/$/, "") === "/contact") {
    return { type: "contact_form", destination: "/contact" };
  }
  const type = PROFILE_TYPES.get(linkKey(url));
  return type ? { type, destination: url.hostname.replace(/^www\./, "") } : null;
}

/*
  One delegated listener rather than attributes on each link, so profile and email links in prose, the footer and the
  about page are all counted. A middle click opens a profile as surely as a left one, so auxclick counts too.
*/
export function useContactLinks(): void {
  useEffect(() => {
    function handleClick(e: MouseEvent): void {
      if (e.type === "auxclick" && e.button !== 1) return;
      const link = (e.target as Element).closest("a[href]");
      if (!link) return;
      const match = classify(link.getAttribute("href") ?? "");
      if (!match) return;

      const page = getPageInfo(window.location.pathname);
      // A link to the contact page from the contact page itself (the nav) isn't a step towards it.
      if (match.type === "contact_form" && page.page_type === "contact") return;

      trackEvent("contact_link_clicked", {
        link_type: match.type,
        destination: match.destination,
        link_location: linkLocation(link),
        origin_page_id: page.page_id,
        origin_page_type: page.page_type,
        attributed_content_source: CONTENT_SOURCES[page.page_type]
      });
    }

    document.addEventListener("click", handleClick);
    document.addEventListener("auxclick", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("auxclick", handleClick);
    };
  }, []);
}
