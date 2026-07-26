"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { EventParams } from "@/lib/analytics";
import { getContentParams, getPageInfo, trackEvent } from "@/lib/analytics";
import { readCopy } from "@/lib/copy-tracking";

// The article body, as the table of contents and page_leave see it; copying from the header or footer isn't reading.
const CONTENT_SELECTOR = "#post-content";

// Same sections page_leave reports, so a copied passage and a drop-off point can be lined up.
const HEADING_SELECTOR = ":is(h2, h3)[id]";

// Set on the sandbox's wrapper and editor column, so a copy names the example and the file it came from.
const SANDBOX_SELECTOR = "[data-sandbox]";
const SANDBOX_FILE_ATTRIBUTE = "data-sandbox-file";

// The same attribute useDemoTracking reads, so a copy from a playground lines up with its demo_interact.
const DEMO_SELECTOR = "[data-demo]";

// Enough to see which passages get copied, without a reader copying line by line using up the month's events.
const MAX_COPIES_PER_VIEW = 10;

// Where on the page the text came from; code taken by hand tells a different story from a quoted sentence.
type CopySource = "sandbox_editor" | "sandbox_other" | "code_block" | "inline_code" | "demo" | "prose";

// Where the copy happened and what it was copied from, worked out once so the properties agree with each other.
type CopyOrigin = { source: CopySource; language?: string; sandbox?: string; sandboxFile?: string; block?: Element };

// The section whose heading comes last before the selection, so a report can say which part readers copy from.
function nearestHeading(content: Element, node: Node): string | null {
  let nearest: string | null = null;
  for (const heading of content.querySelectorAll<HTMLElement>(HEADING_SELECTOR)) {
    if (heading.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING) break;
    nearest = heading.id;
  }
  return nearest;
}

// The file's extension stands in for its language, since a sandbox file carries no language attribute of its own.
function fileLanguage(file: string | undefined): string | undefined {
  const match = file?.match(/\.([a-z0-9]+)$/i);
  return match?.[1].toLowerCase();
}

// Innermost match wins, so code inside a sandbox's console counts as the sandbox and a demo's code block as code.
function copyOrigin(element: Element): CopyOrigin {
  const sandboxRoot = element.closest(SANDBOX_SELECTOR);
  if (sandboxRoot) {
    const sandbox = sandboxRoot.getAttribute("data-sandbox") ?? undefined;
    if (element.closest(".cm-editor")) {
      const sandboxFile = element.closest(`[${SANDBOX_FILE_ATTRIBUTE}]`)?.getAttribute(SANDBOX_FILE_ATTRIBUTE) ?? undefined;
      return { source: "sandbox_editor", sandbox, sandboxFile, language: fileLanguage(sandboxFile) };
    }
    return { source: "sandbox_other", sandbox };
  }

  const pre = element.closest("pre");
  if (pre) return { source: "code_block", language: pre.getAttribute("data-language") ?? undefined, block: pre };
  if (element.closest("code")) return { source: "inline_code" };
  if (element.closest(DEMO_SELECTOR)) return { source: "demo" };
  return { source: "prose" };
}

// Undefined values dropped, so a property is either sent with a value or left out, never sent empty.
function defined(params: Record<string, string | number | boolean | undefined>): EventParams {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined)) as EventParams;
}

/*
  CopyButton writes to the clipboard directly and fires no copy event, so this counts only what readers select and copy
  themselves, from the prose, code blocks, demos and the sandbox editor. The text is never sent, just its size and
  where it came from.
*/
export function useProseCopy(): void {
  const pathname = usePathname();

  useEffect(() => {
    const page = getPageInfo(pathname);
    const content = getContentParams(pathname);
    let copies = 0;

    function onCopy(event: ClipboardEvent): void {
      if (copies >= MAX_COPIES_PER_VIEW) return;
      const selection = document.getSelection();
      const recorded = readCopy(event);
      const text = (recorded?.text ?? selection?.toString() ?? "").trim();
      if (!text) return;

      // The editor's own target when it recorded the copy, since its page selection may be collapsed or partial.
      const node = recorded && event.target instanceof Node
        ? event.target
        : selection && selection.rangeCount > 0 ? selection.getRangeAt(0).commonAncestorContainer : null;
      const element = node instanceof Element ? node : node?.parentElement;
      const article = element?.closest(CONTENT_SELECTOR);
      if (!node || !element || !article) return;

      const origin = copyOrigin(element);
      const blockLength = origin.block?.textContent?.trim().length;
      copies += 1;

      trackEvent("prose_copy", defined({
        path: pathname,
        page_type: page.page_type,
        page_id: page.page_id,
        entry_title: page.entry?.title,
        source: origin.source,
        chars: text.length,
        words: text.split(/\s+/).length,
        lines: text.split("\n").length,
        whole_block: recorded?.wholeBlock ?? (blockLength !== undefined ? text.length >= blockLength : undefined),
        language: origin.language,
        sandbox: origin.sandbox,
        sandbox_file: origin.sandboxFile,
        heading: nearestHeading(article, node) ?? "(before first heading)",
        copy_number: copies,
        ...content
      }));
    }

    document.addEventListener("copy", onCopy);
    return () => document.removeEventListener("copy", onCopy);
  }, [pathname]);
}
