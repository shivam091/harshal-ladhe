import { getPostBySlug } from "@/data/posts";
import { getTutorialBySlug } from "@/data/tutorials";
import { getSnippetBySlug } from "@/data/snippets";
import { getSeriesBySlug } from "@/data/series";
import { getPostCategorySlug } from "@/utils/post-url";
import { readConsentStatus } from "@/lib/consent";
import { mixpanelTrack } from "@/lib/mixpanel";

// Flat values only, so every property can be broken down by in Mixpanel's reports.
export type EventParams = Record<string, string | number | boolean>;

/*
  Mixpanel only exists in production (see the root layout) and may be blocked, so every event degrades to a no-op
  rather than breaking the interaction that triggered it.
*/
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  const status = readConsentStatus();
  mixpanelTrack(name, { consent_status: status, ...params }, { status });
}

export type ContentGroup = "post" | "tutorial" | "snippet" | "series" | "listing" | "page";

export type ContentParams = {
  content_group: ContentGroup;
  content_category: string;
  content_tags: string;
};

// Short enough to read as one breakdown value; cutting at a tag boundary keeps every tag that is sent whole.
const MAX_TAGS_LENGTH = 100;

const NONE = "(none)";

const LISTING_PATTERN = /^\/(posts|tutorials|snippets|series|archives|categories|category\/[^/]+|tags|tag\/[^/]+|goodies)?$/;

function joinTags(tags: string[]): string {
  let joined = "";
  for (const tag of tags) {
    const next = joined ? `${joined},${tag}` : tag;
    if (next.length > MAX_TAGS_LENGTH) break;
    joined = next;
  }
  return joined || NONE;
}

// Path-derived rather than passed from each page, so client-side navigations can be tagged without the page's help.
export function getContentParams(pathname: string): ContentParams {
  const path = pathname.replace(/\/$/, "") || "/";
  const [, segment, first, second] = path.split("/");

  if (segment === "post" && second) {
    const post = getPostBySlug(second);
    if (post) {
      return { content_group: "post", content_category: getPostCategorySlug(post.category), content_tags: joinTags(post.tags) };
    }
  }

  if (segment === "tutorial" && first) {
    const tutorial = getTutorialBySlug(first);
    if (tutorial) return { content_group: "tutorial", content_category: NONE, content_tags: joinTags(tutorial.tags) };
  }

  if (segment === "snippet" && first) {
    const snippet = getSnippetBySlug(first);
    if (snippet) return { content_group: "snippet", content_category: NONE, content_tags: joinTags(snippet.tags) };
  }

  if (segment === "series" && first && getSeriesBySlug(first)) {
    return { content_group: "series", content_category: NONE, content_tags: NONE };
  }

  return { content_group: LISTING_PATTERN.test(path) ? "listing" : "page", content_category: NONE, content_tags: NONE };
}

// Wider than ContentGroup, so home, contact and the goodies index can be told apart from other pages in reports.
export type PageType = "home" | "post" | "tutorial" | "snippet" | "series" | "contact" | "portfolio_index" | "listing" | "other";

// A post, tutorial or snippet: the pages with prose to read, so the only ones with reading events.
export type ReadableEntry = { id: string; title: string; type: "post" | "tutorial" | "snippet" };

// Resolved once per page so every event from it names the page the same way.
export type PageInfo = {
  page_type: PageType;
  // The entry's slug, or the path for any other page, so one property names where something happened.
  page_id: string;
  entry?: ReadableEntry;
};

// A title longer than this crowds a dashboard row without telling the entries apart any better.
const MAX_TITLE_LENGTH = 80;

// Looked up by route, so a path that only looks like an entry (a removed post) isn't reported as one.
function findEntry(segment: string | undefined, first: string | undefined, second: string | undefined): ReadableEntry | undefined {
  const [slug, type, found] =
    segment === "post" && second ? [second, "post" as const, getPostBySlug(second)] :
    segment === "tutorial" && first ? [first, "tutorial" as const, getTutorialBySlug(first)] :
    segment === "snippet" && first ? [first, "snippet" as const, getSnippetBySlug(first)] :
    [];
  if (!slug || !type || !found) return undefined;
  return { id: slug, title: found.title.slice(0, MAX_TITLE_LENGTH), type };
}

// Normalised the same way as getContentParams, so both agree on which page a path is.
export function getPageInfo(pathname: string): PageInfo {
  const path = pathname.replace(/\/$/, "") || "/";
  const [, segment, first, second] = path.split("/");

  const entry = findEntry(segment, first, second);
  if (entry) return { page_type: entry.type, page_id: entry.id, entry };

  if (path === "/") return { page_type: "home", page_id: "home" };
  if (path === "/contact") return { page_type: "contact", page_id: "contact" };
  if (path === "/goodies") return { page_type: "portfolio_index", page_id: "goodies" };
  if (segment === "series" && first && getSeriesBySlug(first)) return { page_type: "series", page_id: first };
  return { page_type: LISTING_PATTERN.test(path) ? "listing" : "other", page_id: path };
}
