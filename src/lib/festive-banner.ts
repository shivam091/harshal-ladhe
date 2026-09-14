import { postBeacon } from "@/lib/beacon";
import type { PageType } from "@/constants/page-types";

/*
  Listed once, so the browser can't send an event the route won't count. "suppressed" is counted because a session in
  which an occasion was live but already closed is the nearest thing to a returning reader that needs no identifier.
*/
export const FESTIVE_BANNER_EVENTS = ["shown", "closed", "suppressed", "link"] as const;

export type FestiveBannerEvent = (typeof FESTIVE_BANNER_EVENTS)[number];

/*
  Bucketed in the browser so only the bucket is sent. Under three seconds is too soon to have read the wish, so it
  reads as a reflex close; past thirty the banner was put up with for a while first.
*/
export const FESTIVE_CLOSE_SPEEDS = ["fast", "mid", "slow"] as const;

export type FestiveCloseSpeed = (typeof FESTIVE_CLOSE_SPEEDS)[number];

export const FAST_CLOSE_MS = 3_000;
export const SLOW_CLOSE_MS = 30_000;

// The themes the banner is drawn in, each with its own colours, so a theme that reads badly shows up as more closes.
export const FESTIVE_BANNER_THEMES = ["light", "dark", "soft-dark"] as const;

export type FestiveBannerTheme = (typeof FESTIVE_BANNER_THEMES)[number];

// Everything here is about the banner, never the reader: it's sent whether or not they agreed to analytics.
export type FestiveBannerBeacon = {
  event: FestiveBannerEvent;
  occasion: string;
  // On "shown", so a banner that followed one the reader had just closed isn't read as a first greeting.
  revealed?: boolean;
  // On "shown" and "closed", so a theme or device can be set against how often the banner was closed there.
  theme?: string;
  // On "closed" from here on, as they say how a close went, which tells an annoyed reader from one who read the wish.
  speed?: FestiveCloseSpeed;
  pageType?: PageType;
  // So a close on arrival can be told from one after reading on, which says the banner was tolerated for a while.
  firstPage?: boolean;
  // False where storage is blocked; worth counting, as those readers get the banner back every visit however often they close it.
  saved?: boolean;
  webdriver?: boolean;
};

// Keepalive so a close on the way off the page, or a click through the banner's link, still gets counted; never throws.
export function reportFestiveBanner(beacon: Omit<FestiveBannerBeacon, "webdriver">): void {
  postBeacon("/api/festive", { ...beacon, webdriver: navigator.webdriver === true });
}

// The rendered theme rather than the saved preference, since "system" says nothing about the colours the reader saw.
export function readRenderedTheme(): string {
  return document.documentElement.dataset.theme ?? "unknown";
}

export function closeSpeed(elapsedMs: number): FestiveCloseSpeed {
  if (elapsedMs < FAST_CLOSE_MS) return "fast";
  if (elapsedMs > SLOW_CLOSE_MS) return "slow";
  return "mid";
}
