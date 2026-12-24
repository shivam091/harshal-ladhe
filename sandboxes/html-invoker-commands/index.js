import "./shared/playground.css";
import "./styles.css";

const $ = (id) => document.getElementById(id);
const supported = "commandForElement" in HTMLButtonElement.prototype;
const STEP = 90;
const MAX_ENTRIES = 6;

const dialog = $("profile");
const nameInput = $("display-name");
const compass = $("compass");
const entries = [];
let angle = 0;
let savedName = nameInput.value;

$("support-tip").hidden = supported;

function log(line) {
  entries.unshift(line);
  entries.length = Math.min(entries.length, MAX_ENTRIES);
  $("log").textContent = entries.join("\n");
}

document.addEventListener(
  "command",
  (event) => {
    const label = event.source ? event.source.textContent.trim() : "unknown";
    log(`command "${event.command}" → #${event.target.id} (from "${label}")`);
  },
  true
);

dialog.addEventListener("cancel", (event) => {
  if (nameInput.value !== savedName) {
    event.preventDefault();
    $("unsaved-note").hidden = false;
    log("cancel prevented: unsaved changes");
  }
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue === "saved") {
    savedName = nameInput.value;
  } else {
    nameInput.value = savedName;
  }
  $("unsaved-note").hidden = true;
  log(`close, returnValue "${dialog.returnValue}"`);
  dialog.returnValue = "";
});

compass.addEventListener("command", (event) => {
  if (event.command === "--rotate-left") angle -= STEP;
  else if (event.command === "--rotate-right") angle += STEP;
  else if (event.command === "--reset") angle = 0;
  else return;

  compass.style.setProperty("--angle", `${angle}deg`);
  const heading = ["north", "east", "south", "west"][((angle / STEP) % 4 + 4) % 4];
  compass.setAttribute("aria-label", `Compass needle pointing ${heading}`);
});
