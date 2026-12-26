import "./shared/playground.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./anchored.css";
import { updateRangeSlider } from "./shared/range-slider.js";

const $ = (id) => document.getElementById(id);
const supported = CSS.supports("anchor-name", "--a") && CSS.supports("container-type", "anchored");

const stage = $("stage");
const tooltip = $("tooltip");
const body = tooltip.querySelector(".tooltip-body");

$("support-tip").hidden = supported;

function unquote(value) {
  return value.trim().replace(/^"|"$/g, "");
}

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

function update() {
  stage.style.setProperty("--x", `${$("x-slider").value}%`);
  stage.style.setProperty("--y", `${$("y-slider").value}%`);
  updateRangeSlider($("x-slider"), $("x-value"), (value) => `${value}%`);
  updateRangeSlider($("y-slider"), $("y-value"), (value) => `${value}%`);

  const useQueries = $("queries").checked;
  tooltip.style.containerType = useQueries ? "" : "normal";

  report();
}

["x-slider", "y-slider", "queries"].forEach((id) => $(id).addEventListener("input", update));
update();
