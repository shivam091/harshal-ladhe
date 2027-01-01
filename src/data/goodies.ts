import type { ComponentType } from "react";
import type { IconBoopProps, IconName } from "@/icons/icons";
import type { ChangelogEntry } from "@/components/Changelog/Changelog.types";
import type { GoodieMetadataImage } from "@/utils/goodie-metadata";
import IconCodeBlock from "@/icons/IconCodeBlock";
import IconBulb from "@/icons/IconBulb";
import IconCron from "@/icons/IconCron";
import IconRegex from "@/icons/IconRegex";

// Every goodie is a card linking to a section, so each needs an icon, a blurb, and a route.
export interface Goodie {
  name: string;
  // One short line for the index card and under the page title; omitted where `description` is already that short.
  excerpt?: string;
  description: string;
  // Typed to the icon registry so a misspelt name fails at build time.
  icon: IconName;
  // Takes over from `icon` when a goodie has its own boop animation.
  iconComponent?: ComponentType<IconBoopProps>;
  href: string;
  // Kept here rather than on the page so the visible cover, share preview, feed thumbnail and image sitemap all use the same cover.
  image?: GoodieMetadataImage;
  // Kept on the record, like posts and snippets, but not rendered on the goodie pages; omitted for the Snippets and Tutorials cards, which are indexes rather than goodies.
  changelog?: ChangelogEntry[];
}

// Hand-curated rather than derived so the page controls order and wording.
export const goodies: Goodie[] = [
  {
    name: "Snippets",
    description: "Concise code fragments to solve discrete challenges.",
    icon: "codeBlock",
    iconComponent: IconCodeBlock,
    href: "/snippets"
  },
  {
    name: "Tutorials",
    description: "In-depth, step-by-step guides for building things from scratch.",
    icon: "bulb",
    iconComponent: IconBulb,
    href: "/tutorials"
  },
  {
    name: "Cron Expression Builder",
    excerpt: "Build cron schedules and read them in plain English.",
    description: "Field-by-field cron builder — per-field mode widgets (or a raw Custom value) generate the 5-field string, invalid fields are flagged, a plain-English description reads it back, and a live next-5-runs preview with crontab/GitHub Actions/Kubernetes export.",
    icon: "cron",
    iconComponent: IconCron,
    href: "/goodie/cron-expression-builder",
    image: {
      path: "/assets/img/goodies/cron-expression-builder/cover.webp",
      width: 1536,
      height: 1024,
      alt: "A dark-themed cover image for the Cron Expression Builder, showing the expression */15 9-17 * * 1-5 read back as “Every 15 minutes, between 09:00 and 17:59, on Monday through Friday”, above the five schedule fields and the next five runs.",
      caption: "Building a weekday schedule field by field, with a plain-English readout and its next five runs."
    },
    changelog: [
      { date: "2027-01-01", change: "Initial publication." }
    ]
  },
  {
    name: "Regex Tester",
    excerpt: "Highlight regex matches live and inspect every capture group.",
    description: "Live regex tester — matches highlight directly in your test string, numbered/named capture groups surface as their own tags, a plain-English explain panel reads the pattern back, and it exports to JavaScript/Ruby/Python/Java.",
    icon: "regex",
    iconComponent: IconRegex,
    href: "/goodie/regex-tester",
    image: {
      path: "/assets/img/goodies/regex-tester/cover.webp",
      width: 1536,
      height: 1024,
      alt: "A dark-themed cover image for the Regex Tester, showing a date pattern with named year, month and day groups and three dates highlighted in the test string, above panels for the captured groups and a plain-English explanation of the pattern.",
      caption: "Testing a date pattern against sample text, with every match and named capture group highlighted."
    },
    changelog: [
      { date: "2027-01-01", change: "Initial publication." }
    ]
  }
];

// Only the /goodie/<slug> entries have a detail page of their own; the rest link to other sections.
export function getGoodieSlug(goodie: Goodie): string | null {
  const prefix = "/goodie/";
  return goodie.href.startsWith(prefix) ? goodie.href.slice(prefix.length) : null;
}

// Looks a goodie up by its route slug, so breadcrumbs and layouts share one definition of "the goodie at this URL".
export function getGoodieBySlug(slug: string): Goodie | undefined {
  return goodies.find((goodie) => getGoodieSlug(goodie) === slug);
}
