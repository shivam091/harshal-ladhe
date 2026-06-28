import type { IconName } from "@/icons/icons";

// Each platform supplies its own URL builder because share endpoints differ in which params they take.
interface SharePlatform {
  // Human-readable so it doubles as the tooltip and accessible label.
  type: string;
  // Typed to the icon registry so a misspelt name fails at build time.
  icon: IconName;
  // Takes pre-encoded strings so encoding happens once rather than in every builder.
  buildHref: (title: string, url: string) => string;
}

// Data-driven so adding a platform is one entry, not a new share component.
export const sharePlatforms: SharePlatform[] = [
  {
    type: "X (Twitter)",
    icon: "twitter",
    buildHref: (title, url) => `https://x.com/intent/tweet?text=${title}&url=${url}`
  },
  {
    // Bluesky's compose intent has no separate URL param, so the link rides at the end of the text.
    type: "Bluesky",
    icon: "bluesky",
    buildHref: (title, url) => `https://bsky.app/intent/compose?text=${title}%20${url}`
  },
  {
    // Facebook's sharer only accepts a URL; the title is populated by the page's OG tags.
    type: "Facebook",
    icon: "facebook",
    buildHref: (_, url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`
  },
  {
    // Threads' intent takes the link separately, so it renders as a link card rather than inline text.
    type: "Threads",
    icon: "threads",
    buildHref: (title, url) => `https://www.threads.com/intent/post?text=${title}&url=${url}`
  },
  {
    type: "Telegram",
    icon: "telegram",
    buildHref: (_, url) => `https://t.me/share/url?url=${url}`
  },
  {
    type: "LinkedIn",
    icon: "linkedin",
    buildHref: (_, url) => `https://www.linkedin.com/shareArticle?mini=true&url=${url}`
  },
  {
    type: "Reddit",
    icon: "reddit",
    buildHref: (title, url) => `https://www.reddit.com/submit?url=${url}&title=${title}`
  },
  {
    type: "Hacker News",
    icon: "hackerNews",
    buildHref: (title, url) => `https://news.ycombinator.com/submitlink?u=${url}&t=${title}`
  },
  {
    type: "WhatsApp",
    icon: "whatsapp",
    buildHref: (_, url) => `https://wa.me/?text=${url}`
  },
  {
    type: "Email",
    icon: "envelope",
    buildHref: (title, url) => `mailto:?subject=${title}&body=Check%20this%20out:%20${url}`
  }
];
