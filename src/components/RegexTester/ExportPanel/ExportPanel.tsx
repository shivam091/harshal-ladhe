"use client";

import { useState } from "react";
import type { JSX } from "react";
import { toJava, toJavaScript, toPython, toRuby } from "@/components/RegexTester/RegexTester.utils";
import FormatTabs from "@/components/FormatTabs";
import GeneratedCode from "@/components/GeneratedCode";
import { Segmented, Segment } from "@/components/RegexTester/ExportPanel/ExportPanel.styles";
import { Panel, PanelHeader, PanelTitle, PanelBody } from "@/components/RegexTester/RegexTester.styles";
import type { ExportPanelProps } from "@/components/RegexTester/RegexTester.types";

// Each target language's own way of embedding this pattern, reached through utils/regex-export.ts — a best-effort flag translation (Ruby/Python/Java have no equivalent to JS's 'g'/'y'), not a certified cross-dialect regex converter.
const FORMATS = [
  { id: "javascript", label: "JavaScript", language: "javascript", build: toJavaScript },
  { id: "ruby", label: "Ruby", language: "ruby", build: toRuby },
  { id: "python", label: "Python", language: "python", build: toPython },
  { id: "java", label: "Java", language: "java", build: toJava }
] as const;

// Shows one language at a time, since a reader only ever needs the pattern in the one they're writing.
export default function ExportPanel({ state }: ExportPanelProps): JSX.Element {
  const [activeFormat, setActiveFormat] = useState<(typeof FORMATS)[number]["id"]>("javascript");

  const format = FORMATS.find((f) => f.id === activeFormat) ?? FORMATS[0];
  const code = format.build(state);

  return (
    <>
      <Panel>
        <PanelHeader>
          <PanelTitle>Export</PanelTitle>
          <FormatTabs tabs={FORMATS} activeId={activeFormat} onSelect={setActiveFormat} TabRow={Segmented} Tab={Segment} label="Export language" />
        </PanelHeader>
        <PanelBody>
          <GeneratedCode code={code} language={format.language} label={`Generated ${format.label} code`} />
        </PanelBody>
      </Panel>
    </>
  );
}

ExportPanel.displayName = "ExportPanel";
