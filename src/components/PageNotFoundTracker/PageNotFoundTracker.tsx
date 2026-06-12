"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

// The 404 page is static and shared by every missing URL; Mixpanel's own URL on the event says which was asked for.
export default function PageNotFoundTracker(): null {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_not_found");
  }, [pathname]);

  return null;
}

PageNotFoundTracker.displayName = "PageNotFoundTracker";
