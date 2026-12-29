import "./shared/playground.css";
import "./shared/segmented-control.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./transitions.css";
import { updateRangeSlider } from "./shared/range-slider.js";

const $ = (id) => document.getElementById(id);
const LAST_INDEX = 3;
const root = document.documentElement;

const MODES = {
  flat: { viewport: "normal", card: "normal" },
  contain: { viewport: "contain", card: "normal" },
  nearest: { viewport: "normal", card: "nearest" }
};

const canTransition = typeof document.startViewTransition === "function";
const canNest = CSS.supports("view-transition-group", "contain");
let index = 0;

$("support-tip").hidden = canTransition && canNest;

function checkedValue(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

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

function applyControls() {
  const mode = MODES[checkedValue("mode")];
  root.style.setProperty("--viewport-group", mode.viewport);
  root.style.setProperty("--card-group", mode.card);
  root.style.setProperty("--children-overflow", $("clip").checked ? "clip" : "visible");
  root.style.setProperty("--duration", `${$("duration-slider").value}ms`);
  updateRangeSlider($("duration-slider"), $("duration-value"), (value) => `${value}ms`);
  report();
}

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
