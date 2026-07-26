/*
  Wraps the worker OpenNext generates, so a request for another host is redirected before Next runs.
  Plain JS, since `next build` type-checks every .ts file and the generated worker doesn't exist yet then.
*/
import openNextWorker from "./.open-next/worker.js";

// Wrangler only finds Durable Objects exported from the entry it runs.
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

const SITE_HOST = "harshal-ladhe.in";

const worker = {
  fetch(request, env, ctx) {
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

    return openNextWorker.fetch(request, env, ctx);
  }
};

export default worker;
