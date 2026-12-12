// Size of the source in the diagram's scenario: data.filter(keep).map(double) with filter keeping 1 in 3.
export const SOURCE_SIZE = 1_000_000;
// Items that survive the filter, so also the length of the mapped array.
export const KEPT_SIZE = Math.ceil(SOURCE_SIZE / 3);

// Left edge shared by every bar and label.
export const LEFT_X = 16;
// Width that represents SOURCE_SIZE items; every array bar is drawn to this scale.
export const FULL_W = 480;
// Width of a bar standing for a handful of fixed-size objects, too small to draw to scale.
export const TINY_W = 6;
// Height of one bar, and the vertical distance from one bar's top to the next.
export const BAR_H = 18;
export const BAR_STEP = 30;
// Vertical space taken by one scenario's heading before its first bar.
export const HEADING_GAP = 14;
// Vertical distance from one scenario's heading to the next.
export const GROUP_STEP = 124;
// Top of the first scenario's heading.
export const FIRST_GROUP_Y = 28;

// Overall canvas size.
export const VIEW_W = 512;
export const VIEW_H = 420;
