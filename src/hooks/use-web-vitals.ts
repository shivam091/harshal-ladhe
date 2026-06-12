"use client";

import { useReportWebVitals } from "next/web-vitals";
import { readConsentStatus } from "@/lib/consent";
import { mixpanelTrack } from "@/lib/mixpanel";

// Only the Core Web Vitals and their two diagnostics; Next's own custom metrics would only add noise.
const METRICS = new Set(["LCP", "INP", "CLS", "FCP", "TTFB"]);

/*
  CLS and INP are reported again, under the same id, each time the tab is hidden after being shown again. A second
  report would count one page load twice and put it in two rating buckets, so only the first for each id is sent. A
  bfcache restore is a new page load with a new id, so it's still sent.
*/
const sent = new Set<string>();

type Metric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0] & { navigationURL?: string };

// The page the reading was taken on, which a CLS or INP sent as the tab hides may be several navigations behind.
function pathOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url, window.location.origin).pathname;
  } catch {
    return undefined;
  }
}

/*
  Outside the component, so it's the same function on every render: useReportWebVitals registers its observers again
  whenever the callback changes, and each registration replays the page load's buffered readings under fresh ids,
  which the id check can't catch, filed under whichever page the reader had moved on to.
*/
function report({ name, value, id, rating, navigationURL }: Metric): void {
  if (!METRICS.has(name) || sent.has(id)) return;
  sent.add(id);

  const status = readConsentStatus();
  const path = pathOf(navigationURL);
  // A beacon, because INP and CLS are only final once the tab hides, which may be the last thing a phone runs.
  mixpanelTrack(name, {
    metric_id: id,
    metric_value: value,
    metric_rating: rating,
    consent_status: status,
    ...(path && { path })
  }, { status, transport: "sendBeacon" });
}

export function useWebVitals(): void {
  useReportWebVitals(report);
}
