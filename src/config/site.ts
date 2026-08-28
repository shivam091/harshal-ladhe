// Single source for site identity and settings so copy, SEO, and feature toggles change in one place.
export const siteConfig = {
  // Canonical display name, kept identical everywhere the site identifies itself.
  name: "Harshal V. LADHE",
  // Shorter form for tight spaces, and offered to Google as the fallback site name.
  shortName: "Harshal LADHE",
  // One-line pitch for spots too tight for the full description.
  tagline: "A showcase of my technical blog posts, coding insights, and open source projects.",
  // Fuller bio for contexts with room to say more than the tagline.
  description: "I'm a software engineer, freelancer, and lifelong learner passionate about building clean, scalable web solutions. I contribute to open-source, embrace minimalism in code and life, and stay curious about emerging tech.",
  // Canonical origin so absolute URLs never depend on the request host or a preview deployment.
  url: "https://harshal-ladhe.in",

  // BCP-47 tag so screen readers and translators apply the right language rules.
  lang: "en",
  // Pinned so dates render identically regardless of the build server's or visitor's timezone.
  timezone: "Asia/Kolkata",

  author: {
    name: "Harshal V. LADHE",
    // Several roles rather than one title, since no single label covers the work.
    roles: ["software engineer", "freelancer", "lifelong learner"],
    email: "contact@harshal-ladhe.in",
    // Served from public/ so the link works without depending on an outside storage service.
    resume: "/assets/docs/resume.pdf",
    url: "https://harshal-ladhe.in",
    social: {
      github: "https://github.com/shivam091",
      linkedin: "https://www.linkedin.com/in/shivam091",
      bluesky: "https://bsky.app/profile/harshal-ladhe.in",
      instagram: "http://instagram.com/taurusian_soul"
    }
  },

  // Fixed start of the copyright range so only the end year needs to move.
  foundedYear: 2026,

  verification: {
    // Proves ownership to Search Console via a meta tag, avoiding DNS records or uploaded files.
    google: [
      "hTBhtR_jnBb5Cua7vHU-6J3unFg6ADgRtGv1oaJeuVg"
    ],
    // Engines the framework has no named field for, keyed by the meta tag name each one looks for.
    other: {
      // Proves ownership to Seznam Webmaster, so the site can be managed in Czech search.
      "seznam-wmt": "i7pAHXG3kkK0oYFbz1tiPStuS3Hyqc5d"
    }
  },

  analytics: {
    // Share of Mixpanel visits recorded for session replay and heatmaps; lowered if the plan's monthly replay allowance runs out.
    mixpanelReplayPercent: 100
  },

  readTime: {
    // Below the typical prose pace because code-heavy content is read more slowly.
    wordsPerMinute: 180
  },

  // Tunable here so related-entry ranking can change without touching code.
  relatedEntries: {
    // Set false to hide the related-entries section site-wide.
    enabled: true,
    // Maximum number of related entries to surface.
    limit: 3,
    // Weight applied to the shared-tags similarity score.
    tagWeight: 1.0,
    // Weight applied to the shared-categories similarity score.
    categoryWeight: 0.5,
    // Top up with recent entries (registry order) when too few share tags/categories.
    fallbackToRecent: true
  },

  // Site-wide switch so the decorative hit counter can be dropped without touching page layouts.
  hitCounter: true,

  // Shared batching for every "Show more" feed (posts, series, and future content types).
  pagination: {
    // Items shown before the "Show more" button appears.
    initialCount: 5,
    // Additional items revealed per "Show more" click.
    loadCount: 5
  },

  // Each block can be toggled off here; empty sections hide themselves regardless.
  home: {
    // Posts flagged `pinned: true` in the registry, surfaced first.
    pinnedPosts: {
      enabled: true
    },
    // Posts flagged `featured: true` in the registry.
    featuredPosts: {
      enabled: true
    },
    // Tags ranked by recency-weighted frequency across recently-updated posts, tutorials, and snippets.
    trendingTags: {
      enabled: true,
      // Maximum number of tags to surface.
      limit: 10,
      // How many recently-updated entries (of any type) feed the ranking window.
      maxEntries: 30,
      // Recency decay applied to each entry's contribution: "exponential", "log", or "linear".
      decayStrategy: "exponential" as "exponential" | "log" | "linear",
      // Scale scores to 0–100 so the top tag always reads 100.
      normalization: true
    },
    // Categories ranked by total entry count across posts, tutorials, and snippets.
    popularCategories: {
      enabled: true,
      // Maximum number of categories to surface.
      limit: 5
    },
    // Posts, tutorials, and snippets ordered by last-modified date, newest first.
    recentlyUpdatedEntries: {
      enabled: true,
      // Maximum number of entries to surface.
      limit: 10
    }
  }
};

// Derived from the object so the type can never drift from the actual config.
export type SiteConfig = typeof siteConfig;
