import type { ChangelogEntry } from "@/components/Changelog/Changelog.types";
import type { Post } from "@/data/posts";
import { getPostBySlug } from "@/data/posts";

/*
  Width/height are required so the visible cover reserves its box before the image loads,
  instead of pushing the series content down once it arrives.
*/
export interface SeriesImage {
  path: string;
  width: number;
  height: number;
  type?: string;
  alt: string;
  caption: string;
}

/*
  Single source of truth for a series, so list cards, navigation, and per-post badges can't
  drift apart; `parts` alone decides membership and order.
*/
export interface Series {
  // URL slug / id; also the content file name at src/content/series/<slug>.mdx.
  slug: string;
  title: string;
  // Sort key for series-to-series navigation (ascending); the /series list sorts by publish date instead.
  order: number;
  // Short lead shown in the series header and list cards.
  excerpt?: string;
  // Longer SEO description shown in list cards and OG metadata.
  description: string;
  // Social share / OG cover image.
  image?: SeriesImage;
  // Ordered list of post slugs that make up the series (Part 1, Part 2, …).
  parts: string[];
  /*
    Per-series closing message; overrides the built-in PageSignOff default.
    Set to `false` to suppress the closing text — renders a bare divider instead.
  */
  signoff?: string | false;
  changelog?: ChangelogEntry[];
}

// Trimmed to what a nav link shows so neighbours don't carry whole entries around.
export interface SeriesNavLink {
  slug: string;
  title: string;
}

// Previous / next neighbouring series, ordered by `order` then title.
export interface SeriesNavigation {
  previous: SeriesNavLink | null;
  next: SeriesNavLink | null;
}

// A neighbouring post within a series, carrying its 1-based part number.
export interface SeriesPostLink {
  slug: string;
  title: string;
  category: string[];
  // 1-based position of this post within the series (e.g. Part 2).
  index: number;
}

// Null when a post belongs to no series, so callers can skip series UI with one check.
export interface PostSeriesInfo {
  // The owning series' slug, title, and canonical URL.
  slug: string;
  title: string;
  url: string;
  // This post's 1-based part number and the total number of parts.
  index: number;
  total: number;
  // Previous / next parts in the series (null at the ends).
  previousPost: SeriesPostLink | null;
  nextPost: SeriesPostLink | null;
}

/*
  Each entry needs a matching MDX intro file. `parts` is the single source of truth for
  membership — a post belongs to a series iff it appears here. Dates are deliberately absent;
  they come from git history at build time.
*/
export const series: Series[] = [
  {
    slug: "css-grid-fundamentals",
    title: "CSS Grid Fundamentals",
    order: 1,
    excerpt: "Build smarter, responsive layouts—grid made easy",
    description: 'Unlock the power of CSS Grid in this hands-on 3-part series! Go from container fundamentals and DevTools debugging, through named lines, alignment, spanning, and subgrid, to fully responsive layouts with "fr" units, "minmax()", "auto-fill", "auto-fit", and modern media & container queries — no frameworks needed.',
    image: {
      path: "/assets/img/series/css-grid-fundamentals/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS Grid Fundamentals infographic showing 2D grid layouts, CSS code, responsive design, and the three-part series covering grid basics, layout control, and responsive techniques.",
      caption: "Three parts taking CSS Grid from first layouts to responsive techniques."
    },
    parts: [
      "getting-started-with-css-grid",
      "mastering-css-grid",
      "responsive-css-grid-layouts"
    ],
    signoff: "Three parts, one continuous thread — from your very first grid container to layouts that flex without breaking. Thanks for working through all of it with me. Go build something with your new grid. 🧱",
    changelog: [
      { date: "2026-07-12", change: "Initial publication" }
    ]
  },
  {
    slug: "git-from-basics-to-advanced",
    title: "Git: From Basics to Advanced",
    order: 2,
    excerpt: "Everyday Git commands, advanced workflows, and searching history.",
    description: "A 3-part Git series — the everyday staging/commit/branch/merge loop, then rebasing, internals and reflog recovery, then searching history with log -S, grep and blame.",
    image: {
      path: "/assets/img/series/git-from-basics-to-advanced/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover image for the “Git: From Basics to Advanced” series, featuring a glowing Git branch graph with main, feature, and release branches, plus two sections covering Git basics, advanced workflows, internals, rebasing, recovery, and real-world Git usage.",
      caption: "Two parts taking Git from first commits to rebasing, internals and workflows."
    },
    parts: [
      "git-basics-for-beginners",
      "advanced-git-techniques-and-workflows",
      "searching-git-history",
    ],
    signoff: "From your first commit to rebasing with confidence and answering any question about your history — that's the whole arc this series was built to cover. Thanks for sticking with it through all three parts. Go put it to use. 🌱",
    changelog: [
      { date: "2026-11-23", change: "Added Part 3: 'Searching Git History: `git log -S`, `-L`, `git grep` and `git blame`'" },
      { date: "2026-08-15", change: "Initial publication" }
    ]
  },
  {
    slug: "css-starting-style",
    title: "CSS @starting-style: From First Render to Production",
    order: 3,
    excerpt: "Animate entrances, dialogs, and popovers with plain CSS.",
    description: "A 4-part CSS @starting-style guide: entry animation patterns, animating display: none for dialogs and popovers, plus performance and accessibility.",
    image: {
      path: "/assets/img/series/css-starting-style/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover graphic for the CSS @starting-style series, showing a card fading in across film frames above four numbered part cards.",
      caption: "Four parts taking @starting-style from a first render to production."
    },
    parts: [
      "css-starting-style-guide",
      "css-starting-style-entry-animations",
      "css-starting-style-dialogs-and-discrete-animations",
      "css-starting-style-performance-and-accessibility"
    ],
    signoff: "Four posts, eight custom diagrams, three interactive demos, and a lot of real-browser testing went into this one missing piece. It runs from the single-frame collapse that started it all, through a full pattern library, to display: none itself joining the transition, and everything it takes to ship it with confidence. Thanks for working through the whole series with me. Go give your next entrance a real \"before.\" ✨",
    changelog: [
      { date: "2026-11-06", change: "Initial publication" }
    ]
  },
  {
    slug: "svg-essentials",
    title: "SVG Essentials: From Shapes to Animation",
    order: 4,
    excerpt: "Draw, path and animate scalable graphics by hand.",
    description: "A 4-part SVG series: the viewBox, coordinates and basic shapes, polygon and polyline fill rules, then path commands, curves and arcs, then animating SVG with CSS.",
    image: {
      path: "/assets/img/series/svg-essentials/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for the SVG Essentials series, 'From Shapes to Animation': an SVG canvas of labelled examples, from basic shapes, a polygon and a Bézier path with its handles to a gradient, text on a curve, a clipped pattern, reused symbols and a glowing shape on a motion path.",
      caption: "A hands-on series taking SVG from basic shapes and paths to animation."
    },
    // Element posts (text, gradients, clipping, masking, symbols, filters) go before the animation part, so it stays the closing chapter.
    parts: [
      "svg-essentials-mastering-basic-shapes",
      "polygon-vs-polyline",
      "svg-essentials-mastering-the-path-element",
      "svg-transitions-and-keyframes"
    ],
    signoff: "From a single circle on the coordinate grid, through open and closed point lists and every letter of the path alphabet, to shapes that draw, morph and follow curves on their own, that's the whole arc of this series. Thanks for working through it with me. Go draw something that stays sharp at any size. ✏️",
    changelog: [
      { date: "2026-12-20", change: "Initial publication" }
    ]
  },
];

// Curated `order` rather than dates so navigation follows the intended reading sequence; title breaks ties.
export function getSortedSeries(): Series[] {
  return [...series].sort((a, b) => {
    const orderA = a.order ?? 99999;
    const orderB = b.order ?? 99999;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.toLowerCase().localeCompare(b.title.toLowerCase());
  });
}

// Look up a single series by its slug.
export function getSeriesBySlug(slug: string): Series | undefined {
  return series.find((item) => item.slug === slug);
}

/*
  Client-safe because it returns registry posts without git dates; dangling part slugs are
  dropped so a typo can't break the page.
*/
export function getSeriesPosts(slug: string): Post[] {
  const found = getSeriesBySlug(slug);
  if (!found) return [];
  return found.parts
    .map((partSlug) => getPostBySlug(partSlug))
    .filter((post): post is Post => Boolean(post));
}

// Follows curated order so series-to-series navigation reads as a deliberate sequence.
export function getSeriesNavigation(slug: string): SeriesNavigation {
  const sorted = getSortedSeries();
  const index = sorted.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: null, next: null };

  const previous = index > 0 ? sorted[index - 1] : null;
  const next = index < sorted.length - 1 ? sorted[index + 1] : null;

  return {
    previous: previous ? { slug: previous.slug, title: previous.title } : null,
    next: next ? { slug: next.slug, title: next.title } : null
  };
}

// Null for a dangling `parts` entry so a missing post drops out instead of breaking navigation.
function toPartLink(partSlug: string, zeroBasedIndex: number): SeriesPostLink | null {
  const post = getPostBySlug(partSlug);
  if (!post) return null;
  return { slug: post.slug, title: post.title, category: post.category, index: zeroBasedIndex + 1 };
}

// Derived entirely from the static registries so post pages can show series context without git.
export function getSeriesForPost(postSlug: string): PostSeriesInfo | null {
  const owning = series.find((item) => item.parts.includes(postSlug));
  if (!owning) return null;

  const index = owning.parts.indexOf(postSlug);
  const total = owning.parts.length;

  return {
    slug: owning.slug,
    title: owning.title,
    url: `/series/${owning.slug}`,
    index: index + 1,
    total,
    previousPost: index > 0 ? toPartLink(owning.parts[index - 1], index - 1) : null,
    nextPost: index < total - 1 ? toPartLink(owning.parts[index + 1], index + 1) : null
  };
}
