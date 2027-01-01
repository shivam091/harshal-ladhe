// Built from the panel's id, so a panel can name its active tab without either side hard-coding the other's id.
export function getTabId(panelId: string, tabId: string): string {
  return `${panelId}-tab-${tabId}`;
}

// Wraps at both ends, as the ARIA tabs pattern expects; null leaves every other key to the browser.
export function getNextTabIndex(key: string, index: number, count: number): number | null {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
