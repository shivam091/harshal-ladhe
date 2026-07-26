import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/*
  Pages must be served from their build-time prerender, never re-rendered in the Worker: rendering
  reads git history, spawns node for word counts and reads the filesystem, none of which exist on
  Workers. Without an incremental cache every request re-renders and fails (React error #441).
  Static assets suit a site with no ISR; interception skips booting Next for cache hits.
*/
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true
});
