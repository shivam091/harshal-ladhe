import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

// Bing's API counts a day's crawl errors without naming the pages, so without a record there is no telling what to fix.
type CrawlFailure = {
  url: string;
  status: number;
  // Without it, a mistyped address can't be traced back to the link that needs fixing.
  referrer: string | null;
  // A time rather than an IST day, since Bing's days follow Pacific time.
  at: Date;
};

// Without the bing_ prefix it would be left out of local copies of the database.
const COLLECTION = "bing_crawl_failures";

// Without it anybody could post made-up failures; a name different from the one in worker.mjs would lose real ones.
const INTERNAL_HEADER = "x-crawl-failure";

// An endless address would bloat the free tier's small database.
const URL_MAX = 2048;

/*
  Kept out of the blog's own database, so a run of failures can't crowd it out of its storage. Cloudflare also refuses
  a connection opened during another request, so sharing one would lose records.
*/
async function saveFailure(failure: CrawlFailure): Promise<void> {
  const uri = process.env.MONGODB_BING_URI;
  const dbName = process.env.MONGODB_BING_DB;
  // The driver would otherwise fall back to a database called "test", and the record would go missing.
  if (!uri || !dbName) throw new Error("Missing environment variable: MONGODB_BING_URI or MONGODB_BING_DB");

  const client = new MongoClient(uri, { maxPoolSize: 1 });
  try {
    const failures = client.db(dbName).collection<CrawlFailure>(COLLECTION);
    await failures.insertOne(failure);
    // A missing index only slows lookups, so failing to make it must not cost the record.
    await failures.createIndex({ at: 1 }).catch(() => undefined);
  } finally {
    await client.close();
  }
}

// A 204 whatever happened would let failures go missing without a trace.
export async function POST(req: NextRequest) {
  if (!req.headers.has(INTERNAL_HEADER)) return new NextResponse(null, { status: 404 });

  try {
    const { url, status, referrer, at } = (await req.json()) as { url: string; status: number; referrer: string | null; at: string };
    await saveFailure({
      url: url.slice(0, URL_MAX),
      status,
      referrer: referrer?.slice(0, URL_MAX) ?? null,
      at: new Date(at)
    });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("[crawl-failures] Not recorded:", err);
    return new NextResponse(null, { status: 500 });
  }
}
