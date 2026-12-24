import "./shared/playground.css";
import "./shared/range-slider.css";
import "./styles.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// The reflected property only exists where the browser understands interestfor, so it's a safe signal of support.
const supported = Object.hasOwn(HTMLButtonElement.prototype, "interestForElement");
// Enough lines to see a show and hide pair for a few invokers without the log pushing the page down.
const MAX_LOG_LINES = 8;

// Newest first, so the latest event is always at the top of the readout.
const log = [];

$("support-tip").hidden = supported;

// Milliseconds are what the sliders hold, so the readout and the custom properties agree on units.
const formatMs = (value) => `${value}ms`;

// Names the invoker by its accessible label or text, which is what a reader recognises in the log.
function describe(element) {
  return element.getAttribute("aria-label") || element.textContent.trim();
}

// Read back from the browser, so the readout reports the delay it actually resolved rather than what was asked for.
function computedDelay() {
  const computed = getComputedStyle(document.querySelector("[interestfor]"));
  return `${computed.interestDelayStart} ${computed.interestDelayEnd}`;
}

// Rebuilt on every change so the log and the current delays are always shown together.
function render() {
  const lines = [
    `--start-delay: ${formatMs($("start-slider").value)}`,
    `--end-delay: ${formatMs($("end-slider").value)}`
  ];

  if (supported) {
    const heading = log.length ? "Events:" : "Hover or Tab to a button or the link.";
    lines.push(`Computed interest-delay: ${computedDelay()}`, "", heading, ...log);
  } else {
    lines.push("", "Not supported here: the interestfor attributes are ignored and no events fire.");
  }

  $("readout").textContent = lines.join("\n");
}

// The sliders only set custom properties, so the interest-delay rule in styles.css stays the one source of truth.
function updateDelays() {
  document.documentElement.style.setProperty("--start-delay", formatMs($("start-slider").value));
  document.documentElement.style.setProperty("--end-delay", formatMs($("end-slider").value));
  updateRangeSlider($("start-slider"), $("start-value"), formatMs);
  updateRangeSlider($("end-slider"), $("end-value"), formatMs);
  render();
}

// Listened for on each target because the events fire there and don't bubble.
function logEvent(event) {
  const cancelled = event.type === "interest" && $("cancel-interest").checked;
  if (cancelled) {
    event.preventDefault();
  }
  const note = cancelled ? " (cancelled)" : "";
  log.unshift(`${event.type} on #${event.target.id} from "${describe(event.source)}"${note}`);
  log.length = Math.min(log.length, MAX_LOG_LINES);
  render();
}

document.querySelectorAll("[popover=hint]").forEach((hint) => {
  hint.addEventListener("interest", logEvent);
  hint.addEventListener("loseinterest", logEvent);
});

$("start-slider").addEventListener("input", updateDelays);
$("end-slider").addEventListener("input", updateDelays);

updateDelays();
