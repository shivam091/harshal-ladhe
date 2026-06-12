"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { mixpanelTrack } from "@/lib/mixpanel";

// The article body, as the table of contents and page_leave see it; copying from the header or footer isn't reading.
const CONTENT_SELECTOR = "#post-content";

// Same sections page_leave reports, so a copied passage and a drop-off point can be lined up.
const HEADING_SELECTOR = ":is(h2, h3)[id]";

// Code selected by hand rather than with the copy button, which tells a different story from quoting prose.
const CODE_SELECTOR = "pre, code, .cm-editor";

// Enough to see which passages get copied, without a reader copying line by line using up the month's events.
const MAX_COPIES_PER_VIEW = 10;

// The section whose heading comes last before the selection, so a report can say which part readers copy from.
function nearestHeading(content: Element, node: Node): string | null {
  let nearest: string | null = null;
  for (const heading of content.querySelectorAll<HTMLElement>(HEADING_SELECTOR)) {
    if (heading.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING) break;
    nearest = heading.id;
  }
  return nearest;
}

/*
  CopyButton writes to the clipboard directly and fires no copy event, so this counts only what readers select and copy
  themselves. The text is never sent, just its length and where it came from.
*/
export function useProseCopy(): void {
  const pathname = usePathname();

  useEffect(() => {
    let copies = 0;

    function onCopy(): void {
      if (copies >= MAX_COPIES_PER_VIEW) return;
      const selection = document.getSelection();
      const anchor = selection?.anchorNode;
      const text = selection?.toString().trim() ?? "";
      if (!anchor || !text) return;

      const element = anchor instanceof Element ? anchor : anchor.parentElement;
      const content = element?.closest(CONTENT_SELECTOR);
      if (!element || !content) return;

      copies += 1;
      mixpanelTrack("prose_copy", {
        path: pathname,
        chars: text.length,
        in_code: element.closest(CODE_SELECTOR) !== null,
        heading: nearestHeading(content, anchor) ?? "(before first heading)"
      });
    }

    document.addEventListener("copy", onCopy);
    return () => document.removeEventListener("copy", onCopy);
  }, [pathname]);
}
