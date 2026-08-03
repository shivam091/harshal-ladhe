"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { readViewConsentStatus, resolveConsentStatus } from "@/lib/consent";
import { postBeacon } from "@/lib/beacon";
import { onReaderStep } from "@/lib/reader-signal";
import type { ConsentStatus } from "@/lib/consent";
import { isWorkersDevHost } from "@/utils/host";

type Utm = { source: string; medium: string; campaign: string; content: string; term: string; id: string };

type Landing = { referrer: string; utm?: Utm };

/*
  Module-level rather than a ref, so a remount of the layout (e.g. after the root 404 page) isn't taken for a new
  visit. document.referrer and the URL's UTM tags only describe how the visit began, so they ride on the first beacon
  alone; later navigations are internal by definition.
*/
let landing: Landing | null | undefined;

function readLanding(): Landing {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("utm_source");
  return {
    referrer: document.referrer,
    utm: source
      ? {
        source,
        medium: params.get("utm_medium") ?? "",
        campaign: params.get("utm_campaign") ?? "",
        content: params.get("utm_content") ?? "",
        term: params.get("utm_term") ?? "",
        id: params.get("utm_id") ?? ""
      }
      : undefined
  };
}

/*
  A thin "use client" boundary so the server-rendered layout can track client-side
  navigations; failures are swallowed so tracking never degrades the visit.
*/
export default function PageViewTracker(): null {
  const pathname = usePathname();

  useEffect(() => {
    // The API ignores these views too; stopping here saves the request.
    if (isWorkersDevHost(window.location.hostname)) return;

    // Captured before the skip below, so a visit that lands on an untracked page still keeps its source.
    if (landing === undefined) landing = readLanding();

    // Unsubscribe links carry a subscriber's signed token, which has no place in page-view stats.
    if (!pathname || pathname.startsWith("/unsubscribe/")) return;

    const source = landing ?? { referrer: "", internal: true };
    landing = null;

    let sent = false;
    function send(consent: ConsentStatus): void {
      if (sent) return;
      sent = true;
      const webdriver = navigator.webdriver === true;
      postBeacon("/api/views", { slug: pathname, consent, webdriver, ...source });
    }

    // The region answer is awaited so the first view of a visit is filed under the right status, but a reader who
    // leaves first is still counted, with the best guess to hand.
    resolveConsentStatus().then(send);
    const flush = (): void => {
      if (document.visibilityState === "hidden") send(readViewConsentStatus());
    };
    document.addEventListener("visibilitychange", flush);
    // Holding the view back for this would lose every visit that ends sooner.
    const stopWaiting = onReaderStep((step, previous) => {
      postBeacon("/api/views", { slug: pathname, step, previous, webdriver: navigator.webdriver === true });
    });
    return () => {
      document.removeEventListener("visibilitychange", flush);
      stopWaiting();
    };
  }, [pathname]);

  return null;
}
