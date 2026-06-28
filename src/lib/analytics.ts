import { readConsentStatus } from "@/lib/consent";
import { mixpanelTrack } from "@/lib/mixpanel";

// Flat values only, so every property can be broken down by in Mixpanel's reports.
export type EventParams = Record<string, string | number | boolean>;

/*
  Mixpanel only exists in production (see the root layout) and may be blocked, so every event degrades to a no-op
  rather than breaking the interaction that triggered it.
*/
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  const status = readConsentStatus();
  mixpanelTrack(name, { consent_status: status, ...params }, { status });
}

export type ContentGroup = "listing" | "page";

export type ContentParams = {
  content_group: ContentGroup;
  content_category: string;
  content_tags: string;
};

const NONE = "(none)";

const LISTING_PATTERN = /^\/(goodies)?$/;

// Path-derived rather than passed from each page, so client-side navigations can be tagged without the page's help.
export function getContentParams(pathname: string): ContentParams {
  const path = pathname.replace(/\/$/, "") || "/";

  return { content_group: LISTING_PATTERN.test(path) ? "listing" : "page", content_category: NONE, content_tags: NONE };
}

// Wider than ContentGroup, so home, contact and the goodies index can be told apart from other pages in reports.
export type PageType = "home" | "contact" | "portfolio_index" | "listing" | "other";

// Resolved once per page so every event from it names the page the same way.
export type PageInfo = {
  page_type: PageType;
  // A fixed name for a fixed page or the path for any other, so one property names where something happened.
  page_id: string;
};

// Normalised the same way as getContentParams, so both agree on which page a path is.
export function getPageInfo(pathname: string): PageInfo {
  const path = pathname.replace(/\/$/, "") || "/";

  if (path === "/") return { page_type: "home", page_id: "home" };
  if (path === "/contact") return { page_type: "contact", page_id: "contact" };
  if (path === "/goodies") return { page_type: "portfolio_index", page_id: "goodies" };
  return { page_type: LISTING_PATTERN.test(path) ? "listing" : "other", page_id: path };
}
