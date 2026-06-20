import type { EngagementStep } from "@/lib/engagement-steps";
import { ENGAGEMENT_STEPS } from "@/lib/engagement-steps";

// Any shorter and a script that opens a page and moves on would pass; any longer and quick reads would be missed.
const VISIBLE_MS = 5000;

// Browsers scroll on their own when restoring a position, jumping to an anchor or changing page, which isn't reading.
const SETTLE_MS = 1000;

// Scrolling is weaker evidence than the rest, because a script can scroll a page without any input at all.
const EVENT_STEPS = {
  scroll: "scroll",
  pointermove: "move",
  wheel: "move",
  pointerdown: "action",
  touchstart: "action",
  keydown: "action"
} as const satisfies Record<string, EngagementStep>;

const EVENT_NAMES = Object.keys(EVENT_STEPS) as (keyof typeof EVENT_STEPS)[];

// Input alone isn't enough for any step, because a stray movement can land on a page that's being left.
export function onReaderStep(callback: (step: EngagementStep, previous?: EngagementStep) => void): () => void {
  const startedAt = performance.now();
  let reached = 0;
  let reported = -1;
  let visibleMs = 0;
  let visibleSince: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function stop(): void {
    clearTimeout(timer);
    for (const name of EVENT_NAMES) window.removeEventListener(name, onInput);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  }

  function check(): void {
    if (visibleMs < VISIBLE_MS || reached <= reported) return;
    const previous = ENGAGEMENT_STEPS[reported];
    reported = reached;
    if (reached === ENGAGEMENT_STEPS.length - 1) stop();
    callback(ENGAGEMENT_STEPS[reached], previous);
  }

  function onInput(event: Event): void {
    // Otherwise a script could fake the input it's being tested for.
    if (!event.isTrusted) return;
    if (event.type === "scroll" && performance.now() - startedAt < SETTLE_MS) return;
    reached = Math.max(reached, ENGAGEMENT_STEPS.indexOf(EVENT_STEPS[event.type as keyof typeof EVENT_STEPS]));
    // Pointer moves fire constantly, so listening on after a step is reached would slow the page for nothing.
    for (const name of EVENT_NAMES) {
      if (ENGAGEMENT_STEPS.indexOf(EVENT_STEPS[name]) <= reached) window.removeEventListener(name, onInput);
    }
    check();
  }

  // A tab left open in the background would otherwise pass as read.
  function onVisibilityChange(): void {
    clearTimeout(timer);
    if (visibleSince !== undefined) visibleMs += performance.now() - visibleSince;
    visibleSince = undefined;
    if (document.visibilityState !== "visible" || visibleMs >= VISIBLE_MS) return;

    visibleSince = performance.now();
    timer = setTimeout(() => {
      visibleSince = undefined;
      visibleMs = VISIBLE_MS;
      check();
    }, VISIBLE_MS - visibleMs);
  }

  for (const name of EVENT_NAMES) window.addEventListener(name, onInput, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  onVisibilityChange();
  return stop;
}
