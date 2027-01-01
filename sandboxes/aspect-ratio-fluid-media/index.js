import "./shared/playground.css";
import "./shared/segmented-control.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./media.css";
import { updateRangeSlider } from "./shared/range-slider.js";
import { landscape } from "./landscape.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
const images = [$("ratio"), $("plain")];

// Reads the chosen option of a segmented control.
function checkedValue(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

// Includes width divided by height, so the real shape can be checked against the chosen ratio.
function size(element) {
  const { width, height } = element.getBoundingClientRect();
  return `${Math.round(width)} × ${Math.round(height)}px (${(width / height).toFixed(2)})`;
}

// Kept separate from update() so sizes are also measured after an image loads or the preview is resized.
function report() {
  const [w, h] = checkedValue("ratio").split(" / ");
  $("readout").textContent = [
    `Chosen ratio: ${w} / ${h} (${(w / h).toFixed(2)})`,
    `Image ${$("loaded").checked ? "loaded" : "not loaded yet"}`,
    `With aspect-ratio: ${size($("ratio"))}`,
    `Without:           ${size($("plain"))}`
  ].join("\n");
}

// Applies every control at once, so the demo never shows a half-updated state.
function update() {
  const demo = $("demo");
  demo.style.setProperty("--media-ratio", checkedValue("ratio"));
  demo.style.setProperty("--media-fit", checkedValue("fit"));
  demo.style.setProperty("--card-width", `${$("width-slider").value}%`);
  $("ratio").className = `media media--ratio ${checkedValue("rule")}`;
  updateRangeSlider($("width-slider"), $("width-value"), (value) => `${value}%`);

  images.forEach((image) => {
    if (!$("loaded").checked) image.removeAttribute("src");
    else if (!image.hasAttribute("src")) image.src = landscape;
  });
  report();
}

document.querySelectorAll("input").forEach((input) => input.addEventListener("input", update));
images.forEach((image) => image.addEventListener("load", report));
window.addEventListener("resize", report);

update();
