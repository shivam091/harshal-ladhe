import type { NextRequest } from "next/server";
import { getClientIp } from "@/lib/client-ip";
import { BOT_PATTERN } from "@/utils/bot";

// Day buckets follow the IST calendar so stats line up with the dashboard's local days, not UTC.
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

// Length-capped because any client can put anything in its user agent, and an endless "name" would bloat the page's document.
const BOT_NAME_PATTERN = new RegExp(`[a-z0-9_-]{0,20}(?:${BOT_PATTERN.source})[a-z0-9_-]{0,20}`, "i");

// Self-reported and easily faked, so fit for explaining bot traffic but never for trusting a visitor.
export function getBotName(ua: string): string {
  return ua.match(BOT_NAME_PATTERN)?.[0] ?? "webdriver";
}

// Header-derived keys land in a Mongo dot-path, where `.` and `$` would break or hijack the update.
export function safeKey(value: string, max = 64): string {
  return value.replace(/[.$]/g, "_").slice(0, max) || "unknown";
}

// ipinfo's Lite plan is free and unmetered, and its `country_code` matches the edge headers' ISO format.
const IPINFO_URL = "https://api.ipinfo.io/lite";

// A slow lookup must never hold up a beacon or form submit; "unknown" is an acceptable answer.
const IPINFO_TIMEOUT_MS = 1500;

// Same visitors hit several routes per page load, so one lookup per IP per warm instance is enough.
const IPINFO_CACHE_LIMIT = 1000;

// Only the two fields something here reads, so the cache stays small however full it gets.
type IpInfo = { country?: string; asn?: string };

const ipInfoCache = new Map<string, IpInfo>();

// ipinfo knows nothing about local or private addresses, so asking would only waste a request.
const PRIVATE_IP_PATTERN = /^(unknown$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|::1$|f[cd]|fe80:)/i;

/*
  Cloud and hosting networks that real readers almost never browse from, so a view from one is likely a script or
  scraper. Deliberately short: networks that also carry consumers (Cloudflare WARP, Apple's relay, mobile carriers)
  are left out, and a flagged view is only tallied, never dropped. Amazon (16509, 14618), Google Cloud (396982, 15169),
  Microsoft Azure (8075), DigitalOcean, OVH, Hetzner, Linode/Akamai Connected Cloud, Vultr, Oracle Cloud, Alibaba
  Cloud, Tencent Cloud, and Meta (32934), whose automated visits come in ordinary browsers with a Facebook referrer and
  so read as social traffic.
*/
const DATACENTRE_ASNS = new Set([
  "AS16509", "AS14618", "AS396982", "AS15169", "AS8075", "AS14061", "AS16276", "AS24940", "AS63949", "AS20473",
  "AS31898", "AS45102", "AS37963", "AS132203", "AS32934"
]);

// One cached lookup feeds both the country fallback and the network check, so a view never costs two requests;
// undefined lets callers fall back instead of guessing.
async function lookupIp(ip: string): Promise<IpInfo | undefined> {
  const token = process.env.IPINFO_TOKEN;
  if (!token || PRIVATE_IP_PATTERN.test(ip)) return undefined;

  const cached = ipInfoCache.get(ip);
  if (cached) return cached;

  try {
    const res = await fetch(`${IPINFO_URL}/${encodeURIComponent(ip)}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      signal: AbortSignal.timeout(IPINFO_TIMEOUT_MS),
      cache: "no-store"
    });
    if (!res.ok) return undefined;

    const { country_code: country, asn } = (await res.json()) as { country_code?: string; asn?: string };
    const info: IpInfo = { country, asn };

    if (ipInfoCache.size >= IPINFO_CACHE_LIMIT) ipInfoCache.clear();
    ipInfoCache.set(ip, info);
    return info;
  } catch {
    return undefined;
  }
}

// Only a hit on the short list counts; an unknown network is given the benefit of the doubt.
export async function isDatacentreIp(ip: string): Promise<boolean> {
  const info = await lookupIp(ip);
  return info?.asn !== undefined && DATACENTRE_ASNS.has(info.asn.toUpperCase());
}

// What getCountry answers when nothing could place the reader, so callers can tell "unknown" from a real country.
export const UNKNOWN_COUNTRY = "UNKNOWN";

// Cloudflare's own codes, which would otherwise pass for countries outside the consent regions and skip the banner.
const EDGE_NO_DATA = "XX";
const EDGE_TOR = "T1";

// Edge geo headers come first because they cost nothing; ipinfo only fills the gaps.
export async function getCountry(req: NextRequest): Promise<string> {
  const edge = req.headers.get("cf-ipcountry")?.toUpperCase();
  // Not looked up, since ipinfo would answer with the exit node's country rather than the reader's.
  if (edge === EDGE_TOR) return UNKNOWN_COUNTRY;
  if (edge && edge !== EDGE_NO_DATA) return safeKey(edge);

  const country = (await lookupIp(getClientIp(req)))?.country ?? UNKNOWN_COUNTRY;
  return safeKey(country.toUpperCase());
}

// Shifted to IST before slicing because toISOString() is UTC and would roll over at 05:30 IST instead of midnight.
export function getIstDay(date: Date): string {
  return new Date(date.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}
