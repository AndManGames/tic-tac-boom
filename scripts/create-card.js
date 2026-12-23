import { mkdirSync, writeFileSync } from "node:fs";
import { format } from "prettier";

const slug = process.argv[2];
if (
  !slug ||
  !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(slug) ||
  slug.length > 40
) {
  console.error(
    "Usage: npm run create:card -- quick-thaw (lowercase kebab-case)",
  );
  process.exit(1);
}
const name = slug
  .split("-")
  .map((s) => s[0].toUpperCase() + s.slice(1))
  .join(" ");
const dir = `cards/${slug}`;
const source = `import type { Card } from "../card.ts";
import { ids } from "../../board.ts";

// Starter effect: thaw one frozen cell. Replace the mechanic, art and test together.
const card: Card = {
  name: "${name}",
  summary: "Thaw a frozen tile",
  unavailable: "No frozen tile",
  rarity: 1,
  phase: 1,
  weight: 5,
  drawable: ({ b }) => b.some(v => v < -3),
  targets: ({ b }) => ids.filter(i => b[i] < -3).map(i => [i]),
  apply({ b }, [i]) { b[i] = 0; },
  color: "#68eaff",
  art: '<path d="M36 5L65 36 36 67 7 36Z"/><circle cx="36" cy="36" r="11" fill="white"/>',
  rule: "Remove the ice. You can place here immediately.",
  setupExample(b) { b[24] = -5; },
  t: [24],
};
export default card;`;
const test = `import test from "node:test";
import assert from "node:assert/strict";
import { start } from "../../engine.ts";
import card from "./card.ts";

test("${name} only thaws ice", () => {
  const game = start(42);
  assert.deepEqual(card.targets(game), []);
  game.b[24] = -5;
  assert.deepEqual(card.targets(game), [[24]]);
  card.apply(game, [24]);
  assert.equal(game.b[24], 0);
});`;
try {
  mkdirSync(dir);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error(`${dir} already exists. Nothing overwritten.`);
  process.exit(1);
}
for (const [file, text] of [
  ["card.ts", source],
  ["card.test.ts", test],
]) {
  writeFileSync(
    `${dir}/${file}`,
    await format(text, { parser: "typescript" }),
    { flag: "wx" },
  );
}
console.log(
  `Created ${dir}. Draft only: see docs/adding-a-card.md to register and play it.`,
);
