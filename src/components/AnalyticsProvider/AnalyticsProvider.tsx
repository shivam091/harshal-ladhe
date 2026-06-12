"use client";

import type { JSX, ReactNode } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import { useContactLinks } from "@/hooks/use-contact-links";
import { useDemoTracking } from "@/hooks/use-demo-tracking";
import { useEngagement } from "@/hooks/use-engagement";
import { useMixpanel } from "@/hooks/use-mixpanel";
import { usePageViews } from "@/hooks/use-page-views";
import { useProseCopy } from "@/hooks/use-prose-copy";
import { useScriptErrors } from "@/hooks/use-script-errors";
import { useWebVitals } from "@/hooks/use-web-vitals";

// Client boundary so click, page-view, Web Vitals and Mixpanel tracking are enabled once for the whole tree without
// making the layout a client component.
export default function AnalyticsProvider({ children, mixpanelToken }: { children: ReactNode; mixpanelToken: string | null }): JSX.Element {
  useMixpanel(mixpanelToken);
  // Before useEngagement, so a page left early sends its view ahead of its page_leave.
  usePageViews();
  useAnalytics();
  useContactLinks();
  useWebVitals();
  useEngagement();
  useScriptErrors();
  useProseCopy();
  useDemoTracking();
  return <>{children}</>;
}

AnalyticsProvider.displayName = "AnalyticsProvider";
