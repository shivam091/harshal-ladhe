"use client";

import { useEffect, useRef } from "react";
import { useSandpack } from "@codesandbox/sandpack-react";
import { trackEvent } from "@/lib/analytics";
import type { SandboxFiles } from "@/lib/sandbox/sandbox";

/*
  Whether a reader changed the example rather than only reading it. Sent once per sandbox per page
  view, the first time any file differs from the original. Compared the same way as the editor's modified-tab dots, so
  files Sandpack adds for the template never count as edits.
*/
export function useSandboxEditTracking(slug: string, originalFiles: SandboxFiles): void {
  const { sandpack } = useSandpack();
  const sentRef = useRef(false);

  useEffect(() => {
    if (sentRef.current) return;

    const editedPath = Object.keys(originalFiles).find((path) => {
      const entry = originalFiles[path];
      const originalCode = typeof entry === "string" ? entry : entry.code;
      const currentCode = sandpack.files[path]?.code;
      return currentCode != null && currentCode !== originalCode;
    });
    if (!editedPath) return;

    sentRef.current = true;
    trackEvent("sandbox_edit", { event_label: slug, file: editedPath });
  }, [slug, originalFiles, sandpack.files]);
}
