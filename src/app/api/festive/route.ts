import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { FESTIVE_OCCASIONS } from "@/constants/festive-occasions";
import { PAGE_TYPES } from "@/constants/page-types";
import type { FestiveBannerBeacon } from "@/lib/festive-banner";
import { FESTIVE_BANNER_EVENTS, FESTIVE_BANNER_THEMES, FESTIVE_CLOSE_SPEEDS } from "@/lib/festive-banner";
import { getCountry, getIstDay } from "@/lib/visit-keys";
import { getDevice } from "@/utils/device";
import { isBotVisit } from "@/utils/bot";
import { isWorkersDevHost } from "@/utils/host";

type Counts = Partial<Record<string, number>>;

// Split three ways side by side rather than crossed, so a day's document grows by the sum of the splits, not their product.
type OccasionDay = {
  // How closes went sits beside the funnel rather than in a split of its own, so it can be read for each country.
  countries: Record<string, Counts>;
  // Shown and closed only, which is all a close rate needs.
  devices: Record<string, Counts>;
  themes: Record<string, Counts>;
  // Closes only: impressions are counted once a session, on whichever page came first, so they have no page to set closes against.
  pages: Record<string, Counts>;
};

// One document per IST day, like consent_choices, so a day's banner activity is a single small upsert.
type FestiveDay = {
  // Doubles as the document `_id`, so each day's upsert finds its document by primary key with no extra index.
  day: string;
  // Keyed by occasion id, as two festivals can share a day and each is closed on its own.
  occasions: Record<string, OccasionDay>;
  createdAt: Date;
  updatedAt: Date;
};

// Its own collection, as the banner belongs to no page and its counts have nothing to do with consent.
const COLLECTION = "festive_banner_days";

// Only ids the site knows, as each becomes a key in the document and a row in the admin.
const OCCASION_IDS = new Set(FESTIVE_OCCASIONS.map((occasion) => occasion.id));

// Anything off the list is filed under "unknown", so a stray value is still counted but can't add a key of its own.
function pick<T extends string>(allowed: readonly T[], value: unknown): T | "unknown" {
  return allowed.find((item) => item === value) ?? "unknown";
}

/*
  Counts only: no IP, cookie or hash is stored. The banner greets every reader, including those who declined
  analytics or haven't been asked yet, so nothing here may tell one reader from another. Always 204, so the beacon
  never surfaces an error to the visitor.
*/
export async function POST(req: NextRequest) {
  // Closes on the workers.dev address would be set against the live site's views, which leave that address out.
  if (isWorkersDevHost(req.headers.get("host"))) return new NextResponse(null, { status: 204 });

  try {
    const beacon = (await req.json()) as Partial<Record<keyof FestiveBannerBeacon, unknown>>;
    const ua = req.headers.get("user-agent") ?? "";
    // Judged as the views route does, since the banner's counts are set against its views.
    if (isBotVisit(ua, beacon.webdriver === true)) return new NextResponse(null, { status: 204 });

    const event = FESTIVE_BANNER_EVENTS.find((name) => name === beacon.event);
    const occasion = typeof beacon.occasion === "string" && OCCASION_IDS.has(beacon.occasion) ? beacon.occasion : null;
    if (!event || !occasion) return new NextResponse(null, { status: 204 });

    const country = await getCountry(req);
    const now = new Date();
    const day = getIstDay(now);
    const base = `occasions.${occasion}`;

    const inc: Record<string, number> = { [`${base}.countries.${country}.${event}`]: 1 };

    if (event === "shown" && beacon.revealed === true) inc[`${base}.countries.${country}.revealed`] = 1;

    if (event === "shown" || event === "closed") {
      inc[`${base}.devices.${getDevice(ua)}.${event}`] = 1;
      inc[`${base}.themes.${pick(FESTIVE_BANNER_THEMES, beacon.theme)}.${event}`] = 1;
    }

    if (event === "closed") {
      inc[`${base}.countries.${country}.closed_${pick(FESTIVE_CLOSE_SPEEDS, beacon.speed)}`] = 1;
      inc[`${base}.pages.${pick(PAGE_TYPES, beacon.pageType)}.closed`] = 1;
      if (beacon.firstPage === true) inc[`${base}.countries.${country}.closed_first_page`] = 1;
      // Only an explicit false: an older page that never sent the flag shouldn't read as a storage failure.
      if (beacon.saved === false) inc[`${base}.countries.${country}.closed_unsaved`] = 1;
    }

    const db = await getDb();
    await db.collection<FestiveDay>(COLLECTION).updateOne(
      { _id: day } as never,
      { $inc: inc, $set: { day, updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true }
    );
  } catch {
    // Swallow everything — counting the banner must never affect the visitor's experience.
  }

  return new NextResponse(null, { status: 204 });
}
