import type { AreaCell } from "@/components/mdx/PositionAreaGridDiagram/PositionAreaGridDiagram.types";

// Row-major so the array reads in the same order as the grid does on screen.
export const CELLS: AreaCell[] = [
  { label: "top left", column: 0, row: 0, isSpanned: false },
  { label: "top", column: 1, row: 0, isSpanned: false },
  { label: "top right", column: 2, row: 0, isSpanned: false },
  { label: "left", column: 0, row: 1, isSpanned: false },
  { label: "anchor", column: 1, row: 1, isSpanned: false },
  { label: "right", column: 2, row: 1, isSpanned: false },
  { label: "bottom left", column: 0, row: 2, isSpanned: false },
  { label: "bottom", column: 1, row: 2, isSpanned: true },
  { label: "bottom right", column: 2, row: 2, isSpanned: true },
];

// Left edge of the grid, chosen to centre three cells within the canvas.
export const GRID_LEFT = 60;

// Top of the grid, leaving a margin above it so the outline isn't clipped.
export const GRID_TOP = 16;

// Wide enough for the longest label, "bottom right", at the label font size.
export const CELL_W = 100;

// Shorter than wide because the cells model a wide containing block, which is how tooltips are usually placed.
export const CELL_H = 52;
