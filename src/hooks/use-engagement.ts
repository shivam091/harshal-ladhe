"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getPageInfo } from "@/lib/analytics";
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

// The entry's own body, so the footer, comments and related entries below it don't count towards how much was read.
const CONTENT_ID = "post-content";

// Quarter steps for drop-off, plus 90 and 100 since "nearly finished" and "finished" are the points worth telling apart.
const SCROLL_MILESTONES = [25, 50, 75, 90, 100] as const;

// Below this a reader can't have taken anything in, so a misclick or an instant back isn't counted as a visit.
const DWELL_MIN_MS = 3000;

// Under half the entry seen counts as dropping off part-way rather than reading it.
const DROP_OFF_PERCENT = 50;

// Coarse enough to compare entries at a glance; the exact seconds go along with it.
const DWELL_BUCKETS: [number, string][] = [[10, "<10s"], [30, "10-30s"], [60, "30-60s"], [180, "60-180s"]];

// Navigating within the site keeps the reader; hiding the tab may be the end of the visit, or just a tab switch.
type ExitType = "navigation" | "hidden";

// To the bottom of the viewport, so a short page that fits on screen counts as fully seen.
function scrolledPercent(): number {
  const { scrollHeight } = document.documentElement;
  if (scrollHeight <= 0) return 100;
  const seen = ((window.scrollY + window.innerHeight) / scrollHeight) * 100;
  return Math.min(100, Math.round(seen >= 100 - BOTTOM_SLACK ? 100 : seen));
}

// Falls back to the whole page where the body isn't on screen yet, so a percentage is always sent.
function contentPercent(): number {
  const content = document.getElementById(CONTENT_ID);
  if (!content) return scrolledPercent();
  const { top, height } = content.getBoundingClientRect();
  if (height <= 0) return 100;
  const seen = ((window.innerHeight - top) / height) * 100;
  return Math.max(0, Math.min(100, Math.round(seen >= 100 - BOTTOM_SLACK ? 100 : seen)));
}

// Labelled by its upper bound, so the buckets sort in reading order.
function dwellBucket(seconds: number): string {
  return DWELL_BUCKETS.find(([limit]) => seconds < limit)?.[1] ?? "180s+";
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
    /*
      The content params ride along as the super properties usePageViews registers. A navigation's page_leave still
      carries this page's: every cleanup runs before the next page's effects, so it's queued before they change.
    */
    // Only posts, tutorials and snippets get reading events; other pages have only page_leave.
    const entry = getPageInfo(pathname).entry;
    const viewStart = performance.now();
    // Looked up again until found, since a loading state can still be on screen when this view starts.
    let headings: HTMLElement[] = [];
    let headingIndex = -1;
    let maxPercent = scrolledPercent();
    let engagedMs = 0;
    let lastActivity = performance.now();
    // What the last page_leave already reported, so the next one only carries what's new.
    let reportedMs = 0;
    let scrolledSinceReport = false;
    let maxContentPercent = entry ? contentPercent() : 0;
    let milestoneIndex = 0;
    let dwellSent = false;
    let engagementStep: EngagementStep | undefined;

    // The heading reached so far, left out on entries without sections, as page_leave does.
    function headingParams(): { last_heading?: string } {
      if (headings.length === 0) return {};
      return { last_heading: headingIndex >= 0 ? headings[headingIndex].id : "(before first heading)" };
    }

    /*
      Each milestone once per view, and only on scrolling: one already on screen at load is sent with the first scroll,
      so an entry that fits on screen doesn't claim to have been read before the reader did anything.
    */
    function sendMilestones(): void {
      if (!entry) return;
      while (milestoneIndex < SCROLL_MILESTONES.length && maxContentPercent >= SCROLL_MILESTONES[milestoneIndex]) {
        mixpanelTrack("post_scroll_depth_reached", {
          post_id: entry.id,
          scroll_percent: SCROLL_MILESTONES[milestoneIndex],
          reading_time_ms_est: engagedMs,
          time_on_page_ms: Math.round(performance.now() - viewStart),
          ...headingParams()
        });
        milestoneIndex += 1;
      }
    }

    /*
      Once per view, on the first leave past the minimum, since a phone may never fire anything after the tab hides.
      Reading done after coming back to the tab is still in page_leave's engaged_seconds, which is the one to sum.
    */
    function sendDwell(exitType: ExitType): void {
      if (!entry || dwellSent || engagedMs < DWELL_MIN_MS) return;
      dwellSent = true;
      const seconds = Math.round(engagedMs / 1000);
      mixpanelTrack(
        "entry_dwell_time_completed",
        {
          post_id: entry.id,
          dwell_time_seconds: seconds,
          time_on_page_seconds: Math.round((performance.now() - viewStart) / 1000),
          dwell_bucket: dwellBucket(seconds),
          drop_off_in_post: maxContentPercent < DROP_OFF_PERCENT,
          max_scroll_percent: maxContentPercent,
          exit_type: exitType,
          ...headingParams()
        },
        { transport: "sendBeacon" }
      );
    }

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
      if (entry) {
        maxContentPercent = Math.max(maxContentPercent, contentPercent());
        sendMilestones();
      }
    }

    const ticker = setInterval(() => {
      if (document.visibilityState === "visible" && performance.now() - lastActivity < IDLE_MS) engagedMs += TICK_MS;
    }, TICK_MS);

    function sendLeave(exitType: ExitType): void {
      // Before the early return, so a reader who only switched tabs still has a dwell event and an open session.
      sendDwell(exitType);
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
          ...headingParams()
        },
        { transport: "sendBeacon" }
      );
    }

    /*
      Coming back to the tab is the reader choosing the page again, so it starts the same grace a fresh load gets;
      otherwise the last input from before they left would read as idle until they next scroll or move the pointer.
    */
    function onVisibilityChange(): void {
      if (document.visibilityState === "hidden") sendLeave("hidden");
      else onActivity();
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
