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

/*
  CLS is scaled up so every metric's value is a whole number, the same shape as the others; metric_value keeps the
  exact figure.
*/
export function useWebVitals(): void {
  useReportWebVitals(({ name, value, id, rating }) => {
    if (!METRICS.has(name) || sent.has(id)) return;
    sent.add(id);

    const status = readConsentStatus();
    // A beacon, because INP and CLS are only final once the tab hides, which may be the last thing a phone runs.
    mixpanelTrack(name, {
      value: Math.round(name === "CLS" ? value * 1000 : value),
      metric_id: id,
      metric_value: value,
      metric_rating: rating,
      consent_status: status,
      path: window.location.pathname
    }, { status, transport: "sendBeacon" });
  });
}
