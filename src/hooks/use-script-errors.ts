"use client";

import { useEffect } from "react";
import { mixpanelTrack } from "@/lib/mixpanel";

// Enough to see that something is breaking and where, without a looping error spending the month's events.
const MAX_ERRORS_PER_LOAD = 5;

// Mixpanel caps a property at 255 characters; a stack trace past that is cut anyway.
const MAX_ERROR_LENGTH = 255;

// Render errors are the ones an error boundary caught, so the reader saw an error page rather than a glitch.
type ScriptErrorKind = "error" | "unhandled_rejection" | "render";

// Module-level so the error pages and the window listeners share one cap per page load.
let errorCount = 0;

// So a script error is seen with the page and the replay it happened in, not only in a reader's console.
export function reportScriptError(kind: ScriptErrorKind, message: string, details: { source?: string; line?: number; digest?: string; boundary?: string } = {}): void {
  if (errorCount >= MAX_ERRORS_PER_LOAD) return;
  errorCount += 1;
  mixpanelTrack("js_error", {
    error_kind: kind,
    error_message: message.slice(0, MAX_ERROR_LENGTH),
    error_source: (details.source ?? "").slice(0, MAX_ERROR_LENGTH),
    error_line: details.line ?? 0,
    // Production hides a server error's message; the digest is what matches it to the server log.
    ...(details.digest && { error_digest: details.digest }),
    ...(details.boundary && { error_boundary: details.boundary }),
    path: window.location.pathname
  });
}

// React keeps errors its boundaries catch to itself, so only the ones nothing caught reach these listeners.
export function useScriptErrors(): void {
  useEffect(() => {
    // Script and image load failures arrive here too, without a message; those are the ad blockers', not the site's.
    function onError(e: ErrorEvent): void {
      if (!e.message) return;
      reportScriptError("error", e.message, { source: e.filename, line: e.lineno });
    }

    function onRejection(e: PromiseRejectionEvent): void {
      const reason: unknown = e.reason;
      reportScriptError("unhandled_rejection", reason instanceof Error ? reason.message : String(reason));
    }

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
}
