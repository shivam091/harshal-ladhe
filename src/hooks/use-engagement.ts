"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getContentParams } from "@/lib/analytics";
import { extendSession } from "@/lib/attribution";
import type { EngagementStep } from "@/lib/engagement-steps";
import { mixpanelTrack } from "@/lib/mixpanel";
import { onReaderStep } from "@/lib/reader-signal";

// Close enough to the bottom to count as all of it, since a sticky footer or rounding can keep 100 out of reach.
const BOTTOM_SLACK = 2;

// A reader who hasn't scrolled, typed or moved the pointer for this long has stopped reading, even with the tab open.
const IDLE_MS = 30_000;

// Fine enough for engaged seconds, and cheap enough to run for the whole visit.
const TICK_MS = 1000;

// Touch included, so a phone reader who only scrolls with a thumb isn't taken for idle.
const ACTIVITY_EVENTS = ["scroll", "keydown", "pointerdown", "pointermove", "wheel", "touchstart"] as const;

// The sections the table of contents lists, so a drop-off point names a section the author would recognise.
const HEADING_SELECTOR = "#post-content :is(h2, h3)[id]";

// Navigating within the site keeps the reader; hiding the tab may be the end of the visit, or just a tab switch.
type ExitType = "navigation" | "hidden";

// To the bottom of the viewport, so a short page that fits on screen counts as fully seen.
function scrolledPercent(): number {
  const { scrollHeight } = document.documentElement;
  if (scrollHeight <= 0) return 100;
  const seen = ((window.scrollY + window.innerHeight) / scrollHeight) * 100;
  return Math.min(100, Math.round(seen >= 100 - BOTTOM_SLACK ? 100 : seen));
}

/*
  A page view alone can't tell active reading from an open tab, nor how far down the page got. page_leave is sent each time
  the tab hides, since a phone may never fire anything after that, and again on navigating on. Each one carries only
  the seconds read since the one before, so summing engaged_seconds gives the read time without deduplicating, while
  reading done after coming back to the tab still counts. A percentage means different things on a short snippet and
  a long tutorial, so the furthest heading reached is sent too.
*/
export function useEngagement(): void {
  const pathname = usePathname();

  useEffect(() => {
    const viewId = crypto.randomUUID();
    const content = getContentParams(pathname);
    // Looked up again until found, since a loading state can still be on screen when this view starts.
    let headings: HTMLElement[] = [];
    let headingIndex = -1;
    let maxPercent = scrolledPercent();
    let engagedMs = 0;
    let lastActivity = performance.now();
    // What the last page_leave already reported, so the next one only carries what's new.
    let reportedMs = 0;
    let scrolledSinceReport = false;
    let engagementStep: EngagementStep | undefined;

    // Only moves forward, so scrolling back up to re-read doesn't hide how far the reader got.
    function updateHeading(): void {
      if (headings.length === 0) headings = Array.from(document.querySelectorAll<HTMLElement>(HEADING_SELECTOR));
      while (headingIndex + 1 < headings.length && headings[headingIndex + 1].getBoundingClientRect().top < window.innerHeight) {
        headingIndex += 1;
      }
    }

    updateHeading();

    function onActivity(): void {
      lastActivity = performance.now();
    }

    function onScroll(): void {
      scrolledSinceReport = true;
      maxPercent = Math.max(maxPercent, scrolledPercent());
      updateHeading();
    }

    const ticker = setInterval(() => {
      if (document.visibilityState === "visible" && performance.now() - lastActivity < IDLE_MS) engagedMs += TICK_MS;
    }, TICK_MS);

    function sendLeave(exitType: ExitType): void {
      // Before the early return, so a reader who only switched tabs still has an open session.
      extendSession();
      const newMs = engagedMs - reportedMs;
      // Nothing read or scrolled since the last report (or a bounce) says nothing a page view doesn't already.
      if (newMs === 0 && !scrolledSinceReport) return;
      reportedMs = engagedMs;
      scrolledSinceReport = false;
      mixpanelTrack(
        "page_leave",
        {
          view_id: viewId,
          path: pathname,
          engaged_seconds: Math.round(newMs / 1000),
          max_scroll_percent: maxPercent,
          exit_type: exitType,
          // Sent here because an event per step would add up to four to every view.
          ...(engagementStep && { engagement_step: engagementStep }),
          // Left out on pages without sections, so a report can tell "no headings" from "stopped before the first".
          ...(headings.length > 0 && { last_heading: headingIndex >= 0 ? headings[headingIndex].id : "(before first heading)" }),
          ...content
        },
        { transport: "sendBeacon" }
      );
    }

    function onVisibilityChange(): void {
      if (document.visibilityState === "hidden") sendLeave("hidden");
    }

    const stopSteps = onReaderStep((step) => {
      engagementStep = step;
    });
    for (const name of ACTIVITY_EVENTS) window.addEventListener(name, onActivity, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Keyed on pathname: a client-side navigation ends this view and starts the next one.
    return () => {
      clearInterval(ticker);
      stopSteps();
      for (const name of ACTIVITY_EVENTS) window.removeEventListener(name, onActivity);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      sendLeave("navigation");
    };
  }, [pathname]);
}
