import type { JSX } from "react";
import Image from "next/image";
import type { MDXImageProps } from "@/components/MDXImage/MDXImage.types";
import { imageClass } from "@/components/MDXImage/MDXImage.styles";

// Local files only: next.config.mjs allows no remote hosts, and next/image throws for any it doesn't allow.
function isOptimizable(src: string): boolean {
  return src.startsWith("/");
}

/*
  Markdown images carry no dimensions, so width/height 0 lets the browser size the box from the
  file; authored dimensions are kept when present to reserve space. Served from their own URLs, so
  search engines index the file the page links.
*/
export default function MDXImage({ src, alt = "", title, width, height }: MDXImageProps): JSX.Element {
  if (typeof src !== "string" || !isOptimizable(src)) {
    // eslint-disable-next-line @next/next/no-img-element -- next.config.mjs allows no remote hosts, so remote images can't go through next/image.
    return <img src={typeof src === "string" ? src : undefined} alt={alt} title={title} loading="lazy" decoding="async" className={imageClass} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={Number(width) || 0}
      height={Number(height) || 0}
      className={imageClass}
      style={width ? undefined : { inlineSize: "100%", blockSize: "auto" }}
    />
  );
}

MDXImage.displayName = "MDXImage";
