import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { CONSENT_EVENTS, CONSENT_STATUSES } from "@/lib/consent";
import type { ConsentEvent } from "@/lib/consent";
import { getCountry, getIstDay } from "@/lib/visit-keys";
import { isBotVisit } from "@/utils/bot";
import { isWorkersDevHost } from "@/utils/host";

// One document per IST day, so a whole day's banner activity is a single small upsert.
type ConsentDay = {
  // Doubles as the document `_id`, so each day's upsert finds its document by primary key with no extra index.
  day: string;
  // Event counts per country, not people; nothing here identifies a reader.
  countries: Record<string, Partial<Record<ConsentEvent | "changed", number>>>;
  createdAt: Date;
  updatedAt: Date;
};

// Kept apart from page_views because a banner impression belongs to no page.
const COLLECTION = "consent_choices";

// Nothing here may identify the reader, since it is sent before, or without, their consent.
type ConsentBeacon = {
  event?: unknown;
  previous?: unknown;
  webdriver?: unknown;
};

/*
  Counts only: no IP, cookie or hash is stored, since a reader who declined analytics shouldn't be recognisable
  here either. The response is always 204 so the beacon never surfaces an error to the visitor.
*/
export async function POST(req: NextRequest) {
  // Answers on the workers.dev address would be set against the live site's views, which leave that address out.
  if (isWorkersDevHost(req.headers.get("host"))) return new NextResponse(null, { status: 204 });

  try {
    const beacon = (await req.json()) as ConsentBeacon;
    // Judged as the views route does, since the answers are set against its views.
    if (isBotVisit(req.headers.get("user-agent") ?? "", beacon.webdriver === true)) return new NextResponse(null, { status: 204 });

    const event = CONSENT_EVENTS.find((name) => name === beacon.event);
    if (!event) return new NextResponse(null, { status: 204 });

    const previous = CONSENT_STATUSES.find((status) => status === beacon.previous) ?? "pending";
    const country = await getCountry(req);
    const now = new Date();
    const day = getIstDay(now);

    const inc: Record<string, number> = { [`countries.${country}.${event}`]: 1 };
    // Flipping an earlier answer is worth seeing apart from a first answer, as it points to a banner people regret.
    if (event !== "shown" && (previous === "granted" || previous === "denied") && previous !== event) inc[`countries.${country}.changed`] = 1;

    const db = await getDb();
    await db.collection<ConsentDay>(COLLECTION).updateOne(
      { _id: day } as never,
      { $inc: inc, $set: { day, updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true }
    );
  } catch {
    // Swallow everything — counting the banner must never affect the visitor's experience.
  }

  return new NextResponse(null, { status: 204 });
}
