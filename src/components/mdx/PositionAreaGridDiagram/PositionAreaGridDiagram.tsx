import type { JSX } from "react";
import {
  CELLS,
  GRID_LEFT,
  GRID_TOP,
  CELL_W,
  CELL_H,
} from "@/components/mdx/PositionAreaGridDiagram/PositionAreaGridDiagram.constants";
import { Wrapper, Svg } from "@/components/mdx/PositionAreaGridDiagram/PositionAreaGridDiagram.styles";

/*
  Drawn because "a three-by-three grid centred on the anchor" is hard to hold in your head from prose alone, and
  highlighting the cells a span covers shows the rule that a keyword list alone can't.
*/
export default function PositionAreaGridDiagram(): JSX.Element {
  return (
    <>
      <Wrapper>
        <Svg viewBox="0 0 420 240" role="img" aria-labelledby="position-area-grid-title position-area-grid-desc">
          <title id="position-area-grid-title">The nine regions that position-area chooses between</title>
          <desc id="position-area-grid-desc">
            A three-by-three grid with the anchor in the middle cell. The other eight cells are named top left, top,
            top right, left, right, bottom left, bottom and bottom right. The bottom and bottom right cells are
            highlighted to show that position-area: bottom span-right covers the cell below the anchor and the one
            beside it.
          </desc>

          {CELLS.map((cell) => {
            const x = GRID_LEFT + cell.column * CELL_W;
            const y = GRID_TOP + cell.row * CELL_H;
            const isAnchor = cell.label === "anchor";
            const color = isAnchor ? "var(--color-fg-default)" : cell.isSpanned ? "var(--color-fg-success)" : "var(--color-fg-muted)";

            return (
              <g key={cell.label}>
                <rect
                  x={x} y={y} width={CELL_W} height={CELL_H}
                  fill={isAnchor || cell.isSpanned ? color : "none"} fillOpacity={isAnchor ? 0.18 : cell.isSpanned ? 0.15 : undefined}
                  stroke={isAnchor || cell.isSpanned ? color : "var(--color-border-muted)"} strokeWidth={isAnchor || cell.isSpanned ? 2 : 1}
                  strokeDasharray={isAnchor || cell.isSpanned ? undefined : "4 3"}
                />
                <text x={x + CELL_W / 2} y={y + CELL_H / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={isAnchor || cell.isSpanned ? 700 : 400} fill={color}>
                  {cell.label}
                </text>
              </g>
            );
          })}

          <text x={210} y={GRID_TOP + CELL_H * 3 + 24} textAnchor="middle" fontSize={11} fontWeight={600} fill="var(--color-fg-default)">
            position-area: bottom span-right
          </text>
          <text x={210} y={GRID_TOP + CELL_H * 3 + 40} textAnchor="middle" fontSize={10} fill="var(--color-fg-muted)">
            The element fills the highlighted cells, aligned to the anchor&apos;s left edge.
          </text>
        </Svg>
      </Wrapper>
    </>
  );
}

PositionAreaGridDiagram.displayName = "PositionAreaGridDiagram";
