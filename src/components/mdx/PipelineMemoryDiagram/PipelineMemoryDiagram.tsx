import type { JSX } from "react";
import {
  SOURCE_SIZE,
  KEPT_SIZE,
  LEFT_X,
  FULL_W,
  TINY_W,
  BAR_H,
  BAR_STEP,
  HEADING_GAP,
  GROUP_STEP,
  FIRST_GROUP_Y,
  VIEW_W,
  VIEW_H
} from "@/components/mdx/PipelineMemoryDiagram/PipelineMemoryDiagram.constants";
import { Wrapper, Svg } from "@/components/mdx/PipelineMemoryDiagram/PipelineMemoryDiagram.styles";

type Kind = "source" | "intermediate" | "iterator";

interface Bar {
  label: string;
  // Item count drawn to scale, or null for a few fixed-size objects drawn at TINY_W.
  items: number | null;
  kind: Kind;
}

// Source data in neutral, avoidable intermediate arrays in attention, lazy machinery in success.
const KIND_STYLE: Record<Kind, { fill: string; stroke: string }> = {
  source: { fill: "var(--color-bg-muted)", stroke: "var(--color-border-default)" },
  intermediate: { fill: "var(--color-bg-attention-muted)", stroke: "var(--color-border-attention-emphasis)" },
  iterator: { fill: "var(--color-bg-success-muted)", stroke: "var(--color-border-success-emphasis)" }
};

const format = (n: number): string => n.toLocaleString("en-GB");

const SCENARIOS: { heading: string; code: string; bars: Bar[] }[] = [
  {
    heading: "Eager: array methods",
    code: "data.filter(keep).map(double)",
    bars: [
      { label: `source array: ${format(SOURCE_SIZE)} items`, items: SOURCE_SIZE, kind: "source" },
      { label: `filtered array: ${format(KEPT_SIZE)} items`, items: KEPT_SIZE, kind: "intermediate" },
      { label: `mapped array, being built: up to ${format(KEPT_SIZE)} items`, items: KEPT_SIZE, kind: "intermediate" }
    ]
  },
  {
    heading: "Lazy, but over an array",
    code: "data.values().filter(keep).map(double)",
    bars: [
      { label: `source array: ${format(SOURCE_SIZE)} items, still all in memory`, items: SOURCE_SIZE, kind: "source" },
      { label: "3 small iterator objects and the current value", items: null, kind: "iterator" }
    ]
  },
  {
    heading: "Lazy over a lazy source",
    code: "readRecords().filter(keep).map(double)",
    bars: [
      { label: "generator holding one record at a time", items: null, kind: "iterator" },
      { label: "3 small iterator objects and the current value", items: null, kind: "iterator" }
    ]
  }
];

/*
  Memory held at the busiest moment of the same filter-then-map pipeline, drawn to scale for a
  one-million-item source. Eager: source plus two intermediate arrays while map() runs. Lazy over an
  array: the intermediates disappear but the source array stays. Lazy over a generator: nothing
  proportional to the input is held. Anchors the "Memory: No Intermediate Arrays" section.
*/
export default function PipelineMemoryDiagram(): JSX.Element {
  return (
    <Wrapper>
      <Svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-labelledby="pipeline-memory-diagram-title pipeline-memory-diagram-desc">
        <title id="pipeline-memory-diagram-title">Memory held by eager and lazy pipelines</title>
        <desc id="pipeline-memory-diagram-desc">
          Bars drawn to scale show what is in memory at the busiest moment of a filter-then-map pipeline over one million
          items, with the filter keeping one in three. With array methods, the source array, a filtered array of about
          333,000 items and the mapped array being built are all held at once. With iterator helpers over an array, the
          two intermediate arrays disappear, but the one-million-item source array is still in memory, plus three small
          iterator objects. With iterator helpers over a generator that reads one record at a time, only that record and
          the three iterator objects are held, whatever the size of the input.
        </desc>

        {SCENARIOS.map((scenario, groupIndex) => {
          const top = FIRST_GROUP_Y + groupIndex * GROUP_STEP;
          return (
            <g key={scenario.heading}>
              <text x={LEFT_X} y={top} fontSize={14} fontWeight={700} fill="var(--color-fg-default)">
                {scenario.heading}
              </text>
              <text
                x={VIEW_W - LEFT_X} y={top} textAnchor="end" fontSize={11}
                fontFamily="'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
                fill="var(--color-fg-muted)"
              >
                {scenario.code}
              </text>
              {scenario.bars.map((bar, barIndex) => {
                const y = top + HEADING_GAP + barIndex * BAR_STEP;
                const width = bar.items === null ? TINY_W : (bar.items / SOURCE_SIZE) * FULL_W;
                const style = KIND_STYLE[bar.kind];
                // Labels go inside wide bars and after narrow ones, so they never overflow the canvas.
                const inside = width > 300;
                return (
                  <g key={bar.label}>
                    <rect x={LEFT_X} y={y} width={width} height={BAR_H} rx={3} fill={style.fill} stroke={style.stroke} strokeWidth={1.5} />
                    <text
                      x={inside ? LEFT_X + 8 : LEFT_X + width + 8} y={y + BAR_H / 2 + 4}
                      fontSize={11} fill="var(--color-fg-default)"
                    >
                      {bar.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Legend: colour is backed by every bar's own label, this just names the three roles. */}
        <g fontSize={11}>
          {([
            ["source", "source data", LEFT_X],
            ["intermediate", "intermediate arrays", LEFT_X + 140],
            ["iterator", "lazy machinery", LEFT_X + 310]
          ] as const).map(([kind, label, x]) => (
            <g key={kind}>
              <rect x={x} y={VIEW_H - 30} width={14} height={14} rx={3} fill={KIND_STYLE[kind].fill} stroke={KIND_STYLE[kind].stroke} />
              <text x={x + 20} y={VIEW_H - 19} fill="var(--color-fg-default)">{label}</text>
            </g>
          ))}
        </g>
      </Svg>
    </Wrapper>
  );
}

PipelineMemoryDiagram.displayName = "PipelineMemoryDiagram";
