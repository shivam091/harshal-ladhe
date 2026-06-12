import { createHmac } from "crypto";
import type { NextRequest } from "next/server";
import { isWorkersDevHost } from "@/utils/host";

// A host written as a URL ("https://api-in.mixpanel.com/") is taken as its host, since both forms get pasted in.
function mixpanelHost(fallback: string): string {
  return (process.env.MIXPANEL_API_HOST || fallback).trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

// Profile updates skip the /beam proxy, since filter lists only block the browser, but still honour data residency.
const API_HOST = `https://${mixpanelHost("api.mixpanel.com")}`;

// Whose profile an update belongs to, read before the response so it can be sent from after().
export type MixpanelVisitor = {
  distinctId: string;
  ip?: string;
};

// Read per call, so an empty value turns profile updates off just as it keeps the SDK unloaded.
function token(): string | undefined {
  return process.env.MIXPANEL_TOKEN || undefined;
}

// Production only, as with the browser SDK, so preview and local submissions don't pollute real numbers.
function live(): boolean {
  return Boolean(token()) && process.env.APP_ENV === "production";
}

/*
  The reader's id from the SDK's cookie. Null when there's no cookie: that reader hasn't let Mixpanel track them (or
  blocked it), and no profile may be made for them. Null on workers.dev too, where a cookie can be left from before
  that address stopped reporting.
*/
export function mixpanelVisitor(
  req: { cookies: Pick<NextRequest["cookies"], "get">; headers: Pick<Headers, "get"> },
  ip?: string
): MixpanelVisitor | null {
  const value = token();
  if (!value || isWorkersDevHost(req.headers.get("host"))) return null;

  const cookie = req.cookies.get(`mp_${value}_mixpanel`)?.value;
  if (!cookie) return null;
  try {
    const data = JSON.parse(decodeURIComponent(cookie)) as { distinct_id?: unknown };
    if (typeof data.distinct_id !== "string" || !data.distinct_id) return null;
    return { distinctId: data.distinct_id, ip: ip && ip !== "unknown" ? ip : undefined };
  } catch {
    return null;
  }
}

/*
  A subscriber's id in Mixpanel: keyed with the visitor secret, so it can't be reversed or rebuilt from a list of
  emails, yet stays the same each time they subscribe. Null without the secret, and then nobody is identified.
*/
export function mixpanelReaderId(email: string): string | null {
  const secret = process.env.VISITOR_HASH_SECRET;
  if (!secret) return null;
  return `reader_${createHmac("sha256", secret).update(`mixpanel-reader:${email.trim().toLowerCase()}`).digest("hex").slice(0, 32)}`;
}

/*
  A profile, not an event, so one subscriber can be followed across visits and devices. Only for a reader the SDK
  already tracks (visitor is non-null), so no profile is made for anyone who declined. Logs rather than throws, so a
  Mixpanel outage never fails the form that triggered it.
*/
export async function setMixpanelProfile(visitor: MixpanelVisitor | null, userId: string | null, set: Record<string, string | boolean>): Promise<void> {
  if (!visitor || !userId || !live()) return;

  try {
    const res = await fetch(`${API_HOST}/engage?strict=1`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify([{ $token: token(), $distinct_id: userId, $ip: visitor.ip ?? "0", $set: set }])
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    console.error(`[mixpanel] [profile] Failed: ${err instanceof Error ? err.message : String(err)}`);
  }
}
