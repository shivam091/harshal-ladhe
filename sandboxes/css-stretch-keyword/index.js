import "./shared/playground.css";
import "./shared/segmented-control.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./sizing.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// Tested on its own, because a browser with only -webkit-fill-available still renders a filled bar.
const supported = CSS.supports("width", "stretch");
// Each slider and the custom property in sizing.css it drives, kept together so markup and styles can't drift apart.
const SLIDERS = [
  { id: "margin", property: "--bar-margin" },
  { id: "padding", property: "--bar-padding" },
  { id: "border", property: "--bar-border" }
];

$("support-tip").hidden = supported;

// Radio groups are read by name so the markup stays the single source of truth for the options.
function checkedValue(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

// Measured from the rendered boxes, so the readout shows what the browser drew rather than what the CSS asked for.
function describe(bar, frame) {
  const barWidth = bar.getBoundingClientRect().width;
  const frameWidth = frame.getBoundingClientRect().width;
  const style = getComputedStyle(bar);
  const outer = barWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
  const overflow = Math.round(outer - frameWidth);
  const fit = overflow > 0 ? `overflows by ${overflow}px` : "fits";
  return `border box ${Math.round(barWidth)}px, computed width ${style.width}, ${fit}`;
}

// The controls only set custom properties and a layout class, so sizing.css in the editor stays the source of the sizes.
function update() {
  const layout = checkedValue("layout");
  const demo = document.querySelector(".demo-area");

  SLIDERS.forEach(({ id, property }) => {
    const input = $(`${id}-slider`);
    demo.style.setProperty(property, `${input.value}px`);
    updateRangeSlider(input, $(`${id}-value`), (value) => `${value}px`);
  });
  demo.style.setProperty("--bar-box-sizing", checkedValue("box-sizing"));

  ["percent", "stretch"].forEach((name) => {
    $(`frame-${name}`).className = `frame frame--${layout}`;
  });

  const frameWidth = Math.round($("frame-percent").getBoundingClientRect().width);
  $("readout").textContent = [
    `Container: ${frameWidth}px wide (${layout})`,
    `100%:    ${describe($("bar-percent"), $("frame-percent"))}`,
    `stretch: ${describe($("bar-stretch"), $("frame-stretch"))}`
  ].join("\n");
}

document.querySelectorAll("input").forEach((input) => input.addEventListener("input", update));

update();
