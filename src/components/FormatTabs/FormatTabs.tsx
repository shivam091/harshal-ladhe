import type { JSX, KeyboardEvent } from "react";
import { getNextTabIndex, getTabId } from "@/components/FormatTabs/FormatTabs.helpers";
import type { FormatTabsProps } from "@/components/FormatTabs/FormatTabs.types";

/*
  Controlled, because the selected format also decides which code its parent generates. It has no look
  of its own, so every tool keeps its own tabs while the roles, keys and selected state stay the same everywhere.
*/
export default function FormatTabs<Id extends string>({
  tabs,
  activeId,
  onSelect,
  label,
  panelId,
  TabRow,
  Tab
}: FormatTabsProps<Id>): JSX.Element {
  // Selection follows focus, since switching format is instant and a second key press would only slow readers down.
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
    // Alt+Left is the browser's Back shortcut, so modified keys are never taken over.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const next = getNextTabIndex(event.key, index, tabs.length);
    if (next === null) return;

    event.preventDefault();
    onSelect(tabs[next].id);
    // Found through the DOM because a swapped-in Tab may not forward a ref.
    const nextTab = event.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[next];
    nextTab?.focus();
    // Focusing a tab that's already partly visible doesn't scroll to the rest of it.
    nextTab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  return (
    <>
      <TabRow role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <Tab
            key={tab.id}
            id={panelId ? getTabId(panelId, tab.id) : undefined}
            role="tab"
            type="button"
            aria-selected={tab.id === activeId}
            aria-controls={panelId}
            tabIndex={tab.id === activeId ? 0 : -1}
            data-selected={tab.id === activeId ? "true" : undefined}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </Tab>
        ))}
      </TabRow>
    </>
  );
}

FormatTabs.displayName = "FormatTabs";
