/*
  Wraps the worker OpenNext generates, so a request for another host is redirected before Next runs.
  Next can't see an error thrown outside it, so only here can none of Bingbot's failures be missed.
  Plain JS, since `next build` type-checks every .ts file and the generated worker doesn't exist yet then.
*/
import openNextWorker from "./.open-next/worker.js";

// Wrangler only finds Durable Objects exported from the entry it runs.
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

const SITE_HOST = "harshal-ladhe.in";

// A name different from the one in src/app/api/crawl-failures/route.ts would get every record refused.
const INTERNAL_HEADER = "x-crawl-failure";

// Any client can call itself Bingbot, but only Microsoft's own network can send from this one.
const MICROSOFT_ASN = 8075;

function isBingbot(request) {
  return /bingbot/i.test(request.headers.get("user-agent") ?? "") && request.cf?.asn === MICROSOFT_ASN;
}

/*
  A second MongoDB driver here would add to the Worker's limited size, and a failed record must not turn into a
  failed page.
*/
async function recordCrawlFailure(request, status, at, env, ctx) {
  try {
    const response = await openNextWorker.fetch(
      new Request(`https://${SITE_HOST}/api/crawl-failures`, {
        method: "POST",
        headers: { "content-type": "application/json", [INTERNAL_HEADER]: "1" },
        body: JSON.stringify({ url: request.url, status, referrer: request.headers.get("referer"), at })
      }),
      env,
      ctx
    );
    if (!response.ok) console.error(`[crawl-failures] Not recorded: ${status} ${request.url}`);
  } catch (err) {
    console.error("[crawl-failures] Not recorded:", err);
  }
}

const worker = {
  async fetch(request, env, ctx) {
    // Otherwise anyone could fill the database with made-up failures.
    if (request.headers.has(INTERNAL_HEADER)) return new Response(null, { status: 404 });

    const url = new URL(request.url);

    /*
      Otherwise www and plain http serve every page a second and third time, which Bing and Google
      count as duplicates; Bing asks for a 301 over relying on the canonical tag.
    */
    if (url.hostname === `www.${SITE_HOST}` || (url.hostname === SITE_HOST && url.protocol === "http:")) {
      url.protocol = "https:";
      url.hostname = SITE_HOST;
      return Response.redirect(url.toString(), 301);
    }

    // The workers.dev address isn't the site Bing's figures are about.
    if (url.hostname !== SITE_HOST || !isBingbot(request)) return openNextWorker.fetch(request, env, ctx);

    const at = new Date().toISOString();
    try {
      const response = await openNextWorker.fetch(request, env, ctx);
      // Bing crawls less often when it's kept waiting.
      if (response.status >= 400) ctx.waitUntil(recordCrawlFailure(request, response.status, at, env, ctx));
      return response;
    } catch (err) {
      // An uncaught error leaves no response to read a status from, though Bingbot is given a 500.
      ctx.waitUntil(recordCrawlFailure(request, 500, at, env, ctx));
      throw err;
    }
  }
};

export default worker;
