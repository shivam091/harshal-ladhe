"use client";

import { useCallback, useEffect, useRef } from "react";
import type { FestiveOccasion } from "@/constants/festive-occasions";
import { FESTIVE_OCCASIONS } from "@/constants/festive-occasions";
import { findActiveFestiveOccasions } from "@/utils/festive-occasions";
import { isFestiveBannerDismissed } from "@/components/FestiveBanner/FestiveBanner.helpers";
import { getPageInfo } from "@/lib/analytics";
import { closeSpeed, readRenderedTheme, reportFestiveBanner } from "@/lib/festive-banner";

/*
  Session-scoped, like the consent banner's impression, so a reader who leaves the banner open across many pages is
  one impression rather than one per page. Session storage belongs to the tab, so a link opened in a new tab starts
  a session of its own.
*/
const SHOWN_KEY_PREFIX = "festive-banner-shown";
const SUPPRESSED_KEY_PREFIX = "festive-banner-suppressed";

// From the first appearance, so a close is timed from when the reader first saw the banner, not from the page they're on.
type ShownRecord = { at: number; path: string };

// Kept in memory as well, so a close is still timed where session storage is blocked.
const shownThisVisit = new Map<string, ShownRecord>();

function readSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Unknown whether it was counted before, so counting again is the safer error.
  }
}

function readShown(occasionId: string): ShownRecord | null {
  const remembered = shownThisVisit.get(occasionId);
  if (remembered) return remembered;

  try {
    const stored = JSON.parse(readSession(`${SHOWN_KEY_PREFIX}:${occasionId}`) ?? "null") as Partial<ShownRecord> | null;
    return typeof stored?.at === "number" && typeof stored.path === "string" ? { at: stored.at, path: stored.path } : null;
  } catch {
    return null;
  }
}

function rememberShown(occasionId: string, record: ShownRecord): void {
  shownThisVisit.set(occasionId, record);
  writeSession(`${SHOWN_KEY_PREFIX}:${occasionId}`, JSON.stringify(record));
}

/*
  An occasion that is live but closed in an earlier session, and not yet seen in this one, is a reader back during
  the festival. Counted once a session, and only on the page load that starts it, as the layout (and so this hook)
  stays mounted across client-side navigations.
*/
function reportSuppressedOccasions(): void {
  const now = new Date();
  for (const occasion of findActiveFestiveOccasions(FESTIVE_OCCASIONS, now)) {
    if (!isFestiveBannerDismissed(occasion, now)) continue;
    // Shown earlier this session, so it was closed in this one: the reader hasn't come back, they never left.
    if (readShown(occasion.id)) continue;

    const key = `${SUPPRESSED_KEY_PREFIX}:${occasion.id}`;
    if (readSession(key)) continue;
    writeSession(key, "1");
    reportFestiveBanner({ event: "suppressed", occasion: occasion.id });
  }
}

export interface FestiveBannerTracking {
  // Takes the occasion closed rather than reading the current one, as the close re-picks which occasion is current.
  trackClose: (closed: FestiveOccasion, saved: boolean) => void;
  trackLink: (clicked: FestiveOccasion) => void;
}

/*
  Counts how readers treat the banner — shown, closed, its link followed, or kept closed on a return — as plain daily
  totals with no identifier, since the banner greets readers who declined analytics too.
*/
export function useFestiveBannerTracking(occasion: FestiveOccasion | null): FestiveBannerTracking {
  // The occasion on screen before this one, so a banner that took the place of a closed one can be told apart.
  const previousIdRef = useRef<string | null>(null);

  useEffect(() => {
    reportSuppressedOccasions();
  }, []);

  useEffect(() => {
    const previousId = previousIdRef.current;
    previousIdRef.current = occasion?.id ?? null;
    if (!occasion || readShown(occasion.id)) return;

    rememberShown(occasion.id, { at: Date.now(), path: window.location.pathname });
    reportFestiveBanner({
      event: "shown",
      occasion: occasion.id,
      /*
        Another occasion was on screen until now, so this one was next in line on a day festivals overlap. A close in
        another tab swaps the banner the same way, which is still a close; so would the day turning over mid-visit,
        which is rare enough to leave.
      */
      revealed: previousId !== null && previousId !== occasion.id,
      theme: readRenderedTheme()
    });
  }, [occasion]);

  const trackClose = useCallback((closed: FestiveOccasion, saved: boolean) => {
    const path = window.location.pathname;
    // Always found, as the banner is reported shown before it can be closed; "now" is only a fallback for the type.
    const shown = readShown(closed.id) ?? { at: Date.now(), path };

    reportFestiveBanner({
      event: "closed",
      occasion: closed.id,
      theme: readRenderedTheme(),
      speed: closeSpeed(Date.now() - shown.at),
      pageType: getPageInfo(path).page_type,
      // By path, so a reader who read on and came back to the landing page counts as never having left it; rare enough to leave.
      firstPage: shown.path === path,
      saved
    });
  }, []);

  const trackLink = useCallback((clicked: FestiveOccasion) => {
    reportFestiveBanner({ event: "link", occasion: clicked.id });
  }, []);

  return { trackClose, trackLink };
}
