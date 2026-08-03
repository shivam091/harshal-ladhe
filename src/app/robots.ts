// Points crawlers at the sitemap, which the admin also reads to send changed pages to IndexNow.
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Required for `output: "export"` — tells Next.js this route is fully static.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/unsubscribe/"]
    },
    sitemap: `${siteConfig.url}/sitemap.xml`
  };
}
