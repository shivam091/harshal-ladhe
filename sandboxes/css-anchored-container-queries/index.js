import "./shared/playground.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./anchored.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// Anchored queries build on anchor positioning, so both have to be present for the demo to mean anything.
const supported = CSS.supports("anchor-name", "--a") && CSS.supports("container-type", "anchored");

const stage = $("stage");
const tooltip = $("tooltip");
const body = tooltip.querySelector(".tooltip-body");

$("support-tip").hidden = supported;

// Custom properties come back with their quotes, which would only clutter the readout.
function unquote(value) {
  return value.trim().replace(/^"|"$/g, "");
}

// Measured rather than assumed, so the readout confirms that the query and the actual position agree.
function measuredSide() {
  const pin = $("pin").getBoundingClientRect();
  const tip = tooltip.getBoundingClientRect();
  const vertical = tip.top >= pin.bottom ? "below" : "above";
  const horizontal = tip.left >= pin.left - 1 ? "right" : "left";
  return `${vertical} the pin, extending ${horizontal}`;
}

function report() {
  const useQueries = $("queries").checked;
  const matched = unquote(getComputedStyle(body).getPropertyValue("--fallback"));
  const lines = [
    `container-type: ${getComputedStyle(tooltip).containerType}`,
    `Matched query: ${matched ? `anchored(fallback: ${matched})` : "none of them"}`,
    `Tooltip is ${measuredSide()}`
  ];

  if (!supported) {
    lines.push("", "Not supported here: the queries never match, so the arrow stays on the bottom-left edge.");
  } else if (!useQueries) {
    lines.push("", "With container-type back to normal, no anchored() query can match, so the arrow stays on the bottom-left edge wherever the tooltip goes.");
  }

  $("readout").textContent = lines.join("\n");
}

// The sliders only move the pin; the browser picks the fallback and anchored.css reacts to it.
function update() {
  stage.style.setProperty("--x", `${$("x-slider").value}%`);
  stage.style.setProperty("--y", `${$("y-slider").value}%`);
  updateRangeSlider($("x-slider"), $("x-value"), (value) => `${value}%`);
  updateRangeSlider($("y-slider"), $("y-value"), (value) => `${value}%`);

  const useQueries = $("queries").checked;
  tooltip.style.containerType = useQueries ? "" : "normal";

  // Reading computed styles and boxes forces layout, so the fallback the browser just chose is already settled here.
  report();
}

["x-slider", "y-slider", "queries"].forEach((id) => $(id).addEventListener("input", update));
update();
