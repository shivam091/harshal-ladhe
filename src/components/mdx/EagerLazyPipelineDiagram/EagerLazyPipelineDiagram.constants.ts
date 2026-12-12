// The eight source values both panels run through filter(even), map(× 10) and a limit of two results.
export const SOURCE = [1, 2, 3, 4, 5, 6, 7, 8];
// How many results the pipeline keeps: slice(0, 2) in the eager panel, take(2) in the lazy one.
export const LIMIT = 2;

// Left edge of the step labels shared by both panels.
export const LABEL_X = 16;
// Left edge of the first cell column, leaving room for the longest label, "filter(even)".
export const GRID_X = 132;
// Width and height of one value cell.
export const CELL_W = 40;
export const CELL_H = 34;
// Horizontal distance between the left edges of neighbouring cells.
export const COL_STEP = 46;
// Vertical distance between the tops of neighbouring step rows; the 14px gap holds the lazy panel's arrows.
export const ROW_STEP = 48;

// Top of the eager panel's first row, below its title.
export const EAGER_ROW_Y = 40;
// Y offset of the whole lazy panel, below the eager panel and the divider.
export const LAZY_Y = 272;
// Top of the lazy panel's first row, leaving room for the read-order numbers above the columns.
export const LAZY_ROW_Y = LAZY_Y + 52;

// Overall canvas size.
export const VIEW_W = 512;
export const VIEW_H = 540;
