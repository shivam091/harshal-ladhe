import type { ComponentPropsWithoutRef, ComponentType } from "react";

// Only what a tab shows, so a format can carry its own language and builder alongside.
export interface FormatTab<Id extends string> {
  id: Id;
  label: string;
}

// Generic over the ids so a mistyped format fails at build time rather than showing nothing.
export interface FormatTabsProps<Id extends string> {
  tabs: readonly FormatTab<Id>[];
  activeId: Id;
  onSelect: (id: Id) => void;
  // Names the group for screen readers, which can't infer what the tabs switch between.
  label: string;
  // Id of the element with role="tabpanel", so assistive tech can jump from a tab to its output. Name that panel with getTabId.
  panelId?: string;
  // Required rather than defaulted, so no tool can end up with tabs that don't match the rest of it.
  TabRow: ComponentType<ComponentPropsWithoutRef<"div">>;
  // Must style `[data-selected="true"]`, the only visible sign of which format is active.
  Tab: ComponentType<ComponentPropsWithoutRef<"button">>;
}
