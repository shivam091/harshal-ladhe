// The toolbar's own hidden form button, since Sandpack exposes no hook for opening a sandbox in CodeSandbox.
const BUTTON_SELECTOR = "[data-sandbox-action='open-in-codesandbox']";

/*
  The button's click is what useAnalytics reports, and it would always say "button". click() dispatches synchronously,
  so the method is swapped in for just that click and put back before anything else reads it.
*/
export function openInCodeSandbox(root: ParentNode, method: "shortcut" | "palette"): void {
  const button = root.querySelector<HTMLButtonElement>(BUTTON_SELECTOR);
  if (!button) return;

  const original = button.getAttribute("data-analytics-method");
  button.setAttribute("data-analytics-method", method);
  try {
    button.click();
  } finally {
    if (original === null) button.removeAttribute("data-analytics-method");
    else button.setAttribute("data-analytics-method", original);
  }
}
