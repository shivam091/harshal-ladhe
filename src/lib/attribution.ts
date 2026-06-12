// Where a visit came from, bucketed so a report compares a handful of channels rather than hundreds of referrer hosts.
export type TrafficSource = "search" | "social" | "ai" | "email" | "referral" | "direct" | "internal";

// What a session keeps from its first page, so later events can credit the channel that brought the reader.
export type AnalyticsSession = {
  id: string;
  lastSeen: number;
  landingPage: string;
  source: TrafficSource;
  medium: string;
  campaign: string;
  // The last page read before the current one, so a contact can be credited to the entry that prompted it.
  lastPageId: string;
  // Kept with the id, since only an entry's id is a slug worth crediting.
  lastPageType: string;
};

// Mixpanel's idle cut-off, so session counts here line up with theirs.
const SESSION_IDLE_MS = 30 * 60 * 1000;

// localStorage rather than sessionStorage, so an entry opened in a new tab stays part of the same session.
const SESSION_KEY = "analytics-session";

/*
  Ordered, since a search engine's mail host (mail.google.com) is email and its assistant (gemini.google.com) is AI;
  Google and Yahoo only on their search hosts, since a reader from Docs, News or Translate didn't search. Mirrors the
  dashboard's referrer groups, so a visit lands in the same channel in both.
*/
const SOURCE_HOSTS: [TrafficSource, RegExp][] = [
  ["email", /(^|\.)(mail\.(google|yahoo|yandex|naver|proton)|outlook\.(live|office|office365)|email\.seznam)\./],
  ["ai", /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|chat\.deepseek\.com|grok\.com|meta\.ai|you\.com|phind\.com|asistent\.seznam\.cz)$/],
  ["search", /^(www\.)?(google|yahoo)\.|(^|\.)search\.(yahoo|brave)\.|(^|\.)(bing|duckduckgo|yandex|baidu|ecosia|kagi|startpage|qwant|naver|seznam|mojeek)\.|googlequicksearchbox$/],
  ["social", /(^|\.)(t\.co|x\.com|twitter\.com|linkedin\.com|lnkd\.in|com\.linkedin\.android|facebook\.com|fb\.me|instagram\.com|threads\.(net|com)|bsky\.app|reddit\.com|youtube\.com|pinterest\.com|tiktok\.com|quora\.com|tumblr\.com|substack\.com|medium\.com|news\.ycombinator\.com|lobste\.rs|dev\.to|daily\.dev|hashnode\.com|github\.com|stackoverflow\.com|stackexchange\.com|discord\.com|discordapp\.com|t\.me|wa\.me|whatsapp\.com|slack\.com|fosstodon\.org|hachyderm\.io|infosec\.exchange|mstdn\.social|techhub\.social)$|(^|\.)mastodon\./]
];

// utm_medium values campaigns commonly use, mapped to the same buckets as referrers.
const MEDIUM_SOURCES: [TrafficSource, RegExp][] = [
  ["email", /^(e-?mail|newsletter)$/i],
  ["social", /^(social|social-media|sm)$/i],
  ["search", /^(organic|cpc|ppc|paid-?search)$/i]
];

// Storage can be blocked or full; a missing session only costs attribution, never the page.
function readRaw(): AnalyticsSession | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null") as AnalyticsSession | null;
    return parsed && typeof parsed.id === "string" ? parsed : null;
  } catch {
    return null;
  }
}

// Swallows failures for the same reason readRaw does.
function writeRaw(session: AnalyticsSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Attribution is best-effort.
  }
}

// Empty rather than null, so a breakdown shows one "(empty)" row instead of mixing null and missing.
export function readUtm(search: string = window.location.search): { utm_source: string; utm_medium: string; utm_campaign: string } {
  const params = new URLSearchParams(search);
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? ""
  };
}

/*
  A tagged campaign link says what it is more reliably than the referrer, which apps and privacy settings often strip.
  Only meaningful on the first page of a document: after a client-side navigation document.referrer still names the
  site the reader arrived from, so callers pass internal navigations as "internal" without asking.
*/
export function classifySource(referrer: string = document.referrer, search: string = window.location.search): TrafficSource {
  const { utm_source, utm_medium } = readUtm(search);
  for (const [source, pattern] of MEDIUM_SOURCES) if (pattern.test(utm_medium)) return source;

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.toLowerCase() : "";
  } catch {
    host = "";
  }
  if (host === window.location.hostname) return "internal";
  // A utm_source with no recognised medium still beats an empty referrer, so it's matched as if it were a host.
  const candidate = host || utm_source.toLowerCase();
  if (!candidate) return "direct";
  for (const [source, pattern] of SOURCE_HOSTS) if (pattern.test(candidate)) return source;
  return "referral";
}

// Without the query string or fragment, so one landing page isn't split by every campaign tag or heading link.
export function normalisePage(href: string = window.location.href): string {
  const url = new URL(href);
  return `${url.origin}${url.pathname}`;
}

// Read-only, for callers (the contact form) that report on the session but shouldn't extend or start one.
export function readSession(): AnalyticsSession | null {
  const session = readRaw();
  return session && Date.now() - session.lastSeen < SESSION_IDLE_MS ? session : null;
}

// Long reads keep the session open; never starts one, so it needs no consent check of its own.
export function extendSession(): void {
  const session = readSession();
  if (session) writeRaw({ ...session, lastSeen: Date.now() });
}

/*
  Starts a session on the first page after 30 idle minutes, or extends the current one. Called only once the reader
  may be tracked, since the stored id would otherwise outlive a refusal. The page is recorded as the last one for the
  next page to read, so the returned session still names the one before it.
*/
export function touchSession(
  source: TrafficSource,
  page?: { id: string; type: string }
): { session: AnalyticsSession; isNew: boolean } {
  const existing = readSession();
  const now = Date.now();
  const session: AnalyticsSession = existing ?? {
    id: crypto.randomUUID(),
    lastSeen: now,
    landingPage: normalisePage(),
    source,
    medium: readUtm().utm_medium,
    campaign: readUtm().utm_campaign,
    lastPageId: "",
    lastPageType: ""
  };
  writeRaw({ ...session, lastSeen: now, ...(page && { lastPageId: page.id, lastPageType: page.type }) });
  return { session, isNew: !existing };
}
