import "./shared/playground.css";
import "./shared/segmented-control.css";
import "./shared/range-slider.css";
import "./styles.css";
import "./gaps.css";
import { updateRangeSlider } from "./shared/range-slider.js";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// Tested with row-rule, not column-rule, because column-rule already parses in every browser for multi-column layout.
const supported = CSS.supports("row-rule", "1px solid red");

// One colour reads as a single divider style; the pair shows a value list cycling through the gaps.
const SINGLE_COLOUR = "#818cf8";
// Two colours rather than more, so the alternation is easy to follow gap by gap.
const ALTERNATING_COLOURS = "#818cf8, #f472b6";

$("support-tip").hidden = supported;

// Radio groups are read by name so the markup stays the single source of truth for the options.
function checkedValue(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

// Read back from the browser, so the readout reports what it actually resolved rather than what was asked for.
function computedRules(board) {
  const computed = getComputedStyle(board);
  const lines = [
    `row-rule-break: ${computed.rowRuleBreak}`,
    `rule-inset-junction (row): ${computed.rowRuleInsetJunctionStart}`,
    `column-rule-color: ${computed.columnRuleColor}`
  ];
  if (board.classList.contains("board--grid")) {
    lines.push(`rule-visibility-items (row): ${computed.rowRuleVisibilityItems}`);
  }
  return lines;
}

// The controls only set the custom properties that gaps.css reads, so the stylesheet in the editor stays the source.
function update() {
  const board = $("board");
  const layout = checkedValue("layout");
  const overlapJoin = $("overlap-join").checked;
  const colours = $("alternate").checked ? ALTERNATING_COLOURS : SINGLE_COLOUR;
  const inset = overlapJoin ? "overlap-join" : `${$("inset-slider").value}px`;

  board.className = `board board--${layout}`;
  board.style.setProperty("--rule-colours", colours);
  board.style.setProperty("--rule-break", checkedValue("break"));
  board.style.setProperty("--rule-inset-junction", inset);
  board.style.setProperty("--rule-visibility", checkedValue("visibility"));

  $("visibility-group").disabled = layout !== "grid";
  $("inset-slider").disabled = overlapJoin;
  updateRangeSlider($("inset-slider"), $("inset-value"), (value) => `${value}px`);

  const lines = [
    `--rule-colours: ${colours}`,
    `--rule-break: ${checkedValue("break")}`,
    `--rule-inset-junction: ${inset}`
  ];

  if (layout === "grid") {
    lines.push(`--rule-visibility: ${checkedValue("visibility")}`);
  }

  if (supported) {
    lines.push("", "Computed:", ...computedRules(board));
  } else {
    lines.push("", "Not supported here: gaps.css is ignored and only the plain gaps show.");
  }

  lines.push(
    "",
    layout === "grid"
      ? "Three grid cells are left empty, so the rule-visibility-items options have gaps to hide."
      : "Each flex line has its own column gaps, so the lines don't continue from one row of tiles to the next."
  );

  $("readout").textContent = lines.join("\n");
}

document.querySelectorAll("input").forEach((input) => input.addEventListener("input", update));

update();
