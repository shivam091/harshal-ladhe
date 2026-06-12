"use client";

import type { JSX} from "react";
import { Suspense, type ReactNode } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import { useContactLinks } from "@/hooks/use-contact-links";
import { useDemoTracking } from "@/hooks/use-demo-tracking";
import { useEngagement } from "@/hooks/use-engagement";
import { useMixpanel } from "@/hooks/use-mixpanel";
import { usePageViews } from "@/hooks/use-page-views";
import { useProseCopy } from "@/hooks/use-prose-copy";
import { useScriptErrors } from "@/hooks/use-script-errors";
import { useWebVitals } from "@/hooks/use-web-vitals";

// Own component because usePageViews reads search params, which needs a Suspense boundary of its own on static pages.
function PageViews(): null {
  usePageViews();
  return null;
}

PageViews.displayName = "PageViews";

// Client boundary so click, page-view, Web Vitals and Mixpanel tracking are enabled once for the whole tree without
// making the layout a client component.
export default function AnalyticsProvider({ children, mixpanelToken }: { children: ReactNode; mixpanelToken: string | null }): JSX.Element {
  useMixpanel(mixpanelToken);
  useAnalytics();
  useContactLinks();
  useWebVitals();
  useEngagement();
  useScriptErrors();
  useProseCopy();
  useDemoTracking();
  return (
    <>
      {/* Isolated so the search-params read never suspends, or client-renders, the page itself. */}
      <Suspense fallback={null}>
        <PageViews />
      </Suspense>
      {children}
    </>
  );
}

AnalyticsProvider.displayName = "AnalyticsProvider";
