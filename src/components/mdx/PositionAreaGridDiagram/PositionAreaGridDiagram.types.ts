// One of the nine regions position-area can choose from, kept as data so every cell is drawn by the same code.
export interface AreaCell {
  // The keyword(s) a reader would write to pick this region, or "anchor" for the middle cell.
  label: string;
  // Zero-based column, so the left-to-right order matches the physical grid.
  column: number;
  // Zero-based row, so the top-to-bottom order matches the physical grid.
  row: number;
  // Whether the example placement in the caption covers this cell, so the span rule can be seen rather than described.
  isSpanned: boolean;
}
