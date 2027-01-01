"use client";

import { useState } from "react";
import type { JSX } from "react";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import CopyButton from "@/components/CopyButton";
import Shimmer from "@/components/Shimmer";
import { CodeBlockWrapper, Pre } from "@/components/CodeBlock/CodeBlock.styles";
import type { GeneratedCodeProps } from "@/components/GeneratedCode/GeneratedCode.types";

// CodeBlock highlights on the server, which can't follow code that changes with every edit, so this does it in the browser.
export default function GeneratedCode({ code, language, label }: GeneratedCodeProps): JSX.Element {
  const [copyTrigger, setCopyTrigger] = useState(0);
  const html = useHighlightedCode(code, language);

  return (
    <>
      <CodeBlockWrapper>
        <CopyButton code={code} onCopy={() => setCopyTrigger((prev) => prev + 1)} />
        <Pre tabIndex={0} role="region" aria-label={label} data-has-copy-button dangerouslySetInnerHTML={{ __html: html }} />
        <Shimmer trigger={copyTrigger} />
      </CodeBlockWrapper>
    </>
  );
}

GeneratedCode.displayName = "GeneratedCode";
