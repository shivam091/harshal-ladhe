import "./shared/playground.css";
import "./shared/segmented-control.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./transitions.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// Six cards with three on show leaves four starting positions before the strip wraps round.
const LAST_INDEX = 3;
// Custom properties go on the root because the ::view-transition pseudo-elements inherit from it, not from the window.
const root = document.documentElement;

// Each grouping mode is just a pair of values for the two view-transition-group custom properties in transitions.css.
const MODES = {
  flat: { viewport: "normal", card: "normal" },
  contain: { viewport: "contain", card: "normal" },
  nearest: { viewport: "normal", card: "nearest" }
};

const canTransition = typeof document.startViewTransition === "function";
// Parsing the property is the only reliable check, since the pseudo-element has no script-visible hook.
const canNest = CSS.supports("view-transition-group", "contain");
let index = 0;

$("support-tip").hidden = canTransition && canNest;

// Radio groups are read by name so the markup stays the single source of truth for the options.
function checkedValue(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

// Read back from the browser, so the readout shows what it resolved rather than what was asked for.
function report() {
  const viewport = getComputedStyle($("viewport"));
  const card = getComputedStyle(document.querySelector(".card"));
  $("readout").textContent = [
    `.viewport view-transition-group: ${viewport.viewTransitionGroup || "unsupported"}`,
    `.card view-transition-group: ${card.viewTransitionGroup || "unsupported"}`,
    `children overflow: ${root.style.getPropertyValue("--children-overflow")}`,
    `strip position: ${index + 1} of ${LAST_INDEX + 1}`
  ].join("\n");
}

// The controls only change custom properties, so transitions.css in the editor stays the source of the behaviour.
function applyControls() {
  const mode = MODES[checkedValue("mode")];
  root.style.setProperty("--viewport-group", mode.viewport);
  root.style.setProperty("--card-group", mode.card);
  root.style.setProperty("--children-overflow", $("clip").checked ? "clip" : "visible");
  root.style.setProperty("--duration", `${$("duration-slider").value}ms`);
  updateRangeSlider($("duration-slider"), $("duration-value"), (value) => `${value}ms`);
  report();
}

// Wrapping round from the last position to the first is the longest move, which shows the clipping best.
function move(step) {
  const update = () => {
    index = (index + step + LAST_INDEX + 1) % (LAST_INDEX + 1);
    $("strip").style.setProperty("--index", index);
    report();
  };
  if (canTransition) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

document.querySelectorAll('input[name="mode"]').forEach((input) => input.addEventListener("change", applyControls));
$("clip").addEventListener("change", applyControls);
$("duration-slider").addEventListener("input", applyControls);
$("previous").addEventListener("click", () => move(-1));
$("next").addEventListener("click", () => move(1));

applyControls();
