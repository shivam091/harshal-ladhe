"use client";

import { useState } from "react";
import type { JSX } from "react";
import { toCrontabLine, toGithubActionsYaml, toKubernetesCronJob } from "@/components/CronBuilder/CronBuilder.utils";
import FormatTabs from "@/components/FormatTabs";
import GeneratedCode from "@/components/GeneratedCode";
import { Segmented, Segment } from "@/components/CronBuilder/ExportPanel/ExportPanel.styles";
import { Panel, PanelHeader, PanelTitle, PanelBody } from "@/components/CronBuilder/CronBuilder.styles";
import type { ExportPanelProps } from "@/components/CronBuilder/CronBuilder.types";

// Three real places a cron string actually gets pasted — a bare crontab line, a GitHub Actions workflow schedule, and a Kubernetes CronJob manifest — reached through utils/cron-export.ts, which all three read from the same 5 fields via toCrontabLine.
const FORMATS = [
  { id: "crontab", label: "Crontab", language: "bash", build: toCrontabLine },
  { id: "github", label: "GitHub Actions", language: "yaml", build: toGithubActionsYaml },
  { id: "kubernetes", label: "Kubernetes", language: "yaml", build: toKubernetesCronJob }
] as const;

export default function ExportPanel({ state }: ExportPanelProps): JSX.Element {
  const [activeFormat, setActiveFormat] = useState<(typeof FORMATS)[number]["id"]>("crontab");

  const format = FORMATS.find((f) => f.id === activeFormat) ?? FORMATS[0];
  const code = format.build(state);

  return (
    <>
      <Panel>
        <PanelHeader>
          <PanelTitle>Export</PanelTitle>
          <FormatTabs tabs={FORMATS} activeId={activeFormat} onSelect={setActiveFormat} TabRow={Segmented} Tab={Segment} label="Export format" />
        </PanelHeader>
        <PanelBody>
          <GeneratedCode code={code} language={format.language} label={`Generated ${format.label} code`} />
        </PanelBody>
      </Panel>
    </>
  );
}

ExportPanel.displayName = "ExportPanel";
