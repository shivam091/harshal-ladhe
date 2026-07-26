// What an editor really put on the clipboard, which the page selection can't tell when lines are virtualised or nothing is selected.
export type CopyDetails = {
  text: string;
  // The whole file was selected, so a report can tell taking the example from lifting a line of it.
  wholeBlock: boolean;
};

// Keyed by the event, so the details go with it and can never be read for the next copy.
const details = new WeakMap<Event, CopyDetails>();

// Called by the editor before the event reaches the document, where useProseCopy reads it.
export function recordCopy(event: Event, value: CopyDetails): void {
  details.set(event, value);
}

// Undefined outside an editor, where the page selection is already accurate.
export function readCopy(event: Event): CopyDetails | undefined {
  return details.get(event);
}
