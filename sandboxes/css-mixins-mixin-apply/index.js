import "./shared/playground.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./mixins.css";
import "./expanded.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);

/*
  Tests the result rather than the syntax: a partial implementation could parse @mixin yet miss parameters,
  nesting or @contents, and mixins.css relies on all three.
*/
function detectMixins() {
  const style = document.createElement("style");
  style.textContent = `
    @mixin --probe(--r <length>: 3px) {
      border-top-left-radius: var(--r);
      &:not(.never) { outline-offset: 5px; }
      @contents;
    }
    .mixin-probe { @apply --probe(7px) { letter-spacing: 2px; } }
  `;
  const probe = document.createElement("div");
  probe.className = "mixin-probe";
  document.head.append(style);
  document.body.append(probe);

  const computed = getComputedStyle(probe);
  const ok =
    computed.borderTopLeftRadius === "7px" &&
    computed.outlineOffset === "5px" &&
    computed.letterSpacing === "2px";

  probe.remove();
  style.remove();
  return ok;
}

// Read once, since support can't change while the page is open.
const supported = detectMixins();

// The fallback stylesheet is scoped to this class, so it only applies where mixins.css can't run.
document.documentElement.classList.toggle("no-mixins", !supported);
$("support-tip").hidden = supported;

// The computed values show that the arguments and the default really reached each button.
function describe(selector) {
  const computed = getComputedStyle(document.querySelector(selector));
  return `border-radius ${computed.borderTopLeftRadius}, background ${computed.backgroundColor}`;
}

/*
  The controls only set the custom properties that mixins.css passes as arguments, so the stylesheet in the
  editor is exactly what runs; nothing is generated here.
*/
function update() {
  const stage = $("stage");
  const contents = $("contents").checked;

  stage.style.setProperty("--save-bg", $("bg").value);
  stage.style.setProperty("--save-radius", `${$("radius").value}px`);
  stage.classList.toggle("with-contents", contents);
  updateRangeSlider($("radius"), $("radius-value"), (value) => `${value}px`);

  $("readout").textContent = [
    `Native mixins in this browser: ${supported ? "supported" : "not supported"}`,
    `Running: ${supported ? "mixins.css" : "expanded.css (the fallback)"}`,
    "",
    `--save-bg: ${$("bg").value}   --save-radius: ${$("radius").value}px`,
    `Save:   @apply --button(var(--save-bg), var(--save-radius))${contents ? " { …contents block… }" : ";"}`,
    "Delete: @apply --button(crimson);",
    "",
    `Save:   ${describe(".btn-save")}`,
    `Delete: ${describe(".btn-delete")}`
  ].join("\n");
}

["bg", "radius", "contents"].forEach((id) => $(id).addEventListener("input", update));

update();
