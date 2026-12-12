import type { JSX } from "react";
import {
  SOURCE,
  LIMIT,
  LABEL_X,
  GRID_X,
  CELL_W,
  CELL_H,
  COL_STEP,
  ROW_STEP,
  EAGER_ROW_Y,
  LAZY_Y,
  LAZY_ROW_Y,
  VIEW_W,
  VIEW_H
} from "@/components/mdx/EagerLazyPipelineDiagram/EagerLazyPipelineDiagram.constants";
import { Wrapper, Svg } from "@/components/mdx/EagerLazyPipelineDiagram/EagerLazyPipelineDiagram.styles";

type Tone = "neutral" | "accent" | "success" | "danger" | "unread";

// Fill and stroke per cell role; colour is never the only signal, every cell also carries a value or a mark.
const TONES: Record<Tone, { fill: string; stroke: string; text: string; dash?: string }> = {
  neutral: { fill: "var(--color-bg-muted)", stroke: "var(--color-border-default)", text: "var(--color-fg-default)" },
  accent: { fill: "var(--color-bg-accent-muted)", stroke: "var(--color-border-accent-emphasis)", text: "var(--color-fg-default)" },
  success: { fill: "var(--color-bg-success-muted)", stroke: "var(--color-border-success-emphasis)", text: "var(--color-fg-default)" },
  danger: { fill: "var(--color-bg-danger-muted)", stroke: "var(--color-border-danger-emphasis)", text: "var(--color-fg-danger)" },
  unread: { fill: "none", stroke: "var(--color-border-muted)", text: "var(--color-fg-muted)", dash: "4 3" }
};

const isEven = (n: number): boolean => n % 2 === 0;
const colX = (col: number): number => GRID_X + col * COL_STEP;

// The eager panel's arrays, each one built in full before the next step starts.
const FILTERED = SOURCE.filter(isEven);
const MAPPED = FILTERED.map((n) => n * 10);
const SLICED = MAPPED.slice(0, LIMIT);

/*
  How far the lazy pipeline reads: up to and including the value that produces its LIMIT-th result.
  With 1..8, filter(even) and take(2), that's the fourth value; 5..8 are never read.
*/
const LAZY_READS = (() => {
  let kept = 0;
  for (let i = 0; i < SOURCE.length; i++) {
    if (isEven(SOURCE[i]) && ++kept === LIMIT) return i + 1;
  }
  return SOURCE.length;
})();

function Cell({ x, y, tone, label }: { x: number; y: number; tone: Tone; label: string }): JSX.Element {
  const style = TONES[tone];
  return (
    <g>
      <rect x={x} y={y} width={CELL_W} height={CELL_H} rx={6} fill={style.fill} stroke={style.stroke} strokeWidth={1.5} strokeDasharray={style.dash} />
      <text x={x + CELL_W / 2} y={y + CELL_H / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={style.text}>
        {label}
      </text>
    </g>
  );
}

function RowLabel({ y, children }: { y: number; children: string }): JSX.Element {
  return (
    <text x={LABEL_X} y={y + CELL_H / 2 + 5} fontSize={12} fontFamily="'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace" fill="var(--color-fg-default)">
      {children}
    </text>
  );
}

// Short down arrow in the gap between two rows of the lazy panel, showing one value moving to the next step.
function DownArrow({ col, fromRow }: { col: number; fromRow: number }): JSX.Element {
  const x = colX(col) + CELL_W / 2;
  const y1 = LAZY_ROW_Y + fromRow * ROW_STEP + CELL_H + 1;
  return <line x1={x} y1={y1} x2={x} y2={y1 + ROW_STEP - CELL_H - 4} stroke="var(--color-fg-accent)" strokeWidth={1.5} markerEnd="url(#eager-lazy-arrow)" />;
}

/*
  Two panels running the same pipeline over 1..8: filter(even), map(× 10), keep two results. The eager
  panel reads row by row, building a new array at every step; the lazy panel reads column by column,
  one value through every step, and stops after the fourth value because take(2) has what it needs.
  Anchors the "Two Ways to Run the Same Pipeline" section before the post counts the savings.
*/
export default function EagerLazyPipelineDiagram(): JSX.Element {
  const eagerRows: { label: string; values: number[]; tone: Tone; note?: string }[] = [
    { label: "source", values: SOURCE, tone: "neutral" },
    { label: "filter(even)", values: FILTERED, tone: "accent", note: "new array" },
    { label: "map(× 10)", values: MAPPED, tone: "accent", note: "new array" },
    { label: "slice(0, 2)", values: SLICED, tone: "success", note: "new array" }
  ];
  const eagerCallbacks = SOURCE.length + FILTERED.length;
  const lazyCallbacks = LAZY_READS + SOURCE.slice(0, LAZY_READS).filter(isEven).length;

  return (
    <Wrapper>
      <Svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-labelledby="eager-lazy-diagram-title eager-lazy-diagram-desc">
        <title id="eager-lazy-diagram-title">Eager array pipeline compared with a lazy iterator pipeline</title>
        <desc id="eager-lazy-diagram-desc">
          The same pipeline, filter even numbers, multiply by ten and keep two results, runs over the values 1 to 8 twice.
          Eagerly, with array methods, each step processes every value it is given and builds a new array: filter reads
          all eight values and builds [2, 4, 6, 8], map builds [20, 40, 60, 80], and slice builds [20, 40]. That is
          {` ${eagerCallbacks}`} callback calls and three new arrays. Lazily, with iterator helpers, one value at a time
          passes through every step: 1 is rejected, 2 becomes 20 and is kept, 3 is rejected, 4 becomes 40 and is kept,
          and take(2) then closes the source. Values 5 to 8 are never read. That is {LAZY_READS} reads, {lazyCallbacks}
          {" "}callback calls and no intermediate arrays.
        </desc>

        <defs>
          <marker id="eager-lazy-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill="var(--color-fg-accent)" />
          </marker>
        </defs>

        {/* Eager panel: read row by row, every row a complete new array. */}
        <text x={LABEL_X} y={24} fontSize={14} fontWeight={700} fill="var(--color-fg-default)">
          Eager (array methods): one whole step at a time
        </text>
        {eagerRows.map((row, rowIndex) => {
          const y = EAGER_ROW_Y + rowIndex * ROW_STEP;
          const end = colX(row.values.length - 1) + CELL_W;
          return (
            <g key={row.label}>
              <RowLabel y={y}>{row.label}</RowLabel>
              {row.values.map((value, col) => (
                <Cell key={col} x={colX(col)} y={y} tone={row.tone} label={String(value)} />
              ))}
              {row.note && (
                <text x={end + 10} y={y + CELL_H / 2 + 4} fontSize={11} fontStyle="italic" fill="var(--color-fg-muted)">
                  ← {row.note}
                </text>
              )}
            </g>
          );
        })}
        <text x={LABEL_X} y={EAGER_ROW_Y + 4 * ROW_STEP + 8} fontSize={12} fill="var(--color-fg-muted)">
          {`${SOURCE.length} reads · ${eagerCallbacks} callback calls · 3 new arrays`}
        </text>

        <line x1={LABEL_X} y1={LAZY_Y - 12} x2={VIEW_W - LABEL_X} y2={LAZY_Y - 12} stroke="var(--color-border-muted)" strokeWidth={1} />

        {/* Lazy panel: read column by column, each value going through every step before the next is read. */}
        <text x={LABEL_X} y={LAZY_Y + 14} fontSize={14} fontWeight={700} fill="var(--color-fg-default)">
          Lazy (iterator helpers): one value at a time
        </text>
        {["source", "filter(even)", "map(× 10)", "take(2)"].map((label, rowIndex) => (
          <RowLabel key={label} y={LAZY_ROW_Y + rowIndex * ROW_STEP}>{label}</RowLabel>
        ))}
        {SOURCE.map((value, col) => {
          const x = colX(col);
          const read = col < LAZY_READS;
          if (!read) {
            return <Cell key={col} x={x} y={LAZY_ROW_Y} tone="unread" label={String(value)} />;
          }
          const kept = isEven(value);
          return (
            <g key={col}>
              {/* Read order, so the column-by-column traversal is legible without colour. */}
              <text x={x + CELL_W / 2} y={LAZY_ROW_Y - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-fg-accent)">
                {`#${col + 1}`}
              </text>
              <Cell x={x} y={LAZY_ROW_Y} tone="neutral" label={String(value)} />
              <DownArrow col={col} fromRow={0} />
              <Cell x={x} y={LAZY_ROW_Y + ROW_STEP} tone={kept ? "accent" : "danger"} label={kept ? String(value) : "✗"} />
              {kept && (
                <>
                  <DownArrow col={col} fromRow={1} />
                  <Cell x={x} y={LAZY_ROW_Y + 2 * ROW_STEP} tone="accent" label={String(value * 10)} />
                  <DownArrow col={col} fromRow={2} />
                  <Cell x={x} y={LAZY_ROW_Y + 3 * ROW_STEP} tone="success" label={String(value * 10)} />
                </>
              )}
            </g>
          );
        })}
        {/* The unread columns' explanation sits where their filter and map cells would have been. */}
        <text
          x={colX(LAZY_READS) + ((SOURCE.length - LAZY_READS) * COL_STEP - (COL_STEP - CELL_W)) / 2}
          y={LAZY_ROW_Y + ROW_STEP + CELL_H / 2 + 4}
          textAnchor="middle" fontSize={11} fontStyle="italic" fill="var(--color-fg-muted)"
        >
          never read:
        </text>
        <text
          x={colX(LAZY_READS) + ((SOURCE.length - LAZY_READS) * COL_STEP - (COL_STEP - CELL_W)) / 2}
          y={LAZY_ROW_Y + ROW_STEP + CELL_H / 2 + 20}
          textAnchor="middle" fontSize={11} fontStyle="italic" fill="var(--color-fg-muted)"
        >
          take(2) closed the source
        </text>
        <text x={LABEL_X} y={LAZY_ROW_Y + 4 * ROW_STEP + 8} fontSize={12} fill="var(--color-fg-muted)">
          {`${LAZY_READS} reads · ${lazyCallbacks} callback calls · no intermediate arrays`}
        </text>
      </Svg>
    </Wrapper>
  );
}

EagerLazyPipelineDiagram.displayName = "EagerLazyPipelineDiagram";
