import "./shared/playground.css";
import "./styles.css";

// Shorthand for looking an element up by id.
const $ = (id) => document.getElementById(id);
// commandForElement only exists where the browser understands the commandfor attribute.
const supported = "commandForElement" in HTMLButtonElement.prototype;
// A quarter turn per press keeps each rotation obvious without needing many clicks to go round.
const STEP = 90;
// Enough history to follow a dialog opening and closing without the log growing past the preview.
const MAX_ENTRIES = 6;

const dialog = $("profile");
const nameInput = $("display-name");
const compass = $("compass");
const entries = [];
let angle = 0;
let savedName = nameInput.value;

$("support-tip").hidden = supported;

// Newest first, so the latest command is always at the top of the readout.
function log(line) {
  entries.unshift(line);
  entries.length = Math.min(entries.length, MAX_ENTRIES);
  $("log").textContent = entries.join("\n");
}

// The command event doesn't bubble, so a capturing listener on document is the only way to see every one in one place.
document.addEventListener(
  "command",
  (event) => {
    const label = event.source ? event.source.textContent.trim() : "unknown";
    log(`command "${event.command}" → #${event.target.id} (from "${label}")`);
  },
  true
);

// request-close fires cancel first, and preventing it keeps unsaved edits from being lost by accident.
dialog.addEventListener("cancel", (event) => {
  if (nameInput.value !== savedName) {
    event.preventDefault();
    $("unsaved-note").hidden = false;
    log("cancel prevented: unsaved changes");
  }
});

// returnValue carries the value of the button that closed the dialog, so one listener can tell Save from Discard.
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

// Custom commands do nothing on their own; the target listens for the names it understands.
compass.addEventListener("command", (event) => {
  if (event.command === "--rotate-left") angle -= STEP;
  else if (event.command === "--rotate-right") angle += STEP;
  else if (event.command === "--reset") angle = 0;
  else return;

  compass.style.setProperty("--angle", `${angle}deg`);
  const heading = ["north", "east", "south", "west"][((angle / STEP) % 4 + 4) % 4];
  compass.setAttribute("aria-label", `Compass needle pointing ${heading}`);
});
