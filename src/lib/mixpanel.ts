import type { BeforeSendHookPayload, Config, Dict, Mixpanel } from "mixpanel-browser";
import { siteConfig } from "@/config/site";
import type { ConsentStatus } from "@/lib/consent";
import { readConsentStatus } from "@/lib/consent";
import { isBotVisit } from "@/utils/bot";
import { isWorkersDevHost } from "@/utils/host";

// A neutral name, since filter lists target paths that say "mixpanel", "track" or "analytics".
export const MIXPANEL_PROXY_PATH = "/beam";

// Without the trailing slash Mixpanel's defaults carry, so Next doesn't answer every hit with a redirect first.
const API_ROUTES = { track: "track", engage: "engage", groups: "groups", record: "record", flags: "flags" };

// Null unless a real reader is on the live site, since previews, local runs and bots would skew the reports.
let token: string | null = null;

// Module-level so every caller shares one SDK load, and nothing is loaded until a reader may be tracked.
let loading: Promise<Mixpanel | null> | undefined;

// Held until the SDK loads, so properties registered before then still reach the first event.
let pendingSuper: Dict = {};

/*
  Only the server knows whether this is production, so the token arrives at runtime rather than from a build-time env.
  The host and the browser are checked here because pages are prerendered once and served on every address, to everyone.
*/
export function configureMixpanel(value: string | null): void {
  const excluded = typeof window !== "undefined"
    && (isWorkersDevHost(window.location.hostname) || isBotVisit(navigator.userAgent, navigator.webdriver === true));
  token = excluded ? null : value;
}

// An answer of yes, or a region where nobody has to be asked; exported so session storage waits for the same answer.
export function mayTrack(status: ConsentStatus): boolean {
  return status === "granted" || status === "default";
}

/*
  The heatmap's own page views would count a second time alongside usePageViews', and on every heading jump too,
  since it compares the whole URL with its #fragment. Ours never carry $mp_autocapture, so only the SDK's are dropped.
*/
function dropAutoPageView(payload: BeforeSendHookPayload): BeforeSendHookPayload | null {
  return payload.event === "$mp_web_page_view" && payload.properties.$mp_autocapture ? null : payload;
}

// Built at load time because the proxy host is this page's own origin, which differs between previews and production.
function config(): Partial<Config> {
  return {
    api_host: `${window.location.origin}${MIXPANEL_PROXY_PATH}`,
    api_routes: API_ROUTES,
    // Off because usePageViews sends them once the new title is in, with the content params.
    track_pageview: false,
    /*
      Only rage and dead clicks. Plain clicks, inputs and submits are left off, since the site's own events name the
      clicks worth counting and the form events count submits; replay heatmaps still record every click.
    */
    autocapture: {
      pageview: false,
      click: false,
      input: false,
      submit: false,
      rage_click: true,
      dead_click: true,
      // Covered by page_leave, which carries the furthest point reached along with the content params.
      scroll: false,
      capture_text_content: false
    },
    record_sessions_percent: siteConfig.analytics.mixpanelReplayPercent,
    /*
      Turns page views and page leaves back on whatever autocapture says. Scroll maps are built from the page leave,
      so it stays (hide it from reports in Lexicon); page views aren't needed for heatmaps, so the hook drops them.
    */
    record_heatmap_data: true,
    hooks: { before_send_events: dropAutoPageView },
    // The prose is public anyway, and masked text makes a replay of a reading session useless; form fields stay masked.
    record_mask_all_text: false,
    record_mask_all_inputs: true,
    persistence: "cookie",
    secure_cookie: true
  };
}

// The SDK would load and then send nothing for these readers, so they're spared the download.
function doNotTrack(): boolean {
  return navigator.doNotTrack === "1" || (window as { doNotTrack?: string }).doNotTrack === "1";
}

// Lazy, so readers who are never tracked never download the SDK.
function load(): Promise<Mixpanel | null> {
  const value = token;
  if (!value || doNotTrack()) return Promise.resolve(null);

  loading ??= import("mixpanel-browser")
    .then(({ default: mixpanel }) => {
      mixpanel.init(value, config());
      // An earlier decline left an opt-out behind; reaching here means the reader has since said yes.
      if (mixpanel.has_opted_out_tracking()) mixpanel.opt_in_tracking();
      mixpanel.register(pendingSuper);
      pendingSuper = {};
      return mixpanel;
    })
    // A failed chunk load is a lost visit, never an error for the reader.
    .catch(() => null);
  return loading;
}

// A decline must hold even after the SDK has loaded, so nothing more is sent this visit or the next.
export function syncMixpanelConsent(status: ConsentStatus): void {
  if (!token) return;
  if (mayTrack(status)) {
    // Events after an acceptance would otherwise still say "pending" until the next page view.
    mixpanelRegister({ consent_status: status });
    void load();
    return;
  }
  void loading?.then((mixpanel) => {
    if (!mixpanel) return;
    mixpanel.stop_session_recording();
    // The SDK clears its cookie on opting out; deleting the profile is for identified users, which readers never are.
    mixpanel.opt_out_tracking({ delete_user: false });
  });
}

// The status is passed in where the caller has already resolved it, so a landing page isn't judged before the region answer.
export function mixpanelTrack(
  name: string,
  properties: Dict = {},
  options: { transport?: "xhr" | "sendBeacon"; status?: ConsentStatus } = {}
): void {
  if (typeof window === "undefined" || !token) return;
  if (!mayTrack(options.status ?? readConsentStatus())) return;
  /*
    Batching ignores the transport and queues the event through async storage, which the SDK's own flush on hide
    usually beats; a tab closed then leaves the event behind until the reader's next visit, so a beacon skips the queue.
  */
  const sendOptions = options.transport ? { transport: options.transport, send_immediately: options.transport === "sendBeacon" } : undefined;
  void load().then((mixpanel) => mixpanel?.track(name, properties, sendOptions));
}

// Takes the resolved status for the same reason as mixpanelTrack: the landing page mustn't be judged on a guess.
export function mixpanelPageView(properties: Dict, status: ConsentStatus): void {
  if (typeof window === "undefined" || !token || !mayTrack(status)) return;
  // Named apart from the SDK's $mp_web_page_view, which the heatmap sends and dropAutoPageView filters out.
  void load().then((mixpanel) => mixpanel?.track_pageview(properties, { event_name: "page_viewed" }));
}

// So a subscriber's later visits join one profile; a no-op unless Mixpanel is already tracking this reader.
export function mixpanelIdentify(readerId: string): void {
  if (!loading) return;
  void loading.then((mixpanel) => mixpanel?.identify(readerId));
}

// Super properties ride on every later event, so each report can be split by them without each call repeating them.
export function mixpanelRegister(properties: Dict): void {
  if (loading) {
    void loading.then((mixpanel) => mixpanel?.register(properties));
  } else {
    pendingSuper = { ...pendingSuper, ...properties };
  }
}
