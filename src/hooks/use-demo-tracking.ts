"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

// Set on a demo's root, so a new demo opts in with one attribute and no handler of its own.
const DEMO_ATTRIBUTE = "data-demo";

// Moving focus through a demo isn't using it, so these keys don't count as interacting.
const NAVIGATION_KEYS = new Set(["Tab", "Shift", "Escape"]);

/*
  Tells whether readers use the playgrounds and races or scroll past them. Sent once per demo per page view, on the
  first press or key inside it. Listens in the capture phase, since a drag handle may stop its events from bubbling.
*/
export function useDemoTracking(): void {
  const pathname = usePathname();

  useEffect(() => {
    const sent = new Set<string>();

    function report(target: EventTarget | null, method: "pointer" | "keyboard"): void {
      const demo = target instanceof Element ? target.closest(`[${DEMO_ATTRIBUTE}]`)?.getAttribute(DEMO_ATTRIBUTE) : null;
      if (!demo || sent.has(demo)) return;
      sent.add(demo);
      trackEvent("demo_interact", { event_label: pathname, demo, method });
    }

    function onPointerDown(e: PointerEvent): void {
      report(e.target, "pointer");
    }

    function onKeyDown(e: KeyboardEvent): void {
      if (!NAVIGATION_KEYS.has(e.key)) report(e.target, "keyboard");
    }

    document.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });
    document.addEventListener("keydown", onKeyDown, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, [pathname]);
}
