import type { JSX } from "react";
import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/utils/json-ld";

/*
  Google picks the site name shown in search results mainly from WebSite structured data on the
  home page; without it, it may fall back to showing the bare domain.
*/
export default function WebsiteJsonLd(): JSX.Element {
  const json = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: [siteConfig.shortName],
    url: `${siteConfig.url}/`,
    inLanguage: siteConfig.lang
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(json) }}
      />
    </>
  );
}

WebsiteJsonLd.displayName = "WebsiteJsonLd";
