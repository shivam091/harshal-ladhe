import { createContentLookup, type ContentEntry } from "@/data/content";

// Aliased so tutorial code reads in its own terms while sharing the common content shape.
export type Tutorial = ContentEntry;

/*
  Each entry needs a matching app/(site)/(internal)/(tutorial)/tutorial/<slug>/page.mdx.
  Dates are deliberately absent — they come from git history at build time.
  Keep it oldest-first (append new tutorials), since prev/next nav follows array order.
*/
export const tutorials: Tutorial[] = [
  {
    slug: "holy-grail-layout",
    title: "The Holy Grail Layout (Grid Edition)",
    excerpt: "A responsive Holy Grail layout built with CSS Grid and grid-template-areas — no floats, no hacks.",
    description: "Build the classic Holy Grail layout using modern CSS Grid — a clean, responsive header, sidebars, main content, and footer without floats or layout hacks.",
    category: ["CSS"],
    tags: ["css", "css-grid", "layout", "responsive-design", "web-design", "holy-grail-layout"],
    image: {
      path: "/assets/img/goodies/tutorials/holy-grail-layout/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Diagram showing a webpage layout with header, footer, two sidebars, and a center content area.",
      caption: "The classic header, footer, two sidebars and centre column, built with Grid."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-19", change: "Added cross-reference to tutorial 'Dynamic Viewport Height Units'" },
      { date: "2026-07-27", change: "Initial publication" }
    ]
  },
  {
    slug: "async-retry-exponential-backoff",
    title: "Exponential Backoff Retry Utility",
    excerpt: "Retry async operations with exponential backoff and caps.",
    description: "A production-ready recursive utility to retry failed asynchronous operations with a configurable delay that doubles and caps to prevent infinite wait times.",
    category: ["JavaScript"],
    tags: ["javascript", "async-retry", "backoff", "promises", "error-handling", "resilience", "nodejs", "async-await", "api-calls", "clean-code"],
    image: {
      path: "/assets/img/goodies/tutorials/async-retry-exponential-backoff/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Illustration of exponential retry logic showing a circular retry loop, increasing delays, and a digital countdown timer.",
      caption: "A retry loop waiting a little longer after each failed attempt."
    },
    link: {
      label: "Read the full post: Mastering Asynchronous JavaScript",
      href: "/post/javascript/mastering-async-javascript"
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-12", change: "Added cross-reference to post 'Mastering Asynchronous JavaScript: Callbacks, Promises, and Async/Await'" },
      { date: "2026-08-05", change: "Initial publication with Options Object and Max Delay support." }
    ]
  },
  {
    slug: "exponential-backoff-with-jitter",
    title: "Exponential Backoff with Jitter",
    excerpt: "Prevent server traffic spikes using random retry jitter.",
    description: "Enhance your retry logic with 'Full Jitter' to decohere client requests and protect your infrastructure during recovery.",
    category: ["JavaScript"],
    tags: ["javascript", "jitter", "thundering-herd", "backoff", "distributed-systems", "scalability", "architecture", "reliability"],
    image: {
      path: "/assets/img/goodies/tutorials/exponential-backoff-with-jitter/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Visualization of exponential backoff with jitter, showing randomized retry intervals over time to prevent synchronized retries.",
      caption: "Randomised retry intervals spreading clients apart so they never retry in sync."
    },
    link: {
      label: "Read the full post: Mastering Asynchronous JavaScript",
      href: "/post/javascript/mastering-async-javascript"
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-12", change: "Added cross-reference to post 'Mastering Asynchronous JavaScript: Callbacks, Promises, and Async/Await'" },
      { date: "2026-08-05", change: "Initial publication with Full Jitter implementation." }
    ]
  },
  {
    slug: "light-dark-color-scheme",
    title: "One-Line Theme-Aware Colors with `light-dark()`",
    excerpt: "A single declaration per color, resolved automatically for both light and dark mode.",
    description: "The light-dark() CSS function collapses a light value and a dark value into one declaration, resolved by color-scheme — no duplicate custom properties, no @media (prefers-color-scheme) block per themed property.",
    category: ["CSS"],
    tags: ["css", "light-dark", "color-scheme", "dark-mode", "theming", "modern-css", "design-tokens"],
    image: {
      path: "/assets/img/goodies/tutorials/light-dark-color-scheme/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "One-Line Theme-Aware Colors with light-dark() cover showing light and dark mode interfaces, CSS code, and automatic theme switching.",
      caption: "One colour declaration switching between light and dark themes automatically."
    },
    changelog: [
      { date: "2026-12-20", change: "Added cross-reference to tutorial 'Swap Images by Theme with `light-dark()`'" },
      { date: "2026-12-12", change: "Added cross-reference to tutorial 'Building Colour Palettes with CSS Relative Colour Syntax'" },
      { date: "2026-11-15", change: "Added cross-reference to tutorial '`contrast-color()`: Automatic Readable Text on Any Background'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-08", change: "Added cross-reference to tutorial 'Theming Native Controls with `accent-color`'" },
      { date: "2026-09-08", change: "Initial publication." }
    ]
  },
  {
    slug: "env-safe-area-insets",
    title: "Padding Around the Notch with `env()`",
    excerpt: "Pad fixed UI around notches with env().",
    description: "The env() CSS function reads environment variables the browser defines outside your stylesheet — most commonly the four safe-area-inset-* values — letting fixed/sticky content pad itself around a device's notch, home indicator, or rounded corners without hardcoding per-device pixel values.",
    category: ["CSS"],
    tags: ["css", "env", "safe-area-inset", "notch", "viewport-fit", "responsive-design", "modern-css", "mobile-web"],
    image: {
      path: "/assets/img/goodies/tutorials/env-safe-area-insets/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Padding Around the Notch with env() cover showing a smartphone notch and home indicator with CSS safe-area-inset code.",
      caption: "Content padded clear of a phone's notch and home indicator."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-10", change: "Initial publication." }
    ]
  },
  {
    slug: "min-max-clamp-functions",
    title: "`min()`, `max()`, and `clamp()` — CSS's Value-Bounding Functions",
    excerpt: "Three comparison functions that pick a value from a rule, without a single media query.",
    description: "min(), max(), and clamp() pick the smallest, largest, or a bounded value from a list of CSS expressions at the point of use, replacing media-query-driven overrides for readable measures, safe-area-aware insets, and bounded widths with one declaration each.",
    category: ["CSS"],
    tags: ["css", "clamp", "min-max", "responsive-design", "css-functions", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/min-max-clamp-functions/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "min(), max(), and clamp() CSS infographic showing value comparison, responsive sizing, safe-area insets, and CSS code without media queries.",
      caption: "Values bounded by min(), max() and clamp(), with no media queries needed."
    },
    changelog: [
      { date: "2027-01-01", change: "Added cross-reference to tutorial 'Responsive Images and Video Embeds with CSS `aspect-ratio`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'CSS Custom Functions with `@function`: Reusable Logic Without Sass'" },
      { date: "2026-09-10", change: "Initial publication." }
    ]
  },
  {
    slug: "fluid-typography-and-spacing",
    title: "Fluid Typography and Spacing with `clamp()`",
    excerpt: "One clamp() declaration scales type, padding, and gaps smoothly — no breakpoint ladder.",
    description: "clamp(min, preferred, max) — with a preferred value built from rem plus a viewport or container-relative unit — scales font-size, padding, and gaps continuously between a floor and ceiling instead of jumping at fixed breakpoints, replacing a media-query ladder with one line per property.",
    category: ["CSS"],
    tags: ["css", "fluid-typography", "clamp", "responsive-design", "container-queries", "container-units", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/fluid-typography-and-spacing/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "HD colorful infographic titled “Fluid Typography and Spacing with clamp()”, showing responsive mobile, tablet, and desktop layouts, a CSS clamp() code example, and visual explanations of fluid type, spacing, radii, container units, and accessibility.",
      caption: "Type and spacing scaling smoothly from phone to tablet to desktop."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'CSS Custom Functions with `@function`: Reusable Logic Without Sass'" },
      { date: "2026-10-18", change: "Added tag 'container-units'" },
      { date: "2026-10-18", change: "Added cross-reference to post 'CSS Container Queries Deep Dive: Named Containers, `cqi` Units, and Style Queries'" },
      { date: "2026-09-10", change: "Initial publication." }
    ]
  },
  {
    slug: "will-change-property",
    title: "Hinting Layer Promotion with `will-change`",
    excerpt: "Tell the browser what's about to change, before it changes — then take the hint back.",
    description: "will-change hints to the browser that a property is about to change, letting it promote an element to its own compositor layer ahead of time instead of during the first frame of a transition. A live sandbox compares no hint, always-on, and the recommended toggle-before/after pattern against the element's real, live will-change value.",
    category: ["CSS"],
    tags: ["css", "will-change", "performance", "gpu-acceleration", "transition", "animation"],
    image: {
      path: "/assets/img/goodies/tutorials/will-change-property/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "A modern dark-themed illustration explaining CSS will-change, showing layer promotion with smooth animation, a CSS code example, performance tips, and a comparison between animation with and without will-change.",
      caption: "An element promoted to its own layer for smoother animation."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-08", change: "Added cross-reference to post 'Mastering CSS z-index: Stacking Contexts, isolation, and Layering Bugs'" },
      { date: "2026-09-13", change: "Initial publication." }
    ]
  },
  {
    slug: "dynamic-viewport-height-units",
    title: "Dynamic Viewport Height Units: `dvh`, `svh`, and `lvh`",
    excerpt: "Tracks the mobile address bar's actual visible height live.",
    description: "100vh has always meant the LARGEST possible viewport on mobile, so content sits behind the address bar until it's scrolled away. svh assumes the smallest viewport, lvh assumes the largest, and dvh is the only one of the three that tracks the browser chrome's actual current state, live.",
    category: ["CSS"],
    tags: ["css", "viewport-units", "dvh", "responsive-design", "mobile", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/dynamic-viewport-height-units/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Dynamic viewport units (dvh, svh, and lvh) illustrated on three mobile screens, showing how each unit represents the dynamic, small, and large viewport heights.",
      caption: "Small, large and dynamic viewport heights as mobile browser bars show and hide."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-19", change: "Initial publication." }
    ]
  },
  {
    slug: "dynamic-viewport-width-units",
    title: "Dynamic Viewport Width Units: `dvw`, `svw`, and `lvw`",
    excerpt: "Width-axis siblings of dvh/svh/lvh, useful for full-bleed breakouts.",
    description: "dvw, svw, and lvw mirror dvh/svh/lvh onto the width axis, but the browser chrome that makes dvh diverge from vh is a vertical UI element — so on virtually every current browser, all four width units render identically. Where they actually earn their place is different: full-bleed breakouts and edge-to-edge mobile carousels, not a live-resizing address bar.",
    category: ["CSS"],
    tags: ["css", "viewport-units", "dvw", "full-bleed", "responsive-design", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/dynamic-viewport-width-units/cover.webp",
      width: 1672,
      height: 941,
      type: "image/webp",
      alt: "Dynamic viewport width units (dvw, svw, and lvw) illustrated with three mobile screens, showing large, small, and dynamic viewport widths, with a CSS example demonstrating a full-bleed section.",
      caption: "Small, large and dynamic viewport widths behind a full-bleed section."
    },
    changelog: [
      { date: "2026-11-02", change: "Added cross-reference to tutorial 'Pure CSS Carousels with `::scroll-marker` and `::scroll-button()`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-19", change: "Initial publication." }
    ]
  },
  {
    slug: "dynamic-viewport-inline-block-units",
    title: "Viewport Inline & Block Units: `vi` and `vb`",
    excerpt: "Viewport units that follow text flow, not fixed axes.",
    description: "vi and vb behave like vw and vh in the default horizontal-tb writing mode, but unlike vw/vh they aren't tied to a fixed screen direction — switch to a vertical writing mode and the two swap, with vi tracking height and vb tracking width. They also resolve against the root element's writing-mode specifically, never a locally-scoped one, which is the detail most likely to trip someone up.",
    category: ["CSS"],
    tags: ["css", "viewport-units", "logical-properties", "writing-modes", "i18n", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/dynamic-viewport-inline-block-units/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "HD cover illustration for ‘Viewport Inline & Block Units: vi and vb’, showing CSS vi and vb viewport units adapting between horizontal and vertical writing modes, with logical inline and block axes highlighted.",
      caption: "vi and vb units following the inline and block axes across writing modes."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-19", change: "Initial publication." }
    ]
  },
  {
    slug: "css-if-conditional-values",
    title: "Conditional CSS Values with the `if()` Function",
    excerpt: "Swap CSS values by media, supports, or style conditions.",
    description: "The if() function picks between several values inside one CSS declaration based on a media(), supports(), or style() condition — collapsing what used to require duplicating an entire rule under @media/@supports, or a JS class toggle, into one line, with a fallback for browsers that don't support it yet.",
    category: ["CSS"],
    tags: ["css", "if-function", "conditional-css", "css-custom-properties", "css-functions", "media-queries", "progressive-enhancement", "browser-support", "css-2025", "style-queries"],
    image: {
      path: "/assets/img/goodies/tutorials/css-if-conditional-values/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "A priority badge changing color based on a custom property, driven entirely by an if(style(...)) conditional value in the stylesheet.",
      caption: "A priority badge changing colour from a single if() value."
    },
    changelog: [
      { date: "2026-12-21", change: "Added cross-reference to tutorial 'CSS `revert-rule`: Roll Back One Rule, Not the Whole Layer'" },
      { date: "2026-12-07", change: "Added cross-reference to tutorial 'Container Style Queries with `@container style()`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'CSS Custom Functions with `@function`: Reusable Logic Without Sass'" },
      { date: "2026-10-25", change: "Added cross-reference to tutorial 'HTML Attributes as Real CSS Values with Typed `attr()`'" },
      { date: "2026-10-18", change: "Added tag 'style-queries'" },
      { date: "2026-10-18", change: "Added cross-reference to post 'CSS Container Queries Deep Dive: Named Containers, `cqi` Units, and Style Queries'" },
      { date: "2026-09-27", change: "Initial publication." }
    ]
  },
  {
    slug: "modern-css-reset",
    title: "A Modern CSS Reset, Explained Rule by Rule",
    excerpt: "A small, modern reset, and the reason behind every line.",
    description: "A compact modern CSS reset, explained rule by rule: border-box sizing, margin removal, keyword animations with interpolate-size, readable line-height, block-level media, form controls that inherit your font, overflow-wrap and text-wrap for better line breaks, and an isolated stacking context — plus optional extras and the edge cases to watch for.",
    category: ["CSS"],
    tags: ["css", "css-reset", "box-sizing", "interpolate-size", "text-wrap", "modern-css", "best-practices", "accessibility"],
    image: {
      path: "/assets/img/goodies/tutorials/modern-css-reset/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "A modern CSS reset tutorial cover showing a “Before” browser layout with default styles and an “After Reset” layout with clean, consistent styling, alongside CSS code and visual highlights for box sizing, margin removal, typography, media and form controls, transitions, and stacking contexts.",
      caption: "A page before and after a modern reset smooths out browser defaults."
    },
    changelog: [
      { date: "2027-01-01", change: "Added cross-reference to tutorial 'Responsive Images and Video Embeds with CSS `aspect-ratio`'" },
      { date: "2026-12-25", change: "Added cross-reference to tutorial 'The CSS `stretch` Keyword: Fill Available Space Without `width: 100%`'" },
      { date: "2026-12-21", change: "Added cross-reference to tutorial 'CSS `revert-rule`: Roll Back One Rule, Not the Whole Layer'" },
      { date: "2026-11-02", change: "Added cross-reference to tutorial 'Animating `height: auto` in CSS with `interpolate-size`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'Auto-Growing Textareas with CSS `field-sizing: content`'" },
      { date: "2026-10-31", change: "Added cross-reference to post 'CSS Cascade Layers (`@layer`): End Specificity Wars in Large Codebases'" },
      { date: "2026-10-08", change: "Added cross-reference to tutorial 'Theming Native Controls with `accent-color`'" },
      { date: "2026-10-08", change: "Added cross-reference to post 'Mastering CSS z-index: Stacking Contexts, isolation, and Layering Bugs'" },
      { date: "2026-09-30", change: "Initial publication." }
    ]
  },
  {
    slug: "sibling-index-count-functions",
    title: "CSS-Only Staggered Animations with `sibling-index()` and `sibling-count()`",
    excerpt: "Stagger animations from each element's own position, without JavaScript.",
    description: "sibling-index() and sibling-count() give an element its own 1-based position and its sibling total directly inside calc() — replacing the JavaScript loop that sets a --i custom property, with fixed-step and fixed-total staggers, index-driven colours and rotations, fallbacks, and reduced-motion handling.",
    category: ["CSS"],
    tags: ["css", "sibling-index", "sibling-count", "tree-counting-functions", "staggered-animation", "animation-delay", "css-animation", "css-functions", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/sibling-index-count-functions/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS-only staggered animation concept showing a list of elements with progressively delayed motion, illustrating sibling-index() and sibling-count() for position-based animation timing without JavaScript.",
      caption: "List items animating in one after another, timed by their position alone."
    },
    changelog: [
      { date: "2026-12-11", change: "Added cross-reference to tutorial 'Random Values in CSS with the `random()` Function'" },
      { date: "2026-11-10", change: "Added cross-reference to post 'What's New in CSS in 2026: What You Can Use Now'" },
      { date: "2026-11-10", change: "Updated browser support for `sibling-index()` and `sibling-count()`" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-25", change: "Added cross-reference to tutorial 'HTML Attributes as Real CSS Values with Typed `attr()`'" },
      { date: "2026-10-08", change: "Added cross-reference to post 'Mastering CSS z-index: Stacking Contexts, isolation, and Layering Bugs'" },
      { date: "2026-10-02", change: "Initial publication." }
    ]
  },
  {
    slug: "accent-color-native-controls",
    title: "Theming Native Controls with `accent-color`",
    excerpt: "Theme native checkboxes, radios and sliders with one property.",
    description: "The accent-color property themes the checked and filled parts of native checkboxes, radio buttons, switches, range sliders and progress bars — including their indeterminate states — while keeping real browser controls with full native behaviour and accessibility, plus how it pairs with color-scheme and what it leaves alone.",
    category: ["CSS"],
    tags: ["css", "accent-color", "forms", "native-controls", "theming", "accessibility", "modern-css"],
    image: {
      path: "/assets/img/goodies/tutorials/accent-color-native-controls/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for “Theming Native Controls with accent-color”, showing a green-accented checkbox, radio button, switch, range slider and progress bar beside a row of accent colour swatches.",
      caption: "Native checkboxes, radios, sliders and progress bars recoloured with one property."
    },
    changelog: [
      { date: "2026-11-15", change: "Added cross-reference to tutorial '`contrast-color()`: Automatic Readable Text on Any Background'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'Auto-Growing Textareas with CSS `field-sizing: content`'" },
      { date: "2026-10-27", change: "Added cross-reference to tutorial 'Styling a `<select>` Dropdown with CSS `appearance: base-select`'" },
      { date: "2026-10-08", change: "Initial publication." }
    ]
  },
  {
    slug: "css-corner-shape",
    title: "Squircles, Bevels and Scoops with `corner-shape`",
    excerpt: "Shape corners into squircles, bevels, scoops and notches.",
    description: "The corner-shape property gives border-radius corners a shape — round, squircle, square, bevel, scoop, notch or any superellipse() — with borders, shadows and outlines that follow it, per-corner values, smooth animation, and an automatic rounded fallback in browsers without support.",
    category: ["CSS"],
    tags: ["css", "corner-shape", "border-radius", "shapes", "ui-design", "css-animation", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/css-corner-shape/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Vibrant CSS corner-shape tutorial cover showing a gradient squircle alongside colourful 3D examples of bevel, scoop, notch, round, and square corners, with a CSS code snippet and feature highlights on a blue-purple gradient background.",
      caption: "Squircle, bevel, scoop and notch corners shaped with corner-shape."
    },
    changelog: [
      { date: "2026-11-12", change: "Updated browser support for `corner-shape`" },
      { date: "2026-11-12", change: "Added cross-reference to post 'What's New in CSS in 2027: What to Expect'" },
      { date: "2026-11-04", change: "Added cross-reference to tutorial 'The CSS `shape()` Function: Responsive `clip-path` Shapes'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-17", change: "Initial publication." }
    ]
  },
  {
    slug: "css-attr-content-tooltips",
    title: "CSS-Only Tooltips with `attr()` and `content`",
    excerpt: "Styled, keyboard-friendly tooltips from one HTML attribute — no JavaScript.",
    description: "Build CSS-only tooltips that read their text from an HTML attribute with content: attr() — positioned with a ::after pseudo-element, given an arrow, revealed on hover and keyboard focus, flipped below the element and kept gentle under reduced motion — plus the accessibility limits and pitfalls to know before shipping one.",
    category: ["CSS"],
    tags: ["css", "tooltips", "attr", "pseudo-elements", "data-attributes", "focus-visible", "accessibility", "ui-components"],
    image: {
      path: "/assets/img/goodies/tutorials/css-attr-content-tooltips/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS-only tooltips using attr() and content, featuring a styled “Save changes” tooltip, HTML and CSS code examples, and keyboard-friendly accessibility highlights on a vibrant gradient background.",
      caption: "A tooltip whose text is read straight from an HTML attribute."
    },
    changelog: [
      { date: "2026-12-26", change: "Added cross-reference to tutorial 'CSS Anchored Container Queries: Flip Tooltip Arrows with `@container anchored()`'" },
      { date: "2026-12-24", change: "Added cross-reference to tutorial 'Interest Invokers in HTML: Hover Cards and Tooltips with `interestfor`'" },
      { date: "2026-12-21", change: "Added cross-reference to post 'CSS Anchor Positioning: Tooltips, Menus and Popovers Without JavaScript'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-31", change: "Added cross-reference to tutorial 'Colouring a CSS `text-overflow` Ellipsis Separately from Its Text'" },
      { date: "2026-10-25", change: "Initial publication." }
    ]
  },
  {
    slug: "css-typed-attr",
    title: "HTML Attributes as Real CSS Values with Typed `attr()`",
    excerpt: "Read HTML attributes as CSS colours, lengths and numbers.",
    description: "Typed attr() reads an HTML attribute as a real CSS value — type(<color>), type(<integer>), a unit like % or px, or raw-string — for any property on any element, not just text in content. Covers fallbacks for missing or invalid values, patterns for layout, transitions and view transitions, safe fallbacks in browsers without support, and when a custom property is the better choice.",
    category: ["CSS"],
    tags: ["css", "attr", "css-functions", "data-attributes", "custom-properties", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/css-typed-attr/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "A vibrant gradient cover illustrating typed CSS attr(), showing HTML attributes transforming into real CSS values such as colours, lengths, and numbers, with code snippets and colourful UI elements on a dark background.",
      caption: "HTML attributes turning into real CSS colours, lengths and numbers."
    },
    changelog: [
      { date: "2026-11-12", change: "Added cross-reference to post 'What's New in CSS in 2027: What to Expect'" },
      { date: "2026-11-11", change: "Updated browser support for typed `attr()`" },
      { date: "2026-11-11", change: "Added cross-reference to post 'Interop 2026 and CSS Snapshot 2026: What They Mean for CSS'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-26", change: "Added cross-reference to tutorial 'Animate and Type-Check CSS Variables with `@property`'" },
      { date: "2026-10-25", change: "Initial publication." }
    ]
  },
  {
    slug: "typed-custom-properties-at-property",
    title: "Animate and Type-Check CSS Variables with `@property`",
    excerpt: "Give CSS custom properties real types so they animate.",
    description: "Register CSS custom properties (CSS variables) with @property — a syntax, an inherits rule and an initial value — so they animate in transitions and keyframes, fall back safely on invalid values and always have a default. Covers rotating gradients, counting numbers and per-axis motion, CSS.registerProperty(), performance, browser fallbacks and common pitfalls.",
    category: ["CSS"],
    tags: ["css", "at-property", "custom-properties", "css-animation", "transition", "keyframes", "gradients", "houdini", "progressive-enhancement"],
    image: {
      path: "/assets/img/goodies/tutorials/typed-custom-properties-at-property/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS @property tutorial cover featuring animated gradient rings, typed custom property code, syntax examples, and smooth animation highlights.",
      caption: "Gradient rings animating smoothly through typed custom properties."
    },
    changelog: [
      { date: "2026-12-07", change: "Added cross-reference to tutorial 'Container Style Queries with `@container style()`'" },
      { date: "2026-11-09", change: "Added cross-reference to snippet 'SVG Circular Progress Ring with CSS Variables'" },
      { date: "2026-11-04", change: "Added cross-reference to tutorial 'The CSS `shape()` Function: Responsive `clip-path` Shapes'" },
      { date: "2026-11-02", change: "Added cross-reference to tutorial 'Animating `height: auto` in CSS with `interpolate-size`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Added cross-reference to tutorial 'CSS Custom Functions with `@function`: Reusable Logic Without Sass'" },
      { date: "2026-10-26", change: "Initial publication." }
    ]
  },
  {
    slug: "css-customizable-select",
    title: "Styling a `<select>` Dropdown with CSS `appearance: base-select`",
    excerpt: "Style a real select's dropdown, options and arrow.",
    description: "appearance: base-select opts a native <select> into a fully styleable mode — rich HTML in options, <selectedcontent> in the closed button, and ::picker(select), ::picker-icon and ::checkmark for the dropdown, arrow and tick — while keeping its keyboard support, accessibility and form behaviour, with a plain select as the fallback.",
    category: ["CSS"],
    tags: ["css", "customizable-select", "forms", "anchor-positioning", "accessibility", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/css-customizable-select/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS customizable select tutorial cover featuring a styled dropdown with color swatches, CSS and HTML code examples, keyboard accessibility, and vibrant green, yellow, and orange gradients.",
      caption: "A fully styled select dropdown with colour swatches, still keyboard accessible."
    },
    changelog: [
      { date: "2026-12-21", change: "Added cross-reference to post 'CSS Anchor Positioning: Tooltips, Menus and Popovers Without JavaScript'" },
      { date: "2026-11-19", change: "Added cross-reference to tutorial 'The `:open` Pseudo-Class for `<details>`, `<dialog>` and `<select>`'" },
      { date: "2026-11-12", change: "Updated browser support for `appearance: base-select`" },
      { date: "2026-11-12", change: "Added cross-reference to post 'What's New in CSS in 2027: What to Expect'" },
      { date: "2026-11-06", change: "Added cross-reference to post 'Animate Dialogs & Popovers with CSS `@starting-style`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-27", change: "Initial publication." }
    ]
  },
  {
    slug: "colored-text-overflow-ellipsis",
    title: "Colouring a CSS `text-overflow` Ellipsis Separately from Its Text",
    excerpt: "Give truncated text's ellipsis a colour of its own.",
    description: "Change the colour of a CSS text-overflow: ellipsis without faking it — the dots take their styles from the truncating container, so an inline span can colour the text separately. Covers the truncation basics, flex and grid items, multi-line line-clamp, detecting truncation in JavaScript, accessibility and common pitfalls.",
    category: ["CSS"],
    tags: ["css", "text-overflow", "text-truncation", "line-clamp", "typography", "flexbox", "accessibility"],
    image: {
      path: "/assets/img/goodies/tutorials/colored-text-overflow-ellipsis/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Colourful CSS tutorial cover showing how to style text-overflow ellipses separately from text, with code examples, orange ellipsis dots, and vibrant gradient backgrounds.",
      caption: "A truncated line whose ellipsis is coloured apart from its text."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-31", change: "Initial publication." }
    ]
  },
  {
    slug: "css-custom-functions-at-function",
    title: "CSS Custom Functions with `@function`: Reusable Logic Without Sass",
    excerpt: "Native, reusable CSS functions with parameters — no Sass needed.",
    description: "Define native CSS custom functions with @function: typed parameters, defaults, fallbacks for older browsers, how they differ from Sass, and when to use them.",
    category: ["CSS"],
    tags: ["css", "at-function", "css-functions", "custom-properties", "scss", "design-tokens", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/css-custom-functions-at-function/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Multiple card components sharing one --space() @function-defined spacing scale, all updating together as a base-unit slider is dragged.",
      caption: "Cards sharing one spacing scale defined with a CSS @function."
    },
    changelog: [
      { date: "2026-12-22", change: "Updated the status of CSS mixins, with a cross-reference to tutorial 'Native CSS Mixins with `@mixin` and `@apply`: An Early Look'" },
      { date: "2026-11-12", change: "Updated browser support for `@function`" },
      { date: "2026-11-12", change: "Added cross-reference to post 'What's New in CSS in 2027: What to Expect'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Initial publication." }
    ]
  },
  {
    slug: "field-sizing-content-textarea",
    title: "Auto-Growing Textareas with CSS `field-sizing: content`",
    excerpt: "Auto-grow textareas with one line of CSS, no JavaScript.",
    description: "Make a textarea grow and shrink with its text using CSS field-sizing: content: no scrollHeight JavaScript, plus size limits, fallbacks and browser support.",
    category: ["CSS"],
    tags: ["css", "field-sizing", "forms", "native-controls", "progressive-enhancement", "accessibility", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/field-sizing-content-textarea/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover graphic for auto-growing textareas with CSS field-sizing: content, comparing a growing and a fixed textarea.",
      caption: "A textarea growing with its content beside a fixed-height one."
    },
    changelog: [
      { date: "2026-11-10", change: "Added cross-reference to post 'What's New in CSS in 2026: What You Can Use Now'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-11-01", change: "Initial publication." }
    ]
  },
  {
    slug: "interpolate-size-auto-animations",
    title: "Animating `height: auto` in CSS with `interpolate-size`",
    excerpt: "Animate height to auto in pure CSS, no JavaScript.",
    description: "Animate height: auto in CSS with interpolate-size and calc-size(): smooth accordions and details panels without JavaScript, plus fallbacks and reduced motion.",
    category: ["Animations"],
    tags: ["css", "interpolate-size", "transition", "css-animation", "ui-components", "accessibility", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/interpolate-size-auto-animations/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover graphic for animating height auto in CSS with interpolate-size, showing a 3D accordion opening and a snap versus smooth chart.",
      caption: "An accordion opening smoothly to its natural height, rather than snapping."
    },
    changelog: [
      { date: "2026-12-25", change: "Added cross-reference to tutorial 'The CSS `stretch` Keyword: Fill Available Space Without `width: 100%`'" },
      { date: "2026-11-06", change: "Added cross-reference to post 'Animate Dialogs & Popovers with CSS `@starting-style`'" },
      { date: "2026-11-02", change: "Initial publication." }
    ]
  },
  {
    slug: "native-css-carousel-scroll-markers",
    title: "Pure CSS Carousels with `::scroll-marker` and `::scroll-button()`",
    excerpt: "Build carousel dots and arrows with pure CSS.",
    description: "Build CSS-only carousel dots and prev/next arrows with ::scroll-marker, ::scroll-button() and :target-current: no JavaScript, plus accessibility and fallbacks.",
    category: ["CSS"],
    tags: ["css", "carousel", "scroll-snap", "scroll-marker", "pseudo-elements", "ui-components", "accessibility", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/native-css-carousel-scroll-markers/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS carousel with sunset mountain slides, navigation arrows, indicator dots, and code for ::scroll-marker and ::scroll-button()",
      caption: "A carousel with arrows and indicator dots, built without JavaScript."
    },
    changelog: [
      { date: "2026-11-02", change: "Initial publication." }
    ]
  },
  {
    slug: "shape-function-clip-path",
    title: "The CSS `shape()` Function: Responsive `clip-path` Shapes",
    excerpt: "Cut responsive curved shapes with CSS shape() and clip-path.",
    description: "Draw responsive clip-path shapes with the CSS shape() function: lines, curves and arcs in %, calc() and custom properties, plus browser support and fallbacks.",
    category: ["CSS"],
    tags: ["css", "clip-path", "shape-function", "css-functions", "custom-properties", "progressive-enhancement", "css-2025"],
    image: {
      path: "/assets/img/goodies/tutorials/shape-function-clip-path/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover graphic for the CSS shape() function, showing a curved speech bubble with editable points and the same shape at three widths.",
      caption: "A speech bubble whose curved tail is drawn with CSS shape()."
    },
    changelog: [
      { date: "2026-11-11", change: "Added cross-reference to post 'Interop 2026 and CSS Snapshot 2026: What They Mean for CSS'" },
      { date: "2026-11-10", change: "Added cross-reference to post 'What's New in CSS in 2026: What You Can Use Now'" },
      { date: "2026-11-04", change: "Initial publication." }
    ]
  },
  {
    slug: "set-methods-union-intersection",
    title: "Native JavaScript Set Methods: union, intersection and difference",
    excerpt: "Compare two Sets natively, with no array conversion.",
    description: "Compare JavaScript Sets with native union(), intersection(), difference() and more: usage, browser support, edge cases and a fallback.",
    category: ["JavaScript"],
    tags: ["javascript", "set-methods", "data-structures", "es2025", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/set-methods-union-intersection/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Infographic illustrating native JavaScript Set methods: union, intersection, difference, and symmetric difference, with Venn diagrams and code examples for comparing two Sets without array conversion.",
      caption: "Two role sets compared with native Set methods."
    },
    changelog: [
      { date: "2026-11-14", change: "Added cross-reference to post 'Backwards-Compatible JavaScript: Polyfills and Baseline'" },
      { date: "2026-11-04", change: "Initial publication." }
    ]
  },
  {
    slug: "array-fromasync-async-iterables",
    title: "Collecting Async Iterables into Arrays with `Array.fromAsync()`",
    excerpt: "Collect any async iterable into an array, one await.",
    description: "Use JavaScript's Array.fromAsync() to collect async generators and iterables into an array: mapping, error handling, sequential vs Promise.all, and browser support.",
    category: ["JavaScript"],
    tags: ["javascript", "array-fromasync", "async-await", "async-iterators", "promises", "async-javascript"],
    image: {
      path: "/assets/img/goodies/tutorials/array-fromasync-async-iterables/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "An async generator handing back paginated results one at a time, collected into a single array by Array.fromAsync().",
      caption: "Three pages from an async generator collected into one array, beside the loop it replaces, its one-at-a-time timing and its all-or-nothing errors."
    },
    changelog: [
      { date: "2026-12-12", change: "Added cross-reference to post 'JavaScript Iterators vs Arrays: When Lazy Evaluation Wins'" },
      { date: "2026-11-28", change: "Added cross-reference to tutorial 'JavaScript Iterator `chunks()`, `windows()`, `includes()` and `join()`'" },
      { date: "2026-11-14", change: "Added cross-reference to post 'Backwards-Compatible JavaScript: Polyfills and Baseline'" },
      { date: "2026-11-12", change: "Added cross-reference to post 'What's New in ES2027: Temporal, using and More'" },
      { date: "2026-11-11", change: "Added cross-reference to post 'What's New in ES2026: Every Feature Explained'" },
      { date: "2026-11-07", change: "Initial publication." }
    ]
  },
  {
    slug: "css-contrast-color",
    title: "`contrast-color()`: Automatic Readable Text on Any Background",
    excerpt: "Let CSS choose readable white or black text automatically.",
    description: "Use CSS contrast-color() to pick white or black text for any background colour: how the spec defines it, custom properties and brand colours, buttons and tags, pairing with light-dark(), mid-tone limits, and an @supports fallback.",
    category: ["CSS"],
    tags: ["css", "contrast-color", "accessibility", "wcag", "css-functions", "design-tokens", "light-dark", "progressive-enhancement", "css-2027"],
    image: {
      path: "/assets/img/goodies/tutorials/css-contrast-color/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover titled contrast-color(): Automatic Readable Text on Any Background, showing eight colour cards from yellow to navy, each with a large Aa sample in black or white and a black or white label, above the rule color: contrast-color(var(--bg)).",
      caption: "Eight background colours, each with black or white text chosen by one contrast-color() rule."
    },
    changelog: [
      { date: "2026-12-20", change: "Added cross-reference to tutorial 'Swap Images by Theme with `light-dark()`'" },
      { date: "2026-12-18", change: "Added cross-reference to tutorial 'CSS `alpha()`: Change a Colour's Opacity Without Touching Its Hue'" },
      { date: "2026-12-12", change: "Added cross-reference to tutorial 'Building Colour Palettes with CSS Relative Colour Syntax'" },
      { date: "2026-11-15", change: "Initial publication." }
    ]
  },
  {
    slug: "css-custom-highlight-api",
    title: "CSS Custom Highlight API: `::highlight()` for Search Results",
    excerpt: "Highlight search matches with CSS without touching the DOM.",
    description: "Highlight search results with the CSS Custom Highlight API: ::highlight(), CSS.highlights, StaticRange, priority, accessibility and a mark fallback.",
    category: ["CSS"],
    tags: ["css", "custom-highlight-api", "text-search", "pseudo-elements", "web-apis", "dom", "accessibility", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-custom-highlight-api/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover titled CSS Custom Highlight API: ::highlight() for Search Results, showing a code card with new Range(), new Highlight(range), CSS.highlights.set() and a ::highlight() rule, beside a search box for light at match 2 of 5 over a paragraph with every match highlighted yellow and the current match orange, and a panel reading 0 mark elements added.",
      caption: "Search matches painted with ::highlight(), with 0 mark elements added to the DOM."
    },
    changelog: [
      { date: "2026-12-15", change: "Added cross-reference to snippet 'Escape User Input for JavaScript Regex with `RegExp.escape()`'" },
      { date: "2026-12-15", change: "Added cross-reference to tutorial 'Safer Dynamic Regex: `RegExp.escape()`, Modifiers and Duplicate Named Groups'" },
      { date: "2026-11-16", change: "Initial publication." }
    ]
  },
  {
    slug: "css-open-pseudo-class",
    title: "The `:open` Pseudo-Class for `<details>`, `<dialog>` and `<select>`",
    excerpt: "Style anything that opens, selects included, with one pseudo-class.",
    description: "Style the open state of <details>, <dialog> and <select> with the CSS :open pseudo-class. Compare it with [open], :popover-open and :modal, with fallbacks.",
    category: ["CSS"],
    tags: ["css", "open-pseudo-class", "pseudo-classes", "details-element", "dialog", "customizable-select", "starting-style", "progressive-enhancement", "css-2027"],
    image: {
      path: "/assets/img/goodies/tutorials/css-open-pseudo-class/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "The CSS :open pseudo-class for details, dialog and select: three cards showing a Shipping disclosure, a Choose a plan drop-down and a Delete this draft dialog, each in its closed and open state.",
      caption: "Disclosures, drop-downs and dialogs styled in their open state with one pseudo-class."
    },
    changelog: [
      { date: "2026-12-24", change: "Added cross-reference to tutorial 'Invoker Commands in HTML: Control Dialogs and Popovers with `commandfor`'" },
      { date: "2026-11-22", change: "Added cross-reference to snippet '`:playing` and `:paused`: Style Media by Playback State'" },
      { date: "2026-11-08", change: "Initial publication." }
    ]
  },
  {
    slug: "git-format-patch-bundle-archive",
    title: "Share Git Commits Without a Remote: `format-patch`, `bundle` and `archive`",
    excerpt: "Move Git work by email, USB stick or tarball.",
    description: "Share Git work without a remote: email commits with format-patch and am, move repos offline with git bundle, and export release files with git archive.",
    category: ["Git"],
    tags: ["git", "version-control", "git-patches", "git-bundle", "git-archive", "cli"],
    link: {
      label: "Read the full post: Advanced Git: Rebasing, Internals, and Real-World Workflows",
      href: "/post/git/advanced-git-techniques-and-workflows"
    },
    image: {
      path: "/assets/img/goodies/tutorials/git-format-patch-bundle-archive/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover titled Share Git Commits Without a Remote, with three cards: Patches (git format-patch to git am) showing a .patch file, Bundle (git bundle create to clone) showing the refs in repo.bundle, and Archive (git archive) showing an app-1.2.0 folder with no .git. Each card ticks what survives the trip: author, date and message, branches and tags, same commit SHAs, and readable without Git.",
      caption: "Patches for review, a bundle for an offline repository, an archive for a release."
    },
    changelog: [
      { date: "2026-11-28", change: "Initial publication." }
    ]
  },
  {
    slug: "iterator-chunking-includes-join",
    title: "JavaScript Iterator `chunks()`, `windows()`, `includes()` and `join()`",
    excerpt: "Group, window, search and join any iterator natively.",
    description: "Use JavaScript's new iterator chunks(), windows(), includes() and join() for batching, moving averages and calendar rows, with edge cases and fallbacks.",
    category: ["JavaScript"],
    tags: ["javascript", "iterator-helpers", "iterators", "es2027", "ecmascript", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/iterator-chunking-includes-join/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover titled JavaScript Iterator chunks() & windows(), with four panels: chunks(3) splitting the digits 0 to 9 into [0, 1, 2], [3, 4, 5], [6, 7, 8] and a leftover [9]; windows(3) sliding over the same digits as [0, 1, 2], [1, 2, 3], [2, 3, 4] for 8 windows from 10 values; includes(\"failed\") reading queued and running, matching failed and never reading the last queued; and join(\", \") turning css, javascript and html into one string.",
      caption: "Chunks, windows, an includes() that stops at the first match, and a join() straight to a string."
    },
    changelog: [
      { date: "2026-12-17", change: "Updated Safari support for `chunks()`, `windows()`, `includes()` and `join()` to 27.3" },
      { date: "2026-12-17", change: "Added cross-reference to tutorial 'JavaScript `Iterator.zip()` and `zipKeyed()`: Loop Over Lists Together'" },
      { date: "2026-12-12", change: "Added cross-reference to post 'JavaScript Iterators vs Arrays: When Lazy Evaluation Wins'" },
      { date: "2026-12-01", change: "Added cross-reference to snippet 'First N Matches from Any Iterable with `filter()` and `take()`'" },
      { date: "2026-11-29", change: "Added cross-reference to tutorial 'Iterator Helpers: Lazy Pipelines over Any Iterator'" },
      { date: "2026-11-28", change: "Initial publication." }
    ]
  },
  {
    slug: "css-scope-component-styles",
    title: "CSS `@scope`: Component-Level Style Isolation",
    excerpt: "Limit where selectors match, with donut scopes and proximity.",
    description: "Use CSS @scope to keep component styles inside a root, stop them at a donut-scope limit, and let scope proximity fix nested themes.",
    category: ["CSS"],
    tags: ["css", "css-scope", "cascade-layers", "specificity", "css-architecture", "theming", "modern-css", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-scope-component-styles/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "CSS @scope tutorial cover: component-level style isolation with a donut scope that excludes a content slot, and scope proximity where the nearest root wins in nested themes",
      caption: "A donut scope that stops at the content slot, and nested themes where the nearest root wins."
    },
    changelog: [
      { date: "2026-12-21", change: "Added cross-reference to tutorial 'CSS `revert-rule`: Roll Back One Rule, Not the Whole Layer'" },
      { date: "2026-11-29", change: "Initial publication." }
    ]
  },
  {
    slug: "iterator-helpers-lazy-pipelines",
    title: "Iterator Helpers: Lazy Pipelines over Any Iterator",
    excerpt: "Map, filter and take over any iterator, lazily.",
    description: "Use ES2025 iterator helpers (map, filter, take, drop, flatMap, reduce, Iterator.from) to build lazy pipelines over generators, Sets, Maps and infinite sequences.",
    category: ["JavaScript"],
    tags: ["javascript", "iterator-helpers", "lazy-evaluation", "generators", "es2025", "functional-programming", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/iterator-helpers-lazy-pipelines/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Iterator Helpers: Lazy Pipelines over Any Iterator', showing numbers flowing through filter, map and take to the result [4, 16]",
      caption: "An endless generator through filter, map and take(2) to [4, 16], with less work than arrays and the source closed."
    },
    changelog: [
      { date: "2026-12-19", change: "Added cross-reference to snippet 'Chain Iterables Lazily in JavaScript with `Iterator.concat()`'" },
      { date: "2026-12-17", change: "Added cross-reference to tutorial 'JavaScript `Iterator.zip()` and `zipKeyed()`: Loop Over Lists Together'" },
      { date: "2026-12-12", change: "Added cross-reference to post 'JavaScript Iterators vs Arrays: When Lazy Evaluation Wins'" },
      { date: "2026-11-29", change: "Initial publication." }
    ]
  },
  {
    slug: "temporal-api-dates-and-time-zones",
    title: "The Temporal API: Dates and Time Zones Without the `Date` Pitfalls",
    excerpt: "Immutable dates, real time zones and DST-safe date maths.",
    description: "Learn JavaScript's Temporal API: choose the right type, convert time zones, add days safely across DST, format and parse dates, and migrate from Date.",
    category: ["JavaScript"],
    tags: ["javascript", "temporal", "date-time", "time-zones", "immutability", "es2027", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/temporal-api-dates-and-time-zones/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'The Temporal API: Dates and Time Zones Without the Date Pitfalls': a JavaScript Temporal type picker for Instant, ZonedDateTime, PlainDate, PlainTime, PlainDateTime and Duration, one meeting at 09:30 in Kolkata shown in Tokyo, Berlin and New York, and cards on immutability, months 1 to 12, DST-safe arithmetic and month-end overflow.",
      caption: "Pick the Temporal type that fits, then see one moment in every time zone, a DST-safe day and 31 January plus one month."
    },
    changelog: [
      { date: "2027-01-01", change: "Added cross-reference to goodie 'Cron Expression Builder'" },
      { date: "2026-12-17", change: "Updated Safari support for Temporal to 27.3" },
      { date: "2026-12-06", change: "Added cross-reference to post 'Why Temporal Replaces Date in JavaScript'" },
      { date: "2026-12-06", change: "Initial publication." }
    ]
  },
  {
    slug: "css-container-style-queries",
    title: "Container Style Queries with `@container style()`",
    excerpt: "Switch component variants from a parent's custom property.",
    description: "Use CSS container style queries to switch component variants from a custom property on a parent: how @container style() picks its container, and/or/not conditions, typed @property values, if() and fallbacks.",
    category: ["CSS"],
    tags: ["css", "style-queries", "container-queries", "named-containers", "css-custom-properties", "at-property", "component-driven-design", "progressive-enhancement", "css-2027"],
    image: {
      path: "/assets/img/goodies/tutorials/css-container-style-queries/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for a CSS container style queries tutorial: an @container style(--variant: featured) code sample beside three pricing cards whose parents set --variant to standard, featured and sold-out, giving a plain card, a gold Popular card and a greyed-out Sold out card, on a dark warm-toned background.",
      caption: "Three pricing cards, each styled by the --variant custom property its parent sets."
    },
    changelog: [
      { date: "2026-12-26", change: "Added cross-reference to tutorial 'CSS Anchored Container Queries: Flip Tooltip Arrows with `@container anchored()`'" },
      { date: "2026-11-08", change: "Initial publication." }
    ]
  },
  {
    slug: "css-random-function",
    title: "Random Values in CSS with the `random()` Function",
    excerpt: "Add random sizes, angles and colours with pure CSS.",
    description: "Use the CSS random() function to give each element its own size, angle, colour or delay, with steps, shared keys, browser support and a JavaScript fallback.",
    category: ["CSS"],
    tags: ["css", "random-function", "css-functions", "css-custom-properties", "oklch", "css-animation", "modern-css", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-random-function/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Random Values in CSS with the random() Function': a .confetti rule using random() for rotate, inline-size and an oklch() hue, beside scattered coloured confetti, randomly tilted cards and icons for random sizes, angles, colours, steps and keys.",
      caption: "One CSS rule with random() gives every piece of confetti its own rotation, size and oklch() hue, with no JavaScript."
    },
    changelog: [
      { date: "2026-12-12", change: "Added cross-reference to tutorial 'Building Colour Palettes with CSS Relative Colour Syntax'" },
      { date: "2026-12-11", change: "Initial publication." }
    ]
  },
  {
    slug: "css-relative-color-syntax",
    title: "Building Colour Palettes with CSS Relative Colour Syntax",
    excerpt: "Derive tints, shades and transparency from one CSS colour.",
    description: "Derive tints, shades, translucent and hue-shifted colours from one CSS token with relative colour syntax, and learn why oklch() beats hsl() for palettes.",
    category: ["CSS"],
    tags: ["css", "relative-color-syntax", "oklch", "color-theory", "theming", "design-tokens", "css-custom-properties", "css-functions", "modern-css"],
    image: {
      path: "/assets/img/goodies/tutorials/css-relative-color-syntax/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Building Colour Palettes with CSS Relative Colour Syntax': an oklch(from var(--brand) …) card turning the indigo #6366f1 into lighter, darker, muted, complement and 40% focus-ring swatches, each beside its channel formula, next to a 100–900 scale from one token and four strips for the l, c, h and alpha channels on a dark gradient background.",
      caption: "One --brand colour, five relative-colour variants and a full 100–900 scale, all worked out in CSS from its l, c, h and alpha channels."
    },
    changelog: [
      { date: "2026-12-18", change: "Added cross-reference to tutorial 'CSS `alpha()`: Change a Colour's Opacity Without Touching Its Hue'" },
      { date: "2026-12-12", change: "Initial publication." }
    ]
  },
  {
    slug: "json-parse-source-text-rawjson",
    title: "BigInt-Safe JSON with `JSON.parse` Source Text and `JSON.rawJSON()`",
    excerpt: "Parse and stringify big JSON numbers without losing digits.",
    description: "Read large JSON integers as BigInt with the JSON.parse reviver's context.source, keep exact decimals, and write them back with JSON.rawJSON().",
    category: ["JavaScript"],
    tags: ["javascript", "json", "json-rawjson", "bigint", "floating-point", "es2026", "modern-js", "api-calls"],
    image: {
      path: "/assets/img/goodies/tutorials/json-parse-source-text-rawjson/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'BigInt-Safe JSON': the 20-digit ID 12345678901234567890 shown digit by digit three times, as the JSON text the API sent, as JSON.parse() rounds it with the last three digits turned to 000, and as context.source keeps it with every digit plus a BigInt n, above a reviver that calls BigInt(ctx.source) and a replacer that writes BigInt values back with JSON.rawJSON().",
      caption: "A plain JSON.parse() silently rounds 12345678901234567890 to 12345678901234567000; reading context.source keeps every digit as a BigInt, and JSON.rawJSON() writes it back exactly."
    },
    changelog: [
      { date: "2026-12-16", change: "Added cross-reference to tutorial 'JavaScript `Float16Array`: Half-Precision Numbers Explained'" },
      { date: "2026-12-12", change: "Initial publication." }
    ]
  },
  {
    slug: "map-upsert-getorinsert",
    title: "JavaScript Map `getOrInsert()` and `getOrInsertComputed()` Explained",
    excerpt: "Replace Map has/set/get boilerplate with one upsert call.",
    description: "Replace has/set/get with ES2026 Map and WeakMap getOrInsert() and getOrInsertComputed(): counters, grouping, nested maps, caches and browser support.",
    category: ["JavaScript"],
    tags: ["javascript", "map-upsert", "data-structures", "weakmap", "es2026", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/map-upsert-getorinsert/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for a JavaScript Map getOrInsert() tutorial: a 'Before: three lookups' card with has, set and get code, an arrow to an 'After: one call' card with map.getOrInsertComputed(id, () => []).push(order), and three cards below for getOrInsert() counters, getOrInsertComputed() building a Set, and Map and WeakMap support in Chrome 145, Firefox 144, Safari 26.2 and Node 26, on a light teal background.",
      caption: "Three has/set/get lookups replaced by one getOrInsertComputed() call."
    },
    changelog: [
      { date: "2026-12-13", change: "Added cross-reference to snippet 'Lazy Caching in JavaScript with `getOrInsertComputed()`'" },
      { date: "2026-12-13", change: "Initial publication." }
    ]
  },
  {
    slug: "regexp-escape-and-modifiers",
    title: "Safer Dynamic Regex: `RegExp.escape()`, Modifiers and Duplicate Named Groups",
    excerpt: "Escape regex input, scope flags and share group names.",
    description: "Build JavaScript regex from user input safely with RegExp.escape(), scope i, m and s flags with (?i:...) modifiers and reuse duplicate named capture groups.",
    category: ["JavaScript"],
    tags: ["javascript", "regex", "es2025", "secure-coding", "feature-detection", "transpilation", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/regexp-escape-and-modifiers/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Safer Dynamic Regex': cards showing RegExp.escape() making 1.5, c++ and $5.00 literal, (?i:...) modifiers applying a flag to one group, and duplicate named groups reading 2025-06-26 and 26/06/2025 into the same year.",
      caption: "Escape the data, write the syntax yourself: RegExp.escape(), inline modifiers and duplicate named groups."
    },
    changelog: [
      { date: "2026-12-15", change: "Added cross-reference to snippet 'Escape User Input for JavaScript Regex with `RegExp.escape()`'" },
      { date: "2026-12-15", change: "Initial publication." }
    ]
  },
  {
    slug: "float16array-half-precision",
    title: "JavaScript `Float16Array`: Half-Precision Numbers Explained",
    excerpt: "Store numbers in two bytes, and know the limits.",
    description: "Learn JavaScript Float16Array, Math.f16round() and DataView getFloat16(): half-precision range, rounding, memory savings, WebGPU use and common pitfalls.",
    category: ["JavaScript"],
    tags: ["javascript", "float16array", "floating-point", "typed-arrays", "binary-data", "webgpu", "es2025"],
    image: {
      path: "/assets/img/goodies/tutorials/float16array-half-precision/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for a JavaScript Float16Array tutorial: 3.14159 stored as 0x4248 and read back as 3.140625, with its 16 bits split into 1 sign, 5 exponent and 10 mantissa bits, above cards comparing 8, 4 and 2 bytes per value in Float64Array, Float32Array and Float16Array, the 65504 maximum, and about 3 significant digits with integers exact to 2048.",
      caption: "How Float16Array stores 3.14159 in 16 bits as 3.140625, using a quarter of the memory of Float64Array."
    },
    changelog: [
      { date: "2026-12-16", change: "Initial publication." }
    ]
  },
  {
    slug: "iterator-zip-zipkeyed",
    title: "JavaScript `Iterator.zip()` and `zipKeyed()`: Loop Over Lists Together",
    excerpt: "Loop over several lists together, even with different lengths.",
    description: "Zip arrays and other iterables in JavaScript with Iterator.zip() and Iterator.zipKeyed(): shortest, longest and strict modes, padding, cleanup and fallbacks.",
    category: ["JavaScript"],
    tags: ["javascript", "joint-iteration", "iterator-helpers", "iterators", "generators", "lazy-evaluation", "es2027", "polyfills"],
    image: {
      path: "/assets/img/goodies/tutorials/iterator-zip-zipkeyed/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "JavaScript Iterator.zip() and zipKeyed() pairing a names list with a scores list as arrays and objects, with cards comparing the shortest, longest and strict modes.",
      caption: "Iterator.zip() yields arrays, zipKeyed() yields objects, and the mode decides what happens when lists differ in length."
    },
    changelog: [
      { date: "2026-12-19", change: "Added cross-reference to snippet 'Chain Iterables Lazily in JavaScript with `Iterator.concat()`'" },
      { date: "2026-12-17", change: "Initial publication." }
    ]
  },
  {
    slug: "css-alpha-function",
    title: "CSS `alpha()`: Change a Colour's Opacity Without Touching Its Hue",
    excerpt: "Set any colour's opacity while keeping its hue.",
    description: "Use the CSS alpha() function to change a colour's transparency and keep its colour space: syntax, calc(alpha * n), color-mix() comparison and fallbacks.",
    category: ["CSS"],
    tags: ["css", "alpha-function", "relative-color-syntax", "color-mix", "oklch", "css-custom-properties", "design-tokens", "opacity", "modern-css", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-alpha-function/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'CSS alpha(): Change a Colour's Opacity Without Touching Its Hue': one coral colour shown at 100%, 75%, 50%, 25% and 10% over a chequerboard, the rule background: alpha(from var(--brand) / 50%) noting that only the alpha changes, and three cards for a scrim behind a readable title with alpha(from black / 70%), a Save button's focus ring at 25% and a hover tint at 12%.",
      caption: "One brand colour at five opacities, then reused as a scrim, a focus ring and a hover tint, all with alpha()."
    },
    changelog: [
      { date: "2026-12-18", change: "Initial publication." }
    ]
  },
  {
    slug: "light-dark-images",
    title: "Swap Images by Theme with `light-dark()`",
    excerpt: "Swap backgrounds, masks and icons per colour scheme.",
    description: "Use image values such as url(), gradients and image-set() inside CSS light-dark() to swap backgrounds, logos and masks between light and dark colour schemes, with colour-scheme setup, a manual toggle, accessibility notes and an @supports fallback.",
    category: ["CSS"],
    tags: ["css", "light-dark", "color-scheme", "dark-mode", "theming", "modern-css", "gradients", "background", "browser-support", "progressive-enhancement", "feature-detection", "mask-image"],
    image: {
      path: "/assets/img/goodies/tutorials/light-dark-images/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Swap Images by Theme with light-dark()': a sunny light scene and a moonlit dark scene either side of one background-image: light-dark() rule, with cards for mask-image icons, color-scheme setup and an @supports fallback.",
      caption: "One light-dark() declaration swaps a daytime scene for a night-time one, with masks and a fallback alongside."
    },
    changelog: [
      { date: "2027-01-01", change: "Added the missing `display: block` to the logo example, with a cross-reference to tutorial 'Responsive Images and Video Embeds with CSS `aspect-ratio`'" },
      { date: "2026-12-20", change: "Initial publication." }
    ]
  },
  {
    slug: "css-revert-rule",
    title: "CSS `revert-rule`: Roll Back One Rule, Not the Whole Layer",
    excerpt: "Drop one declaration and let the cascade decide the rest",
    description: "Learn the CSS revert-rule keyword: how it differs from initial, unset, revert and revert-layer, with if() examples, a live playground and an @supports fallback.",
    category: ["CSS"],
    tags: ["css", "revert-rule", "css-wide-keywords", "cascade-layers", "css-scope", "if-function", "conditional-css", "modern-css", "css-2026", "progressive-enhancement", "baseline"],
    image: {
      path: "/assets/img/goodies/tutorials/css-revert-rule/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'CSS revert-rule: Roll Back One Rule, Not the Whole Layer': five Aa samples at the weights unset, initial, revert, revert-layer and revert-rule give from one cascade stack, a scale of how much each revert keyword removes, and code cards for a rule stepping aside, an if() fallback and a rule inside one layer.",
      caption: "One cascade stack, five keywords: only revert-rule drops just its own rule and keeps the earlier 500."
    },
    changelog: [
      { date: "2026-12-21", change: "Initial publication." }
    ]
  },
  {
    slug: "css-mixins-mixin-apply",
    title: "Native CSS Mixins with `@mixin` and `@apply`: An Early Look",
    excerpt: "Reuse declaration blocks in CSS with @mixin and @apply.",
    description: "Learn native CSS mixins: @mixin and @apply syntax, typed parameters, @contents blocks and @private variables, how they compare with Sass, and their flag-only status.",
    category: ["CSS"],
    tags: ["css", "at-mixin", "mixins", "at-function", "css-functions", "custom-properties", "scss", "design-tokens", "modern-css", "css-2027", "progressive-enhancement"],
    image: {
      path: "/assets/img/goodies/tutorials/css-mixins-mixin-apply/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Native CSS Mixins with @mixin and @apply: An Early Look': a --button mixin with typed --bg and --radius parameters and a @contents slot styling a teal Save button and a crimson Delete button, a comparison of @function, @mixin and Sass with the Sass-to-CSS mapping, cards for typed parameters, a @contents media-query slot and @private variables, and a note that mixins are behind a flag in Chromium and not in any stable browser yet.",
      caption: "One --button mixin styles two buttons: Save passes a colour, a radius and a contents block, and Delete passes only a colour and keeps the default radius."
    },
    changelog: [
      { date: "2026-12-22", change: "Initial publication." }
    ]
  },
  {
    slug: "css-gap-decorations",
    title: "CSS Gap Decorations: Divider Lines for Grid and Flexbox with `rule`",
    excerpt: "Draw dividers in grid and flex gaps without markup.",
    description: "Use CSS gap decorations to draw lines between grid and flex items: column-rule, row-rule and rule, rule-break, rule-visibility-items, insets, repeat() and fallbacks.",
    category: ["CSS"],
    tags: ["css", "gap-decorations", "css-grid", "flexbox", "layout", "borders", "modern-css", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-gap-decorations/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'CSS Gap Decorations: Divider Lines for Grid and Flexbox with rule': a twelve-cell grid with lines drawn in its gaps by rule, rule-break: intersection and rule-inset-junction, the column-rule, row-rule and rule shorthands, cards showing rule-break: none, rule-visibility-items: between skipping empty cells and a flex row whose lines alternate pink and gold, and support in Chrome and Edge 149 but not yet Firefox or Safari.",
      caption: "Lines drawn in the gaps of a grid and a wrapping flex row, with no borders or extra elements."
    },
    changelog: [
      { date: "2026-12-22", change: "Initial publication." }
    ]
  },
  {
    slug: "html-invoker-commands",
    title: "Invoker Commands in HTML: Control Dialogs and Popovers with `commandfor`",
    excerpt: "Open dialogs and popovers from buttons without JavaScript.",
    description: "Use HTML invoker commands to control dialogs and popovers from a button: commandfor and command, show-modal, close and request-close, popover commands, custom -- commands, the command event and fallbacks.",
    category: ["HTML"],
    tags: ["html", "invoker-commands", "dialog", "popover", "top-layer", "accessibility", "progressive-enhancement", "feature-detection", "baseline"],
    image: {
      path: "/assets/img/goodies/tutorials/html-invoker-commands/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Invoker Commands in HTML: Control Dialogs and Popovers with commandfor': a button wired to a modal dialog with commandfor and command=\"show-modal\", the show-modal, close and request-close dialog commands, cards showing toggle-popover on a popover, a custom --rotate command handled by a command event listener and request-close blocked by a cancel event, and support in Chrome and Edge 135, Firefox 144 and Safari 26.2.",
      caption: "A button opening a modal dialog and a popover through commandfor and command, with no JavaScript."
    },
    changelog: [
      { date: "2026-12-24", change: "Initial publication." }
    ]
  },
  {
    slug: "html-interest-invokers",
    title: "Interest Invokers in HTML: Hover Cards and Tooltips with `interestfor`",
    excerpt: "Show hover cards and tooltips on interest without JavaScript.",
    description: "Build tooltips and hover cards with the HTML interestfor attribute: popover=\"hint\", interest-delay, :interest-source, interest events, accessibility and fallbacks.",
    category: ["HTML"],
    tags: ["html", "interest-invokers", "popover", "tooltips", "anchor-positioning", "accessibility", "modern-css", "progressive-enhancement"],
    image: {
      path: "/assets/img/goodies/tutorials/html-interest-invokers/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Interest Invokers in HTML: Hover Cards and Tooltips with interestfor': a button with interestfor pointing at a popover=\"hint\" placed by position-area, a hovered toolbar button showing its tooltip and an @ada link showing a hover card, the four ways to show or dismiss interest (hover, focus, long press and Esc), cards for interest-delay, the :interest-source and :interest-target pseudo-classes and the interest and loseinterest events, and support in Chrome and Edge 149 only while the feature is still a WHATWG proposal.",
      caption: "A toolbar tooltip and a hover card, both shown by the browser from interestfor alone, with no script and no anchor-name."
    },
    changelog: [
      { date: "2026-12-24", change: "Initial publication." }
    ]
  },
  {
    slug: "css-stretch-keyword",
    title: "The CSS `stretch` Keyword: Fill Available Space Without `width: 100%`",
    excerpt: "Fill the available space with stretch, margins and all.",
    description: "Use the CSS stretch keyword to fill a container without overflow: stretch vs 100%, box-sizing, inline-blocks, form controls, flex and grid items, height: stretch, max-width: stretch, calc-size() and -webkit-fill-available fallbacks.",
    category: ["CSS"],
    tags: ["css", "stretch-keyword", "intrinsic-sizing", "box-sizing", "layout", "forms", "modern-css", "browser-support", "progressive-enhancement"],
    image: {
      path: "/assets/img/goodies/tutorials/css-stretch-keyword/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'The CSS stretch Keyword: Fill Available Space Without width: 100%': a width: 100% bar overflowing its dashed container next to a width: stretch bar that fits with its margins, padding and border, a comparison of auto, 100% and stretch, cards for form controls, height: stretch in a fixed-height panel and max-width: stretch, and support in Chrome and Edge 138 and Safari 27, with Firefox accepting -webkit-fill-available.",
      caption: "Two bars with the same margins, padding and border: width: 100% overflows its container, width: stretch fits exactly."
    },
    changelog: [
      { date: "2027-01-01", change: "Added cross-reference to tutorial 'Responsive Images and Video Embeds with CSS `aspect-ratio`'" },
      { date: "2026-12-25", change: "Initial publication." }
    ]
  },
  {
    slug: "css-anchored-container-queries",
    title: "CSS Anchored Container Queries: Flip Tooltip Arrows with `@container anchored()`",
    excerpt: "Restyle anchored tooltips by the fallback position they use.",
    description: "Use anchored container queries to style an anchor-positioned element by its applied fallback: container-type: anchored, @container anchored(fallback), flips, named and position-area options, and support.",
    category: ["CSS"],
    tags: ["css", "anchored-container-queries", "anchor-positioning", "container-queries", "tooltips", "popover", "modern-css", "progressive-enhancement", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-anchored-container-queries/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'CSS Anchored Container Queries: Flip Tooltip Arrows with @container anchored()': a tooltip with position-try-fallbacks: flip-block and container-type: anchored, an @container anchored(fallback: flip-block) rule moving its arrow, two pins whose tooltips sit above and below them with arrows pointing back, the none, flip-block, named @position-try and position-area values that fallback matches, cards showing one arrow following four positions, combined flips matching only in the same order, and detection with @supports (container-type: anchored), and support in Chrome and Edge 143 but not yet Firefox or Safari.",
      caption: "Tooltips whose arrows move to the side facing their pin, chosen by an anchored container query."
    },
    changelog: [
      { date: "2026-12-26", change: "Initial publication." }
    ]
  },
  {
    slug: "css-nested-view-transition-groups",
    title: "Nested View Transition Groups: Keep Clipping During Transitions with `view-transition-group`",
    excerpt: "Keep clipped elements inside their container during view transitions.",
    description: "Use nested view transition groups to keep clipping, opacity and 3D effects during view transitions: view-transition-group values, ::view-transition-group-children, opting out, support and fallbacks.",
    category: ["CSS"],
    tags: ["css", "view-transitions", "view-transition-group", "animation", "pseudo-elements", "modern-css", "progressive-enhancement", "feature-detection", "css-2026"],
    image: {
      path: "/assets/img/goodies/tutorials/css-nested-view-transition-groups/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Nested View Transition Groups: Keep Clipping During Transitions with view-transition-group': a rounded carousel window whose cards stay clipped inside it during a view transition, with view-transition-group: contain and an overflow: clip rule on ::view-transition-group-children, the normal, contain, nearest and named values, cards comparing a flat tree where a card escapes with a nested tree, the pseudo-element tree and an @supports fallback, and support in Chrome and Edge 140 but not yet Firefox or Safari.",
      caption: "Cards sliding inside a rounded carousel window, kept clipped during the view transition by a nested group."
    },
    changelog: [
      { date: "2026-12-29", change: "Initial publication." }
    ]
  },
  {
    slug: "aspect-ratio-fluid-media",
    title: "Responsive Images and Video Embeds with CSS `aspect-ratio`",
    excerpt: "Stop stretched images and layout shifts for good.",
    description: "Learn CSS aspect-ratio from basics to advanced: responsive images, video embeds, object-fit cropping, grid tiles, and fixes for when a ratio is ignored.",
    category: ["CSS"],
    tags: ["css", "aspect-ratio", "object-fit", "responsive-design", "images", "iframes", "core-web-vitals", "web-performance"],
    image: {
      path: "/assets/img/goodies/tutorials/aspect-ratio-fluid-media/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Responsive Images and Video Embeds with CSS aspect-ratio': the .media class beside one landscape kept at 16 / 9, 1 / 1 and 4 / 5, cards comparing object-fit cover, contain and fill, a page that keeps its space while an image loads, and the height: auto fix for an ignored ratio.",
      caption: "One class, three shapes: aspect-ratio sets the box, and object-fit: cover crops the picture without stretching it."
    },
    changelog: [
      { date: "2027-01-01", change: "Initial publication." }
    ]
  }
];

// Array-order based rather than git-dated so the lookups stay client-safe — git can't be read in the browser.
export const { getBySlug: getTutorialBySlug, getNavigation: getTutorialNavigation } = createContentLookup(tutorials);
