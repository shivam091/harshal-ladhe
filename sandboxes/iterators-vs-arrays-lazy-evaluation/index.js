import "./shared/playground.css";
import "./shared/tabs.css";
import "./styles.css";
import { initTabs } from "./shared/tabs.js";

const $ = (id) => document.getElementById(id);
const LIMIT = 10;
const TIMED_RUNS = 5;

const hasIteratorHelpers =
  typeof Iterator === "function" &&
  typeof Iterator.from === "function" &&
  typeof Iterator.prototype.take === "function";

initTabs("#mode-switch .tab");

/* ---------- Trade-off Lab ---------- */

// Source arrays are cached per size, so changing the job doesn't rebuild a million numbers every time.
const dataCache = new Map();
function getData(size) {
  if (!dataCache.has(size)) dataCache.set(size, Array.from({ length: size }, (_, i) => i));
  return dataCache.get(size);
}

function readJob() {
  const every = Number($("match-select").value);
  return {
    size: Number($("size-select").value),
    every,
    need: $("need-select").value,
    // 1 in 3 keeps 2, 5, 8, ...; 1 in 1,000 keeps 999, 1999, ... so the first match is far into the data.
    keep: (n) => n % every === every - 1,
    double: (n) => n * 2
  };
}

function showLabCode() {
  const { need, every } = readJob();
  const keepCode = `const keep = (n) => n % ${every} === ${every - 1};`;
  const lines =
    need === "first"
      ? [
          keepCode,
          "const double = (n) => n * 2;",
          "",
          `data.filter(keep).map(double).slice(0, ${LIMIT});                // array methods`,
          `data.values().filter(keep).map(double).take(${LIMIT}).toArray(); // iterator helpers`,
          `for (const n of data) { if (keep(n)) { out.push(double(n)); if (out.length === ${LIMIT}) break; } }`
        ]
      : [
          keepCode,
          "const double = (n) => n * 2;",
          "",
          "data.filter(keep).map(double).reduce((a, b) => a + b, 0);          // array methods",
          "data.values().filter(keep).map(double).reduce((a, b) => a + b, 0); // iterator helpers",
          "for (const n of data) if (keep(n)) sum += double(n);              // plain loop"
        ];
  $("lab-code").textContent = lines.join("\n");
}

/*
  The three approaches, each written twice: `run` is the plain version that gets timed, and `count`
  is an instrumented copy that tallies source reads and callback calls without slowing the timed runs.
*/
const APPROACHES = [
  {
    name: "Array methods",
    intermediateArrays: 2,
    run({ keep, double, need }, data) {
      const mapped = data.filter(keep).map(double);
      return need === "first" ? mapped.slice(0, LIMIT) : mapped.reduce((a, b) => a + b, 0);
    },
    count({ keep, double, need }, data, tally) {
      // filter() reads every element of the source; map() then reads the filtered array, not the source.
      tally.reads += data.length;
      const mapped = data.filter(tally.wrap(keep)).map(tally.wrap(double));
      return need === "first" ? mapped.slice(0, LIMIT) : mapped.reduce((a, b) => a + b, 0);
    }
  },
  {
    name: "Iterator helpers",
    intermediateArrays: 0,
    needsHelpers: true,
    run({ keep, double, need }, data) {
      const chain = data.values().filter(keep).map(double);
      return need === "first" ? chain.take(LIMIT).toArray() : chain.reduce((a, b) => a + b, 0);
    },
    count({ keep, double, need }, data, tally) {
      // A hand-written iterator over the array that counts each value it hands to filter().
      let index = 0;
      const source = {
        next() {
          if (index >= data.length) return { value: undefined, done: true };
          tally.reads += 1;
          return { value: data[index++], done: false };
        },
        return() {
          return { value: undefined, done: true };
        }
      };
      const chain = Iterator.from(source).filter(tally.wrap(keep)).map(tally.wrap(double));
      return need === "first" ? chain.take(LIMIT).toArray() : chain.reduce((a, b) => a + b, 0);
    }
  },
  {
    name: "for...of loop",
    intermediateArrays: 0,
    run({ keep, double, need }, data) {
      if (need === "first") {
        const out = [];
        for (const n of data) {
          if (keep(n)) {
            out.push(double(n));
            if (out.length === LIMIT) break;
          }
        }
        return out;
      }
      let sum = 0;
      for (const n of data) if (keep(n)) sum += double(n);
      return sum;
    },
    count(job, data, tally) {
      const keep = tally.wrap(job.keep);
      const double = tally.wrap(job.double);
      const out = [];
      let sum = 0;
      for (const n of data) {
        tally.reads += 1;
        if (keep(n)) {
          if (job.need === "first") {
            out.push(double(n));
            if (out.length === LIMIT) break;
          } else {
            sum += double(n);
          }
        }
      }
      return job.need === "first" ? out : sum;
    }
  }
];

function createTally() {
  const tally = { reads: 0, calls: 0 };
  tally.wrap = (fn) => (value) => {
    tally.calls += 1;
    return fn(value);
  };
  return tally;
}

// One warm-up run so the engine has compiled the code, then the median of several timed runs.
function timeMedian(fn) {
  fn();
  const samples = [];
  for (let i = 0; i < TIMED_RUNS; i++) {
    const start = performance.now();
    fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  return samples[Math.floor(samples.length / 2)];
}

const formatCount = (n) => n.toLocaleString("en-GB");
const formatMs = (ms) => (ms < 0.1 ? `${ms.toFixed(3)} ms` : `${ms.toFixed(1)} ms`);

function renderRows(rows) {
  // Highlight the lowest value per column, unless every approach is tied and there's nothing to compare.
  const best = {};
  for (const key of ["reads", "calls", "arrays", "ms"]) {
    const values = rows.filter((row) => row.supported).map((row) => row[key]);
    const min = Math.min(...values);
    best[key] = values.every((value) => value === min) ? null : min;
  }

  const cell = (row, key, text) => {
    const td = document.createElement("td");
    td.textContent = text;
    if (best[key] !== null && row[key] === best[key]) td.className = "best";
    return td;
  };

  $("lab-body").replaceChildren(
    ...rows.map((row) => {
      const tr = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = row.name;
      tr.append(name);
      if (!row.supported) {
        const td = document.createElement("td");
        td.colSpan = 4;
        td.textContent = "not supported in this browser";
        tr.append(td);
        return tr;
      }
      tr.append(
        cell(row, "reads", formatCount(row.reads)),
        cell(row, "calls", formatCount(row.calls)),
        cell(row, "arrays", String(row.arrays)),
        cell(row, "ms", formatMs(row.ms))
      );
      return tr;
    })
  );
}

function explain(job, rows) {
  const [array, lazy] = rows;
  const lines = [];
  if (job.need === "first") {
    if (lazy.supported) {
      lines.push(
        `Iterator helpers read ${formatCount(lazy.reads)} of ${formatCount(job.size)} values, then take(${LIMIT}) closed the source.`,
        `Array methods read all ${formatCount(array.reads)}, built 2 intermediate arrays and then kept ${LIMIT} results.`
      );
    }
    lines.push(`The loop stopped at the same point as the iterator, calling the same two functions but with no next() calls or result objects in between.`);
    if (job.every === 1000) {
      lines.push(`Matches are rare, so even the lazy version has to read far into the data: the saving shrinks as matches get rarer.`);
    }
  } else {
    lines.push(`Every value is needed, so laziness has nothing to skip: all three read all ${formatCount(job.size)} values.`);
    if (lazy.supported) {
      const ratio = lazy.ms / array.ms;
      lines.push(
        ratio > 1.05
          ? `Iterator helpers took about ${ratio.toFixed(1)}× as long as array methods here: per-value next() calls and result objects cost more than they save.`
          : `Iterator helpers were about as fast as array methods on this run. Rerun it: the gap varies between runs and engines.`
      );
    }
    lines.push(`The loop is usually fastest: it calls the same two functions, but has no next() calls, result objects or arrays in between.`);
  }
  lines.push("", "Timings are from this browser on this run. Rerun a few times; counts never change, timings do.");
  return lines.join("\n");
}

function runLab() {
  const job = readJob();
  const data = getData(job.size);
  showLabCode();
  $("run-btn").disabled = true;
  $("lab-readout").textContent = "Running…";

  // Let the "Running…" message paint before the timed runs block the main thread.
  setTimeout(() => {
    const rows = APPROACHES.map((approach) => {
      const supported = !approach.needsHelpers || hasIteratorHelpers;
      if (!supported) return { name: approach.name, supported };
      const tally = createTally();
      approach.count(job, data, tally);
      return {
        name: approach.name,
        supported,
        reads: tally.reads,
        calls: tally.calls,
        arrays: approach.intermediateArrays,
        ms: timeMedian(() => approach.run(job, data))
      };
    });
    renderRows(rows);
    $("lab-readout").textContent = explain(job, rows);
    $("run-btn").disabled = false;
  }, 30);
}

["size-select", "match-select", "need-select"].forEach((id) => $(id).addEventListener("change", showLabCode));
$("run-btn").addEventListener("click", runLab);
showLabCode();

/* ---------- Pitfalls ---------- */

/*
  Each pitfall shows its code and then runs the equivalent for real, logging what happens in order.
  The early-exit source is a hand-written iterator object rather than a `function*`, which the
  sandbox's bundler doesn't handle; its return() is where a generator's finally block would run.
*/
const PITFALLS = {
  oneShot: {
    code: [
      "const evens = [1, 2, 3, 4].values().filter((n) => n % 2 === 0);",
      "",
      "console.log([...evens]);",
      "console.log([...evens]);",
      "",
      "// Fix: collect once with toArray(), then read the array as often as you like."
    ],
    run(log) {
      const evens = [1, 2, 3, 4].values().filter((n) => n % 2 === 0);
      log(`first read:  [${[...evens].join(", ")}]`);
      log(`second read: [${[...evens].join(", ")}]  ← no error, the iterator is already used up`);
      const evensArray = [1, 2, 3, 4].values().filter((n) => n % 2 === 0).toArray();
      log(`with toArray(): [${evensArray.join(", ")}], then [${evensArray.join(", ")}] again`);
    }
  },
  liveData: {
    code: [
      "const items = [1, 2];",
      "const doubled = items.values().map((n) => n * 2);",
      "",
      "items.push(3); // after the pipeline was built",
      "console.log(doubled.toArray());"
    ],
    run(log) {
      const items = [1, 2];
      const doubled = items.values().map((n) => {
        log(`map(${n}) runs now, during toArray()`);
        return n * 2;
      });
      log("pipeline built: nothing has run yet");
      items.push(3);
      log("items.push(3)");
      log(`toArray() → [${doubled.toArray().join(", ")}]  ← includes the 3 pushed afterwards`);
    }
  },
  errorTiming: {
    code: [
      "const pipeline = [1, 2, 3, 4].values().map((n) => {",
      "  if (n === 3) throw new Error(\"bad value: 3\");",
      "  return n * 10;",
      "});",
      "// ...possibly far away, later:",
      "pipeline.toArray();"
    ],
    run(log) {
      const pipeline = [1, 2, 3, 4].values().map((n) => {
        log(`map(${n})`);
        if (n === 3) throw new Error("bad value: 3");
        return n * 10;
      });
      log("pipeline built: no error yet, map() hasn't run");
      try {
        pipeline.toArray();
      } catch (error) {
        log(`caught at toArray(), not where map() was written: ${error.message}`);
      }
    }
  },
  earlyExit: {
    code: [
      "function* records() {",
      "  try {",
      "    for (let id = 1; ; id++) yield { id };",
      "  } finally {",
      "    console.log(\"cleanup: close the file or connection\");",
      "  }",
      "}",
      "",
      "records().filter((r) => r.id % 2 === 0).take(2).toArray();"
    ],
    run(log) {
      let id = 0;
      const records = {
        next() {
          id += 1;
          log(`source → record ${id}`);
          return { value: { id }, done: false };
        },
        return() {
          log("return() called → cleanup: close the file or connection");
          return { value: undefined, done: true };
        }
      };
      const result = Iterator.from(records)
        .filter((record) => record.id % 2 === 0)
        .take(2)
        .toArray();
      log(`result: ids ${result.map((record) => record.id).join(", ")}; the endless source was closed, not drained`);
    }
  }
};

function runPitfall(key) {
  const pitfall = PITFALLS[key];
  const lines = [];
  const log = (line) => lines.push(line);
  document.querySelectorAll(".pitfall-btn").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.pitfall === key));
  });
  $("pitfall-code").textContent = pitfall.code.join("\n");
  pitfall.run(log);
  $("pitfall-readout").textContent = lines.join("\n");
}

document.querySelectorAll(".pitfall-btn").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => runPitfall(button.dataset.pitfall));
});

if (!hasIteratorHelpers) {
  $("support-tip").hidden = false;
  document.querySelectorAll(".pitfall-btn").forEach((button) => {
    button.disabled = true;
  });
}
