// Static metadata for one runnable sandbox example — resolved server-side from its slug.
export interface SandboxMeta {
  slug: string;
  title: string;
  description: string;
  template: "react-ts" | "react" | "vanilla-ts" | "vanilla";
  entry: string;
  /*
    Absolute paths (e.g. "/shared/utils.ts") locked to view-only individually, behaving like the
    sandbox-wide read-only flag. Optional.
  */
  readOnlyFiles?: string[];
}

/*
  Each entry needs matching code files under /sandboxes/<slug>/; `entry` sets which file opens
  first. Declare newest-first.
*/
export const sandboxes: SandboxMeta[] = [
  {
    slug: "aspect-ratio-fluid-media",
    title: "aspect-ratio Playground",
    description: "Compare one picture with and without aspect-ratio: switch between 16 / 9, 4 / 3, 1 / 1 and 9 / 16, try object-fit cover, contain and fill, unload the image to see which caption jumps, and add a height or max-height to see the ratio ignored.",
    template: "vanilla",
    entry: "/media.css"
  },
  {
    slug: "float16array-half-precision",
    title: "Float64 vs Float32 vs Float16 Playground",
    description: "Write your own numbers into Float64Array, Float32Array and Float16Array and compare the stored values, the float16 rounding error and the bytes each array uses, then see any value's 16 bits split into sign, exponent and mantissa with the gap to the next float16.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "regexp-escape-and-modifiers",
    title: "Escaped Search, Inline Modifiers and Duplicate Named Groups",
    description: "Search a paragraph with a term built into new RegExp(), toggle RegExp.escape() to see 1.5, c++, (c) and $5.00 match too much, nothing or throw without it, then test (?i:...), (?-i:...), (?m:...) and (?s:...) modifiers and a duplicate named group date pattern on your own strings.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "map-upsert-getorinsert",
    title: "Grouping Words with getOrInsertComputed()",
    description: "Group a sentence's words into a Map with has/set/get, getOrInsert(key, []) and getOrInsertComputed(key, () => []), comparing map calls and arrays created, then count words with getOrInsert(word, 0).",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "json-parse-source-text-rawjson",
    title: "BigInt-Safe JSON with context.source and JSON.rawJSON()",
    description: "Editable JSON parsed three ways: a plain JSON.parse that rounds large integers, a reviver that reads context.source into BigInt, and a JSON.rawJSON() round trip that checks every number.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "iterators-vs-arrays-lazy-evaluation",
    title: "Iterators vs Arrays Trade-off Lab",
    description: "Run one job with array methods, iterator helpers and a for...of loop over up to a million numbers, switch between needing the first 10 results and every result, and compare values read, callback calls, intermediate arrays and median time, then try four laziness pitfalls: one-shot reads, live source data, late errors and early exit closing the source.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-relative-color-syntax",
    title: "Relative Colour Syntax Playground",
    description: "A palette of lighter, darker, muted, translucent, hue-rotated, complementary and triadic swatches all derived in CSS from one --brand colour, with lightness, hue and alpha controls and an oklch()/hsl() switch that shows why perceptual lightness matters.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-random-function",
    title: "CSS random() Playground",
    description: "Confetti pieces whose position, size, rotation and colour all come from random(), with auto, element-scoped, --size and fixed 0.5 random keys, a step that snaps them to a 10% grid, a measured report of what the browser shares, and a JavaScript fallback where random() isn't supported.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "scroll-driven-animations-animation-timeline",
    title: "animation-timeline and animation-range Playground",
    description: "Scroll a panel with a progress bar on scroll(), a named scroll-timeline or an inactive axis, drive cards with view() or scroll() and animation-range, rebuild them with ViewTimeline and ScrollTimeline, simulate reduced motion, break the shorthand order, and share a gallery's named timelines through timeline-scope.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-nested-view-transition-groups",
    title: "Nested View Transition Groups Playground",
    description: "Slide a strip of cards inside a rounded, clipped window with a view transition, and switch between flat groups, contain and nearest in transitions.css to see the cards escape or stay clipped.",
    template: "vanilla",
    entry: "/transitions.css"
  },
  {
    slug: "css-container-style-queries",
    title: "Container Style Queries Playground",
    description: "A pricing card whose featured, sale and sold-out variants and compact density come entirely from @container style() rules: set --variant and --density on its parent, or move them onto the card itself to see that an element never queries its own custom properties.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "temporal-api-dates-and-time-zones",
    title: "A Meeting Planner with Temporal",
    description: "Pick a meeting date, time and organiser's zone to see it in each attendee's zone with ZonedDateTime, next to what new Date() gets wrong, then load a DST change to compare adding one day, adding 24 hours and adding milliseconds to a Date.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "iterator-helpers-lazy-pipelines",
    title: "Lazy Iterator Pipeline vs Eager Arrays",
    description: "Run filter(), map() and take() lazily over an endless source and watch each value travel down the chain and the source close, then run the same steps as array methods and compare values read, callback calls and arrays created, or pull one value at a time with next().",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-scope-component-styles",
    title: "CSS @scope Playground",
    description: "Three theme cards nested light, dark, light: switch between descendant selectors, @scope, and @scope with a more specific dark rule to see scope proximity fix the innermost card and specificity override it again, then toggle a to (.content) limit to stop a profile card's styles leaking into its user bio.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "iterator-chunking-includes-join",
    title: "Iterator Chunks, Windows, includes() and join() Playground",
    description: "Type a list and a size to compare chunks() with windows(), switch windows() to \"allow-partial\", watch a moving average built from the windows, and see how many values includes() reads before it stops and what join() does with null and undefined, using each native method where the browser has it and a clearly labelled fallback where it doesn't.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "dynamic-code-brand-checks-trusted-types",
    title: "Trusted Types and eval() Brand Check Playground",
    description: "Choose a snippet, how it reaches eval() or new Function() (plain string, TrustedScript or look-alike object) and which protections are on, then follow the brand check, default policy and script-src steps in a readout, with real checks of your browser's Trusted Types support.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-open-pseudo-class",
    title: "Styling Details, Dialog and Select with :open",
    description: "Open an exclusive <details> accordion, a modal or non-modal <dialog> and a <select>, all styled through :open with turning arrows, a ::details-content fade and a @starting-style dialog entrance, while a readout lists which elements currently match :open (and :modal) via element.matches().",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "iterator-zip-zipkeyed",
    title: "Iterator.zip Playground",
    description: "Edit up to three lists, switch between the shortest, longest and strict modes, set padding, and watch Iterator.zip() and Iterator.zipKeyed() line values up. Strict mode shows the steps that matched, then the TypeError.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-alpha-function",
    title: "alpha() Playground",
    description: "Pick a colour and an alpha, then compare alpha() with color-mix() and rgb(from ...) on a chequered backdrop.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "light-dark-images",
    title: "light-dark() Images",
    description: "Switch between Light, Dark and System and watch a hero's day or night scene, a logo file and a sun or moon icon mask swap from single light-dark() declarations, with no external requests.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-revert-rule",
    title: "revert-rule Keyword Playground",
    description: "Choose unset, initial, revert, revert-layer or revert-rule for the last rule in a layered cascade stack and read the computed font-weight back with getComputedStyle(), with all five keywords compared side by side.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-anchor-positioning-guide",
    title: "Anchor Positioning Playground",
    description: "Drag an anchor around a stage and watch a tooltip follow it using position-area. Switch position-try-fallbacks to see it flip near the edges.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-anchored-container-queries",
    title: "Anchored Container Queries Playground",
    description: "Move a pin around a stage and watch its tooltip's arrow and colour follow each position-try fallback through @container anchored() rules in anchored.css, with the matched query read back.",
    template: "vanilla",
    entry: "/anchored.css"
  },
  {
    slug: "css-mixins-mixin-apply",
    title: "CSS Mixins Playground",
    description: "Style two buttons with one @mixin, change its arguments and pass a contents block, with the expanded CSS running wherever native mixins aren't supported.",
    template: "vanilla",
    entry: "/mixins.css"
  },
  {
    slug: "html-interest-invokers",
    title: "Interest Invokers Playground",
    description: "Hover or Tab to toolbar buttons and a link that point at popover=\"hint\" targets with interestfor, change interest-delay, cancel the interest event and watch the events arrive.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-gap-decorations",
    title: "Gap Decorations Playground",
    description: "Switch a board between grid and flex and change rule-break, rule-visibility-items and the junction inset in gaps.css, with the computed values read back alongside.",
    template: "vanilla",
    entry: "/gaps.css"
  },
  {
    slug: "html-invoker-commands",
    title: "Invoker Commands Playground",
    description: "Open and close a dialog and a popover with commandfor and command alone, guard request-close against unsaved changes and drive a compass with custom --rotate commands, with every command event logged.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-custom-highlight-api",
    title: "Custom Highlight API Playground",
    description: "Search an article and watch every match painted by ::highlight(search-results), with the current match on top via a higher-priority ::highlight(search-current). Step through matches, toggle case sensitivity, edit the text to see the StaticRanges rebuilt, and confirm that no <mark> element is ever added.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-stretch-keyword",
    title: "Stretch Keyword Playground",
    description: "Compare width: 100% with width: stretch in sizing.css as margins, padding, border and box-sizing change, across block, inline-block, flex and grid layouts, with measured widths alongside.",
    template: "vanilla",
    entry: "/sizing.css"
  },
  {
    slug: "css-contrast-color",
    title: "contrast-color() Text on Any Background",
    description: "Pick any background colour and see the white or black text contrast-color() returns on a preview, button, badge and tag, with the WCAG 2 ratio against white and against black worked out in JavaScript, a flag when the browser's choice differs from WCAG 2, and a swatch grid of light, dark and mid-tone colours.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "array-fromasync-async-iterables",
    title: "Collecting a Paginated API with Array.fromAsync()",
    description: "Collect three pages from an async iterable into one array, make page 2 fail to see the earlier pages discarded, and compare one-at-a-time requests with Promise.all().",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-starting-style-dialogs-and-discrete-animations",
    title: "Dialog & Popover Entry/Exit Playground",
    description: "Open and close a native <dialog> and a popover with @starting-style and transition-behavior: allow-discrete — toggle either one off to watch the animation break.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-starting-style-entry-animations",
    title: "Entry Animation Pattern Playground",
    description: "Add cards, toasts, and accordion items on the fly — toggle @starting-style on and off to feel the difference between a real transition and an instant pop-in.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "set-methods-union-intersection",
    title: "Set Methods Playground",
    description: "Tick the roles you hold and the roles a page requires, then run any of the seven native Set methods on them, with a plain-English reading of each result and an array fallback where the methods are missing.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "shape-function-clip-path",
    title: "Responsive Speech Bubble with shape()",
    description: "A speech bubble with rounded corners and a curved tail drawn with shape(), resizing and moving its tail with two sliders, beside a pixel-based path() that can't.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "native-css-carousel-scroll-markers",
    title: "Carousel Dots and Arrows in Pure CSS",
    description: "A scroll-snap carousel whose dots and previous and next arrows are generated by ::scroll-marker and ::scroll-button(), with the current slide tracked by :target-current.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "interpolate-size-auto-animations",
    title: "An Animated <details> Accordion with interpolate-size",
    description: "An exclusive <details name=\"faq\"> accordion whose ::details-content animates block-size between 0 and auto, with no JavaScript. Toggle interpolate-size to compare snapping with animating.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "field-sizing-content-textarea",
    title: "Auto-Growing Textareas with field-sizing",
    description: "Type past the edge of two textareas to compare field-sizing: content with a fixed size, and toggle the min and max limits and resize to see how each changes the growth.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-custom-functions-at-function",
    title: "One Spacing Scale, One @function",
    description: "Every padding, gap and margin comes from one --space() function. Drag the slider to change --unit on the root, or override it on one card to see each call read --unit from the element it's used on.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-cascade-layers",
    title: "Cascade Layers Specificity War",
    description: "Assign four real CSS rules of different specificity to declared layers, reorder the layers, and toggle !important per rule — a live stylesheet lets a real browser decide the winner while a readout explains exactly why.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "colored-text-overflow-ellipsis",
    title: "Coloured Ellipsis Playground",
    description: "Colour a native text-overflow ellipsis separately from its text, resize the cards to see which titles truncate, clamp them to two lines, and see a flex item without min-inline-size: 0 refuse to shrink.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-customizable-select",
    title: "Customisable select Playground",
    description: "A real <select> whose options hold colour swatches, styled with appearance: base-select, ::picker(select), ::picker-icon, ::checkmark and <selectedcontent>, with toggles to compare it against the classic select and to animate the picker open and closed.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "typed-custom-properties-at-property",
    title: "@property Playground",
    description: "Three demos of registered custom properties: a conic-gradient ring that sweeps round beside an unregistered one that jumps, a progress ring and counter driven by one animated <integer>, and a registered <color> falling back to its initial value on input that breaks an unregistered property.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-typed-attr",
    title: "Typed attr() Playground",
    description: "A progress bar, colour tag, grid and dial styled entirely from their own HTML attributes with typed attr() — read as a percentage, <color>, <integer> and <angle> — where the controls only edit attributes and an invalid colour shows the fallback.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-attr-content-tooltips",
    title: "attr() Tooltips Playground",
    description: "Hover over or Tab to any icon button: its tooltip text comes from an HTML attribute via content: attr(). Switch the source between data-tooltip and aria-label, flip tooltips above or below, and see how overflow: hidden clips them.",
    template: "vanilla",
    entry: "/index.html",
  },
  {
    slug: "container-queries-deep-dive",
    title: "Container Queries Playground",
    description: "Drag a container past a breakpoint while its title scales in cqi, retarget a named @container query between two nested containers, and flip a --theme custom property to trigger a live style query.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-corner-shape",
    title: "corner-shape Playground",
    description: "Shape one bordered, shadowed card with every corner-shape keyword or a superellipse() value, change its border-radius and morph it on hover, then browse squircles, bevels, scoops and notches doing real UI jobs.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "accent-color-native-controls",
    title: "Theming Native Controls with accent-color",
    description: "Every native control accent-color themes — checkbox, indeterminate checkbox, radio, switch, range slider, and determinate and indeterminate progress — shown beside its browser default, re-themed live from one colour picker, plus a <meter> to show what the property leaves alone.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-z-index-stacking-contexts",
    title: "z-index and Stacking Contexts Playground",
    description: "Three tabs of real HTML and CSS: free a z-index: 9999 tooltip trapped inside its card, watch where a z-index: -1 decoration lands as its parent gains a stacking context, and keep mix-blend-mode inside a group with isolation: isolate — each with a readout explaining what the browser painted and the CSS for exactly that state.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "html5-canvas",
    title: "HTML5 Canvas Playground",
    description: "Dozens of particles react to your mouse or finger in real time, or switch to a hand-rolled 3D scene — drag to spin a cube, pyramid, or octahedron and tune perspective, rotation speed, and wireframe mode live.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "sibling-index-count-functions",
    title: "Staggered Animation with sibling-index()",
    description: "A list whose items fade in one after another, with every delay calculated in CSS by sibling-index() — switch between a fixed 80ms step and a fixed 600ms total via sibling-count(), add or remove items to see the stagger recalculate live, and check whether your browser supports the functions or is using the all-at-once fallback.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "modern-css-reset",
    title: "Modern CSS Reset — Before/After",
    description: "Toggle a modern CSS reset on a sample page with a long heading, a long URL, a list, an oversized graphic, and a form field to see exactly what each rule changes against raw browser defaults.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-gradient-borders",
    title: "Gradient Border Playground",
    description: "Switch between linear and conic gradient borders, tune thickness, direction, and colors, and toggle animation — a background-position pan for linear, an @property spin for conic — with the generated CSS updating live.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-if-conditional-values",
    title: "Conditional CSS Values with if()",
    description: "A priority badge whose color is chosen entirely by if(style(--priority: ...)) in the stylesheet — pick a priority, or None to see the else branch, while a readout shows the live --priority value and whether your browser supports if() or is using the plain-gray fallback.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-gradient-text",
    title: "Gradient Text Playground",
    description: "Switch between linear, animated, and stroke gradient text, tune the angle and colors live, and toggle the multi-line wrap fix to see box-decoration-break in action.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-keyframe-steps",
    title: "Per-Keyframe steps() Playground",
    description: "A box eases through its first half, then ticks through the second — set via animation-timing-function inside a single @keyframes block instead of on the whole animation.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-sprite-sheet-animation",
    title: "Sprite Sheet Walk Cycle Playground",
    description: "A canvas-generated alien sprite sheet, stepped frame-by-frame with steps() against background-position — tune frame count, jump term, and cycle time live.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-step-based-progress-bar",
    title: "Step-based Progress Bar Playground",
    description: "A width transition run through steps() instead of easing — tune chunk count, jump term, and duration to see the loader fill in discrete jumps.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-digital-clock-second-hand",
    title: "Ticking Clock Second Hand Playground",
    description: "A second hand that ticks via steps() instead of sweeping via linear — tune ticks per revolution and revolution time to compare the two.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-step-timing-function",
    title: "CSS steps() Playground",
    description: "Compare a linear move against a stepped one live — tune step count, jump term, and duration to feel the difference.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-typewriter-effect",
    title: "CSS Typewriter Effect Playground",
    description: "A width reveal ticked out by steps(n, end) — one step per character — paired with a step-end blinking cursor. Swap the phrase and duration to see the step count recalculate live.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "will-change-property",
    title: "will-change Playground",
    description: "Pick a strategy — no hint, toggle before/after, or always on — and move a box, while the log shows the box's real, live will-change value at every step.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "promise-combinator-playground",
    title: "Promise Combinator Playground",
    description: "Three simulated tasks with adjustable delays and pass/fail switches — pick Promise.all, allSettled, race, or any and watch how each settles, plus which tasks keep running after it does.",
    template: "react-ts",
    entry: "/App.tsx"
  },
  {
    slug: "mastering-js-observers",
    title: "JavaScript Observers Playground",
    description: "Watch MutationObserver, IntersectionObserver, and ResizeObserver fire live — mutate the DOM, scroll targets into view, and resize a box while the console logs every callback.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "dynamic-viewport-height-units",
    title: "Dynamic Viewport Height Units Playground",
    description: "Toggle a simulated mobile address bar to see lvh and svh stay constant while dvh alone tracks the actual visible height live.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "dynamic-viewport-width-units",
    title: "Full-Bleed Breakout Playground",
    description: "Toggle a banner between a centered column and a true edge-to-edge full-bleed breakout using width: 100dvw, and watch the measured widths update live as you resize.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "dynamic-viewport-inline-block-units",
    title: "vi / vb Axis Swap Playground",
    description: "Toggle the root's writing-mode and watch two bars sized with real vi/vb values swap which physical dimension, width or height, they actually track.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "min-max-clamp-functions",
    title: "min() / max() / clamp() Playground",
    description: "Resize the frame and watch three common patterns resolve differently, live: a min(90%, 60ch) readable measure, a max(1rem, 4%) safe inset, and a clamp(200px, 50%, 500px) bounded card width.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "env-safe-area-insets",
    title: "env() Safe Area Playground",
    description: "Toggle a simulated notch and home indicator to see safe-area-inset padding move header and CTA content clear of them.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "fluid-typography-and-spacing",
    title: "Fluid Type & Spacing with clamp()",
    description: "Drag the width slider to resize the frame like a viewport, and flip between Fluid and Stepped mode to see clamp()'s smooth scaling next to fixed-breakpoint jumps for the same heading, body text, padding, and gap.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "light-dark-color-scheme",
    title: "light-dark()",
    description: "Toggle color-scheme on a panel and watch every light-dark() value re-resolve instantly — background, text, and border, from one declaration each.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "mastering-css-gradients",
    title: "CSS Gradients Playground",
    description: "Switch between linear, radial, conic, and repeating gradients, stack a live glassmorphism card, and preview all three animated gradient techniques from the post.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-scroll-driven-animations",
    title: "Scroll-Driven Animations Playground",
    description: "A scroll()-timeline progress bar and a view()-timeline reveal — tune animation-range live to see how each named range (entry, cover, contain) times the animation against scroll position.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-keyframes-guide",
    title: "CSS Keyframes Playground",
    description: "Tune duration, delay, timing function, iteration count, direction, and fill mode live against a multi-step @keyframes animation.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-transitions-guide",
    title: "CSS Transitions Playground",
    description: "Tune duration, delay, and timing function (preset, cubic-bezier, or steps) live against a transform + background-color transition.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "css-logical-properties",
    title: "Logical vs Physical Properties",
    description: "Flip direction and writing mode to see a logical-property card adapt while its physical-property twin stays put.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "holy-grail-layout",
    title: "Holy Grail Layout",
    description: "Header, two sidebars, main content, and footer — CSS Grid template areas with a responsive mobile stack.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "todo-list",
    title: "Todo List",
    description: "Add, toggle, and remove todos — TypeScript generics, useState with arrays.",
    template: "react-ts",
    entry: "/App.tsx"
  },
  {
    slug: "counter-app",
    title: "React Counter",
    description: "Increment, decrement, and reset a counter — useState fundamentals.",
    template: "react-ts",
    entry: "/App.tsx"
  },
  {
    slug: "async-retry-exponential-backoff",
    title: "Exponential Backoff Retry",
    description: "Simulates a flaky API call retried with doubling, capped delays — watch each attempt in the console.",
    template: "react-ts",
    entry: "/App.tsx"
  },
  {
    slug: "exponential-backoff-with-jitter",
    title: "Jitter vs. No Jitter",
    description: "Six concurrent clients retry a failing request — toggle Full Jitter to see retries scatter instead of stacking.",
    template: "react-ts",
    entry: "/App.tsx"
  },
  {
    slug: "responsive-css-grid-layouts",
    title: "Responsive Grid Playground",
    description: "Shrink the container and drop the card count live to see auto-fit collapse empty tracks while auto-fill keeps reserving space for them, then tune a @container breakpoint to watch a card reflow based on its own width.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "mastering-css-grid",
    title: "Grid Alignment, Spanning & Template Areas Playground",
    description: "Set container-level justify-items/align-items (or the place-items/place-self shorthand), span and self-align a hero item, raise the item count past the explicit grid to watch implicit tracks appear, distribute fixed-size tracks with justify-content/align-content, and switch to the Template Areas tab to swap between named-region layout presets.",
    template: "vanilla",
    entry: "/index.html"
  },
  {
    slug: "getting-started-with-css-grid",
    title: "CSS Grid Track Builder",
    description: "Tune column count, row height, gap, and item count live to see grid-template-columns and grid-auto-rows reflow the grid.",
    template: "vanilla",
    entry: "/index.html"
  }
];

// Looks up a sandbox's registry entry by slug.
export function getSandboxBySlug(slug: string): SandboxMeta | undefined {
  return sandboxes.find((s) => s.slug === slug);
}
