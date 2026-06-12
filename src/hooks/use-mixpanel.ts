"use client";

import { useEffect } from "react";
import { THEME_KEY } from "@/constants/color-scheme";
import { resolveConsentStatus } from "@/lib/consent";
import { configureMixpanel, mixpanelRegister, syncMixpanelConsent } from "@/lib/mixpanel";

// Falls back to "system" where storage is blocked, so every event still carries a theme.
function readTheme(): string {
  try {
    return window.localStorage.getItem(THEME_KEY) ?? "system";
  } catch {
    return "system";
  }
}

// So every report can be split by the reader's preferences and consent answer.
export function useMixpanel(token: string | null): void {
  // In render rather than the effect, because children's effects run first and an event sent from one would be lost.
  configureMixpanel(token);

  useEffect(() => {
    if (!token) return;

    mixpanelRegister({
      theme: readTheme(),
      prefers_reduced_motion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      prefers_dark: window.matchMedia("(prefers-color-scheme: dark)").matches
    });

    resolveConsentStatus().then((status) => {
      mixpanelRegister({ consent_status: status });
      syncMixpanelConsent(status);
    });
  }, [token]);
}
