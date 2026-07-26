import type { EditorState, Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { recordCopy } from "@/lib/copy-tracking";

// Mirrors CodeMirror's own copy: the selected ranges, or each cursor's whole line when nothing is selected.
function clipboardText(state: EditorState): string {
  const selected = state.selection.ranges.filter((range) => !range.empty);
  if (selected.length > 0) return selected.map((range) => state.sliceDoc(range.from, range.to)).join(state.lineBreak);

  const lines = new Map<number, string>();
  for (const range of state.selection.ranges) {
    const line = state.doc.lineAt(range.head);
    lines.set(line.number, line.text);
  }
  return [...lines.values()].join(state.lineBreak) + state.lineBreak;
}

/*
  The page selection only holds the lines on screen and is empty on a line copy, so the editor records what it copies
  for useProseCopy. Returns false so CodeMirror still writes the clipboard itself.
*/
export const sandboxCopyTrackingExtension: Extension = EditorView.domEventHandlers({
  copy(event, view) {
    const { main } = view.state.selection;
    recordCopy(event, {
      text: clipboardText(view.state),
      wholeBlock: main.from === 0 && main.to === view.state.doc.length && main.to > 0
    });
    return false;
  }
});
