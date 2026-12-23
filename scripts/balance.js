import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import assert from "node:assert/strict";

const baseline = "simulation.json";
const previous = JSON.parse(readFileSync(baseline, "utf8"));
const result = JSON.parse(
  execFileSync(process.execPath, ["sim.ts", "2400"], { encoding: "utf8" }),
);
assert.equal(result.completed, 2400);
assert.equal(result.invalid, 0);
assert.equal(result.stalls, 0);
const summary = [
  "### Balance · 2,400 seeded matches",
  "| Metric | Committed | Current |",
  "| --- | ---: | ---: |",
  ...[
    ["Mean turns", (r) => r.turns.mean.toFixed(2)],
    ["Starter wins", (r) => `${(r.firstWinRate * 100).toFixed(2)}%`],
    ["Grid recoveries", (r) => r.resets],
    ["Combos", (r) => r.combos],
  ].map(
    ([label, value]) => `| ${label} | ${value(previous)} | ${value(result)} |`,
  ),
].join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
if (!isDeepStrictEqual(previous, result)) {
  if (process.argv[2] === "--update") {
    writeFileSync(baseline, JSON.stringify(result, null, 2) + "\n");
    console.log("Updated simulation.json. Review the diff before committing.");
  } else {
    console.error(
      "Balance report changed. Investigate first. For intentional changes run npm run balance:update and explain the diff in the PR.",
    );
    process.exitCode = 1;
  }
}
