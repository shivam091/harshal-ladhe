import { createContentLookup, type ContentEntry } from "@/data/content";

// Aliased so snippet code reads in its own terms while sharing the common content shape.
export type Snippet = ContentEntry;

/*
  Each entry needs a matching app/(site)/(internal)/(snippet)/snippet/<slug>/page.mdx.
  Dates are deliberately absent — they come from git history at build time.
  Keep it oldest-first (append new snippets), since prev/next nav follows array order.
*/
export const snippets: Snippet[] = [
  {
    slug: "deep-freeze-objects",
    title: "Deep Freeze Objects in JavaScript",
    excerpt: "Recursively lock every object level for true immutability",
    description: "Lock objects and their children immutably — prevent accidental mutations and enforce deep immutability in strict mode.",
    category: ["JavaScript"],
    tags: ["javascript", "Object.freeze", "deep-freeze", "immutability", "secure-coding", "strict-mode"],
    image: {
      path: "/assets/img/goodies/snippets/deep-freeze-objects/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Promotional digital graphic showing the phrase ‘JavaScript deepFreeze()’ with code-themed visuals and design elements aligned to the left.",
      caption: "Freezing a JavaScript object and every object nested inside it."
    },
    changelog: [
      { date: "2026-11-04", change: "Added cross-reference to tutorial 'Native JavaScript Set Methods: union, intersection and difference'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-07-12", change: "Initial publication" }
    ]
  },
  {
    slug: "encapsulation-closure",
    title: "Encapsulation with Closures",
    excerpt: "Encapsulate private variables using JavaScript closure patterns.",
    description: "Master the functional approach to data encapsulation in JavaScript by leveraging lexical scoping to create immutable private variables.",
    category: ["JavaScript"],
    tags: ["javascript", "closures", "encapsulation", "design-patterns", "functional-programming", "private-state", "clean-code", "factory-pattern"],
    image: {
      path: "/assets/img/goodies/snippets/encapsulation-closure/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover image illustrating private state encapsulation in JavaScript using closures, symbolized by a shield protecting internal variables.",
      caption: "Private state kept safely inside a closure, out of outside reach."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-07-12", change: "Initial publication." }
    ]
  },
  {
    slug: "encapsulation-private-class-fields",
    title: "Encapsulation with Private Class Fields",
    excerpt: "Use native #private syntax to protect class properties in JavaScript.",
    description: "Implement native engine-level privacy in your OOP structures using ES2022+ private class fields and memory-efficient prototype methods.",
    category: ["JavaScript"],
    tags: ["javascript", "oop", "encapsulation", "classes", "clean-code"],
    image: {
      path: "/assets/img/goodies/snippets/encapsulation-private-class-fields/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Representation of a JavaScript Class with a locked vault icon for private fields.",
      caption: "A class locking its internals away behind private # fields."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-07-12", change: "Initial publication." }
    ]
  },
  {
    slug: "use-pointer-position",
    title: "`usePointerPosition`: Track Cursor & Touch Position in React",
    excerpt: "Track pointer position across mouse, touch, and pen input.",
    description: "Build a usePointerPosition hook using the Pointer Events API to track pointer coordinates in React state — one listener covers mouse, touch, and stylus input, with a useMousePosition alias for drop-in compatibility.",
    category: ["React"],
    tags: ["react", "hooks", "custom-hooks", "usePointerPosition", "useMousePosition", "pointer-events", "typescript"],
    image: {
      path: "/assets/img/goodies/snippets/use-pointer-position/cover.webp",
      width: 828,
      height: 552,
      type: "image/webp",
      alt: "Neon-styled illustration of the React usePointerPosition hook tracking cursor and touch coordinates across mouse, touch, and pen input, with viewport and element-relative pointer tracking examples.",
      caption: "Cursor and touch coordinates tracked across mouse, touch and pen input."
    },
    changelog: [
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-09-23", change: "Initial publication." }
    ]
  },
  {
    slug: "git-fix-dates",
    title: "`git fix-dates`: Fix GitHub Commit Dates After a Rebase",
    excerpt: "Reset committer dates to author dates, then safely force-push.",
    description: "A git fix-dates command that resets committer dates to author dates after a rebase or amend, keeps merges intact, and force-pushes safely.",
    category: ["Git"],
    tags: ["git", "git-commands", "rebase", "commit-dates", "force-with-lease", "filter-branch", "bash", "cli"],
    link: {
      label: "Read the full post: Advanced Git: Rebasing, Internals, and Real-World Workflows",
      href: "/post/git/advanced-git-techniques-and-workflows"
    },
    image: {
      path: "/assets/img/goodies/snippets/git-fix-dates/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Git fix-dates cover showing how to align GitHub commit dates after a rebase, with before-and-after comparisons, safe force-pushing, and preserved merge history.",
      caption: "Commit dates realigned after a rebase, before and after."
    },
    changelog: [
      { date: "2026-11-08", change: "Added cross-reference to snippet '`git sync`: Update Your Branch from `main` in One Command'" },
      { date: "2026-11-08", change: "Added cross-reference to snippet 'Git Aliases Worth Adding to Your `~/.gitconfig`'" },
      { date: "2026-11-02", change: "Added Frequently Asked Questions section" },
      { date: "2026-10-26", change: "Initial publication." }
    ]
  },
  {
    slug: "svg-spinning-loader",
    title: "CSS & SVG Loading Spinner from One Circle",
    excerpt: "Build an SVG loading spinner from one circle.",
    description: "Build an accessible SVG loading spinner from one circle: pathLength and stroke-dasharray draw the arc, CSS spins it, with reduced-motion support.",
    link: {
      label: "Read the full post: Animating SVG: A Guide to CSS Transitions and Keyframes",
      href: "/post/animations/svg-transitions-and-keyframes"
    },
    category: ["SVG"],
    tags: ["svg", "css", "loading-spinner", "svg-animation", "css-animation", "stroke-dasharray", "pathLength", "keyframes", "prefers-reduced-motion", "accessibility"],
    image: {
      path: "/assets/img/goodies/snippets/svg-spinning-loader/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Neon-styled illustration of a circular loading spinner made from a single glowing arc on a faint circular track.",
      caption: "A single glowing arc on a faint track, spinning as a loader."
    },
    changelog: [
      { date: "2026-11-09", change: "Added cross-reference to snippet 'SVG Circular Progress Ring with CSS Variables'" },
      { date: "2026-11-09", change: "Added cross-reference to snippet 'SVG Marching Ants Border for Drop Zones and Selections'" },
      { date: "2026-11-09", change: "Added cross-reference to snippet 'SVG Three-Dot Loading Indicator with Staggered Delays'" },
      { date: "2026-11-07", change: "Initial publication." }
    ]
  },
  {
    slug: "git-aliases",
    title: "Git Aliases Worth Adding to Your `~/.gitconfig`",
    excerpt: "Tested Git aliases for history, undo, fixups, and search.",
    description: "Tested Git aliases for your `~/.gitconfig`: compact logs, safe undo, one-step fixups, WIP parking, and safe force-pushes.",
    category: ["Git"],
    tags: ["git", "git-commands", "gitconfig", "rebase", "force-with-lease", "cli"],
    link: {
      label: "Read the full post: Advanced Git: Rebasing, Internals, and Real-World Workflows",
      href: "/post/git/advanced-git-techniques-and-workflows"
    },
    image: {
      path: "/assets/img/goodies/snippets/git-aliases/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Terminal-styled illustration of a ~/.gitconfig alias block with short Git commands expanding into their full versions.",
      caption: "Aliases grouped by task, beside a graph log and a one-step fixup."
    },
    changelog: [
      { date: "2026-11-23", change: "Added cross-reference to post 'Searching Git History: `git log -S`, `-L`, `git grep` and `git blame`'" },
      { date: "2026-11-08", change: "Added cross-reference to snippet '`git sync`: Update Your Branch from `main` in One Command'" },
      { date: "2026-11-08", change: "Added cross-reference to snippet '`git prune-branches`: Delete Merged and Squash-Merged Branches'" },
      { date: "2026-11-08", change: "Initial publication." }
    ]
  },
  {
    slug: "git-prune-branches",
    title: "`git prune-branches`: Delete Merged and Squash-Merged Branches",
    excerpt: "Delete merged, squash-merged and rebased local Git branches safely.",
    description: "A git prune-branches command that deletes local branches merged into main — including GitHub squash merges git branch --merged misses — with a restore command for each.",
    category: ["Git"],
    tags: ["git", "git-commands", "branching", "merging", "squash-merge", "bash", "cli"],
    link: {
      label: "Read the full post: Advanced Git: Rebasing, Internals, and Real-World Workflows",
      href: "/post/git/advanced-git-techniques-and-workflows"
    },
    image: {
      path: "/assets/img/goodies/snippets/git-prune-branches/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Commit graph for git prune-branches, showing merged, rebase-merged and squash-merged branches being deleted from main.",
      caption: "Merged, rebase-merged and squash-merged branches pruned, with main kept."
    },
    changelog: [
      { date: "2026-11-08", change: "Added cross-reference to snippet '`git sync`: Update Your Branch from `main` in One Command'" },
      { date: "2026-11-08", change: "Initial publication." }
    ]
  },
  {
    slug: "git-sync",
    title: "`git sync`: Update Your Branch from `main` in One Command",
    excerpt: "Fetch, fast-forward main, and rebase your branch onto it.",
    description: "A `git sync` command that fetches, fast-forwards `main` without a checkout, and rebases or merges your branch onto it — with autostash and undo.",
    category: ["Git"],
    tags: ["git", "git-commands", "rebase", "merging", "bash", "cli"],
    link: {
      label: "Read the full post: Advanced Git: Rebasing, Internals, and Real-World Workflows",
      href: "/post/git/advanced-git-techniques-and-workflows"
    },
    image: {
      path: "/assets/img/goodies/snippets/git-sync/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover graphic for the git sync command, showing a feature branch moving from behind origin/main to rebased on top of it in three steps.",
      caption: "A feature branch behind origin/main, before and after one git sync."
    },
    changelog: [
      { date: "2026-11-08", change: "Initial publication." }
    ]
  },
  {
    slug: "svg-three-dot-loader",
    title: "SVG Three-Dot Loading Indicator with Staggered Delays",
    excerpt: "Build a three-dot SVG loader with staggered delays.",
    description: "Build an accessible three-dot SVG loading indicator: three circles, one keyframes rule and negative animation-delay values, with reduced-motion support.",
    link: {
      label: "Read the full post: Animating SVG: A Guide to CSS Transitions and Keyframes",
      href: "/post/animations/svg-transitions-and-keyframes"
    },
    category: ["SVG"],
    tags: ["svg", "css", "loading-spinner", "svg-animation", "css-animation", "keyframes", "animation-delay", "staggered-animation", "transform-box", "transform-origin", "prefers-reduced-motion", "accessibility", "microinteractions"],
    image: {
      path: "/assets/img/goodies/snippets/svg-three-dot-loader/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover showing three glossy dots of different sizes labeled with delays of -0.32s, -0.16s and 0s.",
      caption: "Three dots shrinking left to right, labelled with delays of -0.32s, -0.16s and 0s."
    },
    changelog: [
      { date: "2026-11-10", change: "Updated browser support note for `sibling-index()`" },
      { date: "2026-11-09", change: "Initial publication." }
    ]
  },
  {
    slug: "svg-marching-ants-border",
    title: "SVG Marching Ants Border for Drop Zones and Selections",
    excerpt: "Animate a marching dashed SVG border around any box.",
    description: "Build a marching ants border with an SVG rect and stroke-dashoffset: a seamless loop, a crisp overlay for any box size, and reduced-motion support.",
    link: {
      label: "Read the full post: Animating SVG: A Guide to CSS Transitions and Keyframes",
      href: "/post/animations/svg-transitions-and-keyframes"
    },
    category: ["SVG"],
    tags: ["svg", "css", "svg-animation", "css-animation", "stroke-dasharray", "stroke-dashoffset", "pathLength", "keyframes", "borders", "ui-components", "microinteractions", "prefers-reduced-motion", "accessibility"],
    image: {
      path: "/assets/img/goodies/snippets/svg-marching-ants-border/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover showing a dashed gradient border with clockwise arrows above a diagram of one 14-unit dash-and-gap period.",
      caption: "Dashes marching clockwise around a drop zone, looping every 14-unit period."
    },
    changelog: [
      { date: "2026-11-09", change: "Initial publication." }
    ]
  },
  {
    slug: "svg-circular-progress-ring",
    title: "SVG Circular Progress Ring with CSS Variables",
    excerpt: "Build an SVG progress ring from one CSS variable.",
    description: "Build an accessible SVG circular progress ring: pathLength and a --progress variable set the arc, with a gradient variant and smooth value transitions.",
    link: {
      label: "Read the full post: Animating SVG: A Guide to CSS Transitions and Keyframes",
      href: "/post/animations/svg-transitions-and-keyframes"
    },
    category: ["SVG"],
    tags: ["svg", "css", "progress-indicator", "stroke-dasharray", "pathLength", "css-custom-properties", "at-property", "css-transitions", "svg-animation", "javascript", "accessibility", "prefers-reduced-motion"],
    image: {
      path: "/assets/img/goodies/snippets/svg-circular-progress-ring/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover showing a gradient progress arc floating above a faint track circle, with three numbered steps: track, value and rotate.",
      caption: "A gradient arc set by --progress: 75, lifted above its track, beside the three build steps."
    },
    changelog: [
      { date: "2026-11-09", change: "Initial publication." }
    ]
  },
  {
    slug: "atomics-pause-spin-wait",
    title: "JavaScript Spin-Wait Lock with `Atomics.pause()`",
    excerpt: "Spin briefly with Atomics.pause(), then block with Atomics.wait().",
    description: "A copy-paste JavaScript spin-then-sleep lock using ES2027 Atomics.pause() and Atomics.wait() over a SharedArrayBuffer, with Node.js and browser worker examples.",
    category: ["JavaScript"],
    tags: ["javascript", "atomics", "sharedarraybuffer", "web-workers", "concurrency", "es2027", "nodejs"],
    image: {
      path: "/assets/img/goodies/snippets/atomics-pause-spin-wait/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Timeline of a JavaScript spin-wait lock: worker B spins with Atomics.pause() while worker A holds the lock, sleeps with Atomics.wait(), then wakes on notify() after unlock() and takes the lock.",
      caption: "Worker B spins, sleeps and wakes while worker A holds the lock."
    },
    changelog: [
      { date: "2026-11-14", change: "Initial publication." }
    ]
  },
  {
    slug: "uint8array-hex-encoding",
    title: "Bytes to Hex and Back with `Uint8Array.fromHex()` and `toHex()`",
    excerpt: "Convert bytes to hex and back without padStart loops.",
    description: "Encode bytes as hex with ES2026's Uint8Array toHex(), decode with fromHex() and setFromHex(), with SHA-256 digests, colours, error cases and a padStart fallback.",
    category: ["JavaScript"],
    tags: ["javascript", "es2026", "typed-arrays", "binary-data", "hex-encoding", "web-crypto", "polyfills"],
    image: {
      path: "/assets/img/goodies/snippets/uint8array-hex-encoding/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover titled Bytes to Hex and Back with Uint8Array.fromHex() and toHex(). Eight Uint8Array values, 72, 101, 108, 108, 111, 0, 255 and 10, sit above their two-digit hex pairs 48, 65, 6c, 6c, 6f, 00, ff and 0a, joined by a down arrow labelled toHex() and an up arrow labelled fromHex(), with the combined string 48656c6c6f00ff0a below.",
      caption: "Eight bytes and their two-digit hex pairs, forming the string 48656c6c6f00ff0a, converted both ways."
    },
    changelog: [
      { date: "2026-11-15", change: "Initial publication." }
    ]
  },
  {
    slug: "css-playing-paused-pseudo-classes",
    title: "`:playing` and `:paused`: Style Media by Playback State",
    excerpt: "Style audio and video players from their playback state.",
    description: "Style audio and video by playback state with CSS :playing, :paused, :buffering and :muted, plus :has() patterns and a JavaScript fallback.",
    category: ["CSS"],
    tags: ["css", "media-pseudo-classes", "pseudo-classes", "has-selector", "progressive-enhancement", "browser-support", "css-2027"],
    image: {
      path: "/assets/img/goodies/snippets/css-playing-paused-pseudo-classes/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for the :playing and :paused snippet: a code panel with .player:has(video:playing) and .player:has(video:paused) rules beside three stacked player layers labelled :playing, :paused, :seeking, :buffering, :stalled, :muted and :volume-locked.",
      caption: "Seven media pseudo-classes styling a player by its state, with no classes."
    },
    changelog: [
      { date: "2026-11-22", change: "Initial publication." }
    ]
  },
  {
    slug: "iterator-take-first-n-matches",
    title: "First N Matches from Any Iterable with `filter()` and `take()`",
    excerpt: "Get the first N matches and stop reading.",
    description: "Return the first N matches from any iterable with Iterator.from(), filter() and take(), stopping as soon as it has enough, even on infinite sequences.",
    link: {
      label: "Read the full tutorial: Iterator Helpers: Lazy Pipelines over Any Iterator",
      href: "/tutorial/iterator-helpers-lazy-pipelines"
    },
    category: ["JavaScript"],
    tags: ["javascript", "iterator-helpers", "lazy-evaluation", "generators", "es2025", "polyfills"],
    image: {
      path: "/assets/img/goodies/snippets/iterator-take-first-n-matches/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'First N Matches from Any Iterable', showing filter().slice() checking every value while filter().take(3) stops at the third match.",
      caption: "filter().take(3) stops at the third match after 3,000 checks, where filter().slice(0, 3) makes 1,000,000."
    },
    changelog: [
      { date: "2026-12-12", change: "Added cross-reference to post 'JavaScript Iterators vs Arrays: When Lazy Evaluation Wins'" },
      { date: "2026-12-01", change: "Initial publication." }
    ]
  },
  {
    slug: "intl-durationformat",
    title: "Format Durations in JavaScript with `Intl.DurationFormat`",
    excerpt: "Turn milliseconds into readable, localised durations in any language.",
    description: "Turn milliseconds into localised durations with Intl.DurationFormat: a ready-to-paste helper, four styles, fractional seconds and the zero-duration gotcha.",
    category: ["JavaScript"],
    tags: ["javascript", "modern-js", "intl", "i18n", "date-time", "browser-support"],
    image: {
      path: "/assets/img/goodies/snippets/intl-durationformat/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Format Durations in JavaScript with Intl.DurationFormat': 6,405,250 milliseconds split into 1 hour, 46 minutes and 45 seconds, then formatted in long, short, narrow and digital styles (1:46:45), and in French, German, Japanese and British English.",
      caption: "One duration, split first and then formatted four ways and in four locales by Intl.DurationFormat."
    },
    changelog: [
      { date: "2026-12-17", change: "Updated Safari support for Temporal to 27.3" },
      { date: "2026-12-13", change: "Added cross-reference to tutorial 'JavaScript Map `getOrInsert()` and `getOrInsertComputed()` Explained'" },
      { date: "2026-12-06", change: "Added cross-reference to tutorial 'The Temporal API: Dates and Time Zones Without the `Date` Pitfalls'" },
      { date: "2026-12-06", change: "Initial publication." }
    ]
  },
  {
    slug: "math-sumprecise-exact-sums",
    title: "Exact Floating-Point Sums with `Math.sumPrecise()`",
    excerpt: "Sum floats exactly, rounding once at the end.",
    description: "Sum numbers exactly with ES2026's Math.sumPrecise(): why reduce() drifts, -0 for empty input, strict types, a Neumaier fallback, and why money still needs integer cents.",
    link: {
      label: "Read the full post: What's New in ES2026",
      href: "/post/javascript/whats-new-in-es2026"
    },
    category: ["JavaScript"],
    tags: ["javascript", "math-sumprecise", "floating-point", "es2026", "polyfills"],
    image: {
      path: "/assets/img/goodies/snippets/math-sumprecise-exact-sums/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Exact Floating-Point Sums with Math.sumPrecise()': [0.1, 0.2, 0.3] summed with reduce(), which rounds after each addition and gives 0.6000000000000001, and with Math.sumPrecise(), which rounds once and gives 0.6. Smaller cards repeat the comparison for ten 0.1s, [1e20, 0.1, -1e20], reordered input and integer cents.",
      caption: "reduce() rounds after every addition and drifts to 0.6000000000000001; Math.sumPrecise() rounds once and returns 0.6."
    },
    changelog: [
      { date: "2026-12-16", change: "Added cross-reference to tutorial 'JavaScript `Float16Array`: Half-Precision Numbers Explained'" },
      { date: "2026-12-12", change: "Added cross-reference to tutorial 'BigInt-Safe JSON with `JSON.parse` Source Text and `JSON.rawJSON()`'" },
      { date: "2026-12-09", change: "Initial publication." }
    ]
  },
  {
    slug: "getorinsertcomputed-lazy-cache",
    title: "Lazy Caching in JavaScript with `getOrInsertComputed()`",
    excerpt: "Memoise functions and dedupe requests with getOrInsertComputed().",
    description: "Build lazy caches in JavaScript with ES2026 getOrInsertComputed(): memoised functions, WeakMap per-object caches and promise caches that dedupe requests.",
    link: {
      label: "Read the full tutorial: JavaScript Map `getOrInsert()` and `getOrInsertComputed()` Explained",
      href: "/tutorial/map-upsert-getorinsert"
    },
    category: ["JavaScript"],
    tags: ["javascript", "map-upsert", "memoization", "caching", "weakmap", "promises", "es2026"],
    image: {
      path: "/assets/img/goodies/snippets/getorinsertcomputed-lazy-cache/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for a JavaScript lazy caching snippet: a cache.getOrInsertComputed(key, fn) panel showing fibonacci(40) and getUser(42) as one MISS each followed by HITs from the cache, beside cards for memoize, a WeakMap per-object cache and a promise cache that evicts on rejection, on a dark green background.",
      caption: "Cache misses run fn(key) once; every hit reuses the stored result or promise."
    },
    changelog: [
      { date: "2026-12-13", change: "Initial publication." }
    ]
  },
  {
    slug: "error-iserror-cross-realm",
    title: "Reliable Error Detection in JavaScript with `Error.isError()`",
    excerpt: "Detect genuine JavaScript errors across iframes and realms.",
    description: "Detect genuine errors with ES2026's Error.isError(): why instanceof fails across iframes and node:vm realms, spoof-proof checks and a toString fallback.",
    link: {
      label: "Read the full post: What's New in ES2026",
      href: "/post/javascript/whats-new-in-es2026"
    },
    category: ["JavaScript"],
    tags: ["javascript", "error-handling", "error-iserror", "cross-realm", "nodejs", "es2026", "polyfills"],
    image: {
      path: "/assets/img/goodies/snippets/error-iserror-cross-realm/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Reliable Errors with Error.isError()': a TypeError from an iframe or node:vm realm crossing into your page, and a table comparing instanceof Error, a toString check and Error.isError() on that error and two lookalikes. Only Error.isError() gets all three right.",
      caption: "instanceof trusts the prototype, toString trusts the tag; Error.isError() gets every case right."
    },
    changelog: [
      { date: "2026-12-14", change: "Initial publication." }
    ]
  },
  {
    slug: "regexp-escape-user-input",
    title: "Escape User Input for JavaScript Regex with `RegExp.escape()`",
    excerpt: "Escape user input safely for JavaScript regex patterns.",
    description: "Escape user input for JavaScript regex with RegExp.escape(): a one-line fallback for older engines, a safe search highlighter and whole-word matching.",
    link: {
      label: "Read the full tutorial: Safer Dynamic Regex: RegExp.escape(), Modifiers and Duplicate Named Groups",
      href: "/tutorial/regexp-escape-and-modifiers"
    },
    category: ["JavaScript"],
    tags: ["javascript", "regex", "es2025", "secure-coding", "polyfills", "feature-detection"],
    image: {
      path: "/assets/img/goodies/snippets/regexp-escape-user-input/cover.webp",
      width: 1344,
      height: 896,
      type: "image/webp",
      alt: "Cover for 'Escape User Input for JavaScript Regex with RegExp.escape()': a search for c++ highlighting C++ and c++, wholeWord(\"c++\") skipping c++11, new RegExp(\"c++\") throwing a SyntaxError, RegExp.escape(\"c++\") returning \\x63\\+\\+, and a fallback for older engines.",
      caption: "Raw input throws; RegExp.escape() makes c++ match literally, even as a whole word, with a fallback for older engines."
    },
    changelog: [
      { date: "2026-12-15", change: "Initial publication." }
    ]
  },
  {
    slug: "iterator-concat-lazy-sequences",
    title: "Chain Iterables Lazily in JavaScript with `Iterator.concat()`",
    excerpt: "Chain arrays, sets and generators lazily without copying.",
    description: "Chain arrays, sets and generators lazily in JavaScript with ES2026's Iterator.concat(): spread vs yield* vs flatMap(), early exit, paging and a fallback.",
    link: {
      label: "Read the full post: What's New in ES2026",
      href: "/post/javascript/whats-new-in-es2026"
    },
    category: ["JavaScript"],
    tags: ["javascript", "iterator-sequencing", "iterator-helpers", "iterators", "generators", "lazy-evaluation", "es2026", "polyfills"],
    image: {
      path: "/assets/img/goodies/snippets/iterator-concat-lazy-sequences/cover.webp",
      width: 1536,
      height: 1024,
      type: "image/webp",
      alt: "Cover for 'Chain Iterables Lazily in JavaScript with Iterator.concat()': an array, a Set and map.values() joined into one iterator yielding 1 to 5 with nothing copied, beside cards on lazy opening, spread copies and a generator fallback.",
      caption: "One lazy iterator over an array, a Set and map values, each source opened only when reached."
    },
    changelog: [
      { date: "2026-12-19", change: "Initial publication." }
    ]
  }
];

// Array-order based rather than git-dated so the lookups stay client-safe — git can't be read in the browser.
export const { getBySlug: getSnippetBySlug, getNavigation: getSnippetNavigation } = createContentLookup(snippets);
