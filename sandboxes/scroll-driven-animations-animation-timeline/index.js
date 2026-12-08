import "./shared/playground.css";
import "./styles.css";

// Shorthand for the many id lookups below.
const $ = (id) => document.getElementById(id);

const playground = $("playground");
const scroller = $("scroller");
const progressBar = $("progress");
const cards = [...scroller.querySelectorAll(".card")];
const gallery = $("gallery");
const galleryDemo = $("gallery-demo");

// Every control that does nothing without scroll-driven animations, so they can all be disabled together.
const controls = [
  "bar-select", "timeline-select", "start-name", "start-offset", "end-name", "end-offset",
  "reset-btn", "js-toggle", "reduce-toggle", "order-toggle", "scope-toggle"
].map($);

const supported = CSS.supports("animation-timeline: scroll()");

// The JavaScript classes can lag behind the CSS in theory, so they're detected on their own.
const jsSupported = typeof ScrollTimeline === "function" && typeof ViewTimeline === "function";

// Followed alongside the checkbox, so a system-wide reduced-motion setting also applies to the JavaScript mode.
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

// Explains each bar option that behaves differently from the default, since two of them are meant to look broken.
const barHints = {
  "--panel": "The panel declares scroll-timeline: --panel block, and the bar is inside it, so the name is in scope without timeline-scope.",
  "scroll(root)": "This follows the preview page, not the panel: scroll the whole preview to move it. If the preview is too short to scroll, the timeline is inactive and the bar stays empty.",
  "scroll(x nearest)": "The nearest ancestor that scrolls horizontally doesn't exist here, so the timeline is inactive, the animation has no effect and the bar stays empty. That's what happens whenever the axis can't scroll."
};

// The keyframes the JavaScript mode passes to element.animate(): the same as card-reveal and card-fade in styles.css.
const revealKeyframes = {
  opacity: [0, 1],
  transform: ["translateY(2.5rem) scale(0.94)", "none"]
};
const fadeKeyframes = { opacity: [0, 1] };

// Clamps a number input to 0–100 so a typed "250" can't produce an invalid animation-range.
function readOffset(input) {
  const value = Number(input.value);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
}

/*
  A timeline's currentTime is a CSSUnitValue percentage (e.g. { value: 42, unit: "percent" }) where CSS Typed OM
  is available. Read it defensively so the readout still works in a browser that hands back something else.
*/
function toPercent(time) {
  if (time == null) return "inactive";
  const value = typeof time === "number" ? time : time.value;
  return typeof value === "number" ? `${value.toFixed(0)}%` : String(time);
}

// Reads one element's first animation's timeline progress, or says why there isn't any.
function timelineProgress(element) {
  const animation = element.getAnimations()[0];
  if (!animation) return "no animation";
  return toPercent(animation.timeline && animation.timeline.currentTime);
}

// Builds the card values from the controls. Range names only exist on view progress timelines.
function currentSettings() {
  const timeline = $("timeline-select").value;
  const start = readOffset($("start-offset"));
  const end = readOffset($("end-offset"));
  const isView = timeline.startsWith("view");

  const rangeStart = isView ? `${$("start-name").value} ${start}%` : `${start}%`;
  const rangeEnd = isView ? `${$("end-name").value} ${end}%` : `${end}%`;

  return { timeline, isView, rangeStart, rangeEnd, range: `${rangeStart} ${rangeEnd}` };
}

// True when the cards should only fade: either the checkbox or the reader's own system setting asks for it.
function wantsReducedMotion() {
  return $("reduce-toggle").checked || reducedMotionQuery.matches;
}

// True when the cards are driven by element.animate() instead of the stylesheet.
function isJsMode() {
  return jsSupported && $("js-toggle").checked;
}

// Kept so a rebuild can cancel exactly the animations JavaScript made, never the CSS ones.
let jsAnimations = [];

// Throws away the JavaScript-created animations, so a rebuild never stacks a second set on the same card.
function cancelJsAnimations() {
  jsAnimations.forEach((animation) => animation.cancel());
  jsAnimations = [];
}

/*
  The JavaScript equivalent of the card rule: one ViewTimeline per card (or one ScrollTimeline on the panel), with
  rangeStart and rangeEnd in the same syntax as animation-range.
*/
function buildJsAnimations() {
  cancelJsAnimations();

  const { timeline, isView, rangeStart, rangeEnd } = currentSettings();
  const keyframes = wantsReducedMotion() ? fadeKeyframes : revealKeyframes;

  for (const card of cards) {
    const cardTimeline = isView
      ? new ViewTimeline({ subject: card, axis: "block", inset: timeline === "view()" ? "auto" : "0% 25%" })
      : new ScrollTimeline({ source: scroller, axis: "block" });

    jsAnimations.push(card.animate(keyframes, { timeline: cardTimeline, rangeStart, rangeEnd, fill: "both", easing: "linear" }));
  }
}

// The code the cards are currently running, shown at the top of the readout so the controls map onto real syntax.
function describeCardCode() {
  const { timeline, isView, rangeStart, rangeEnd, range } = currentSettings();
  const keyframes = wantsReducedMotion() ? "card-fade" : "card-reveal";

  if (isJsMode()) {
    const inset = timeline === "view()" ? "auto" : "0% 25%";
    const created = isView
      ? `new ViewTimeline({ subject: card, axis: "block", inset: "${inset}" })`
      : `new ScrollTimeline({ source: panel, axis: "block" })`;
    return [
      "card.animate(keyframes, {",
      `  timeline: ${created},`,
      `  rangeStart: "${rangeStart}",`,
      `  rangeEnd: "${rangeEnd}",`,
      "  fill: \"both\"",
      "});"
    ];
  }

  if ($("order-toggle").checked) {
    return [
      ".card {",
      `  animation-timeline: ${timeline};`,
      `  animation-range: ${range};`,
      `  animation: ${keyframes} linear both; /* resets both lines above */`,
      "}"
    ];
  }

  return [
    ".card {",
    `  animation: ${keyframes} linear both;`,
    `  animation-timeline: ${timeline};`,
    `  animation-range: ${range};`,
    "}"
  ];
}

// Explains the current card mode under the checkboxes, or hides the hint when the default CSS mode is on.
function updateModeHint() {
  const hint = $("mode-hint");
  let text = "";

  if (isJsMode()) {
    text = "The CSS card animations are switched off and each card gets its own timeline object from JavaScript. The readout below shows that the timelines report the same progress.";
  } else if ($("order-toggle").checked) {
    text = "The shorthand resets animation-timeline to auto and animation-range to normal, so the cards run on the document timeline with a 0s duration and jump straight to their end state.";
  } else if (!jsSupported && supported) {
    text = "This browser supports scroll-driven animations in CSS but not the ScrollTimeline and ViewTimeline classes, so the JavaScript mode is off.";
  }

  hint.textContent = text;
  hint.hidden = !text;
}

// Pushes every control's value into the page: custom properties and classes for CSS, or new animations for JavaScript.
function applySettings() {
  const { timeline, range, isView } = currentSettings();
  const bar = $("bar-select").value;

  scroller.style.setProperty("--bar-timeline", bar);
  scroller.style.setProperty("--card-timeline", timeline);
  scroller.style.setProperty("--card-range", range);

  const jsMode = isJsMode();
  playground.classList.toggle("is-reduced", $("reduce-toggle").checked);
  scroller.classList.toggle("is-js", jsMode);
  scroller.classList.toggle("is-wrong-order", !jsMode && $("order-toggle").checked);
  galleryDemo.classList.toggle("has-scope", $("scope-toggle").checked);

  // The pitfall is about CSS declaration order, so it has nothing to break in the JavaScript mode.
  $("order-toggle").disabled = !supported || jsMode;
  $("start-name").disabled = !isView || !supported;
  $("end-name").disabled = !isView || !supported;
  $("range-hint").hidden = isView;

  $("bar-hint").textContent = barHints[bar] || "";
  $("bar-hint").hidden = !barHints[bar];

  if (jsMode) {
    buildJsAnimations();
  } else {
    cancelJsAnimations();
  }

  updateModeHint();
  updateReadout();
}

// Rewrites the readout: the code in use, then each timeline's progress, with "inactive" where a timeline can't resolve.
function updateReadout() {
  const lines = [...describeCardCode(), ""];

  if (!supported) {
    lines.push("Scroll-driven animations aren't supported here, so the cards and the gallery are static.");
    $("readout").textContent = lines.join("\n");
    return;
  }

  lines.push(`Progress bar (${$("bar-select").value}): ${timelineProgress(progressBar)}`);

  // Card 1 and card 3, so you can compare two cards on different view timelines.
  for (const index of [0, 2]) {
    // Plain checks instead of `?.`: Sandpack's bundler doesn't parse optional chaining.
    const animation = cards[index].getAnimations()[0];
    if (!animation) {
      lines.push(`Card ${index + 1}: no animation`);
      continue;
    }

    const progress = animation.effect.getComputedTiming().progress;
    const shown = progress == null ? "not applied" : `${Math.round(progress * 100)}%`;
    lines.push(`Card ${index + 1}: timeline ${toPercent(animation.timeline && animation.timeline.currentTime)}, animation ${shown}`);
  }

  lines.push(
    "",
    `Gallery meter (--gallery): ${timelineProgress($("gallery-meter-fill"))}`,
    `Featured badge (--featured): ${timelineProgress($("featured-badge"))}`
  );

  $("readout").textContent = lines.join("\n");
}

// The animations themselves need no JavaScript; this only keeps the readout in step, once per frame at most.
let frame = 0;
function scheduleReadout() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateReadout();
  });
}

// Puts the card controls back to the default entry range; the checkboxes are left as they are.
function reset() {
  $("timeline-select").value = "view()";
  $("start-name").value = "entry";
  $("end-name").value = "entry";
  $("start-offset").value = "0";
  $("end-offset").value = "100";
  applySettings();
}

if (!supported) {
  $("support-tip").hidden = false;
  controls.forEach((control) => {
    control.disabled = true;
  });
}

if (!jsSupported) {
  $("js-toggle").disabled = true;
}

["bar-select", "timeline-select", "start-name", "end-name", "js-toggle", "reduce-toggle", "order-toggle", "scope-toggle"]
  .forEach((id) => $(id).addEventListener("change", applySettings));
["start-offset", "end-offset"].forEach((id) => $(id).addEventListener("input", applySettings));
$("reset-btn").addEventListener("click", reset);
reducedMotionQuery.addEventListener("change", applySettings);

// scroll(root) follows the preview page, so its scrolling has to refresh the readout too.
[scroller, gallery, window].forEach((target) => target.addEventListener("scroll", scheduleReadout, { passive: true }));

applySettings();
// The timelines get their first value during the next rendering update, so read them once more after it.
requestAnimationFrame(() => requestAnimationFrame(updateReadout));
