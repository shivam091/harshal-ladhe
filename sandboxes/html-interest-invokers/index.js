import "./shared/playground.css";
import "./shared/range-slider.css";
import "./styles.css";
import { updateRangeSlider } from "./shared/range-slider.js";

const $ = (id) => document.getElementById(id);
const supported = Object.hasOwn(HTMLButtonElement.prototype, "interestForElement");
const MAX_LOG_LINES = 8;

const log = [];

$("support-tip").hidden = supported;

const formatMs = (value) => `${value}ms`;

function describe(element) {
  return element.getAttribute("aria-label") || element.textContent.trim();
}

function computedDelay() {
  const computed = getComputedStyle(document.querySelector("[interestfor]"));
  return `${computed.interestDelayStart} ${computed.interestDelayEnd}`;
}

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

function updateDelays() {
  document.documentElement.style.setProperty("--start-delay", formatMs($("start-slider").value));
  document.documentElement.style.setProperty("--end-delay", formatMs($("end-slider").value));
  updateRangeSlider($("start-slider"), $("start-value"), formatMs);
  updateRangeSlider($("end-slider"), $("end-value"), formatMs);
  render();
}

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
