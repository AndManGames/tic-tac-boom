import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";

// Exercise the real distribution under a project subpath, as on GitHub Pages.
const server = await preview({
  base: "/tic-tac-boom/",
  preview: { host: "127.0.0.1", port: 4193 },
});
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
page.setDefaultTimeout(9000);
const click = (a) => page.click(`[data-a="${a}"]`);
const opening = () => page.locator(".card b").allTextContents();
const shot = (name) => page.screenshot({ path: `shots/${name}.png` });
async function fits(width, height) {
  await page.setViewportSize({ width, height });
  const clipped = await page.locator("button").evaluateAll((buttons) =>
    buttons
      .filter((button) => {
        const r = button.getBoundingClientRect();
        return (
          r.left < 0 ||
          r.right > innerWidth + 1 ||
          r.top < 0 ||
          r.bottom > innerHeight + 1 ||
          button.scrollWidth > button.clientWidth + 1
        );
      })
      .map((button) => button.dataset.a),
  );
  assert.deepEqual(
    clipped,
    [],
    `Clipped buttons at ${width}×${height}: ${clipped}`,
  );
}
try {
  await page.clock.setFixedTime(new Date("2026-12-22T12:00:00Z"));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
      },
    });
  });
  await page.goto(`${base}?private=omit`);
  await page.evaluate(() => document.fonts.ready);
  await fits(320, 568);
  await fits(568, 320);
  await click("friend");
  await fits(568, 320);
  await click("invite");
  const text = await page.evaluate(() => window.copied);
  const url = text.split("\n").at(-1);
  assert.equal(new URL(url).pathname, "/tic-tac-boom/");
  assert.equal(new URL(url).search, "");
  assert.match(new URL(url).hash, /^#v1\/friend\/1\/1\/[0-9a-f]{8}$/);
  await click("start-run");
  const hand = await opening();
  assert.equal(hand.length, 3);
  await page.goto(url);
  await click("start-run");
  assert.deepEqual(await opening(), hand);
  await click("pause");
  await click("menu");
  await page.goto(`${base}#v99/daily/2026-12-22`);
  await page.waitForSelector(".brief");
  assert.match(await page.locator("h1").textContent(), /unavailable/);
  await click("menu");
  await fits(390, 844);
  await click("daily");
  await shot("daily");
  await click("start-run");
  assert.deepEqual(await opening(), ["Swap", "Shield", "Magnet"]);
  // Pin v1's AI and opening across browser builds, not a mocked game state.
  for (const [slot, ...cells] of [
    [-1, 24],
    [1, 25],
    [-1, 18],
    [2, 25, 17],
    [-1, 16],
    [-1, 24],
    [2, 24],
    [-1, 17],
    [2, 15],
    [-1, 18],
    [2, 15, 22],
    [-1, 16],
    [-1, 12],
  ]) {
    if (slot >= 0) await page.click(`[data-card="${slot}"]:enabled`);
    for (const id of cells) await page.click(`[data-i="${id}"].ok`);
  }
  await page.waitForSelector(".result");
  assert.match(await page.locator(".record").textContent(), /15 turns/);
  await page.waitForTimeout(600);
  await shot("daily-result");
  await fits(320, 568);
  await fits(568, 320);
  await shot("daily-landscape");
  await click("share");
  assert.equal(
    await page.evaluate(() => window.copied),
    `Daily Boom · 2026-12-22\nVictory vs Normal · X 3 : 2 O · 15 turns\n${base}#v1/daily/2026-12-22`,
  );
  await click("invite");
  const invite = await page.evaluate(() => window.copied.split("\n").at(-1));
  assert.equal(invite, `${base}#v1/daily/2026-12-22/15`);
  await click("again");
  assert.deepEqual(await opening(), ["Swap", "Shield", "Magnet"]);
  await click("pause");
  await click("menu");
  await page.goto(invite);
  await page.reload();
  assert.match(
    await page.locator(".mission").textContent(),
    /friend won in 15 turns/,
  );
  assert.match(await page.locator(".record").textContent(), /15 turns/);
  await page.evaluate(() =>
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data) => {
        window.payload = data;
      },
    }),
  );
  await click("invite");
  assert.equal(
    await page.evaluate(() => window.payload.url),
    `${base}#v1/daily/2026-12-22`,
  );
  await page.evaluate(() => {
    Object.defineProperty(navigator, "share", {
      value: async () => {
        throw new DOMException("Canceled", "AbortError");
      },
      configurable: true,
    });
    window.copied = "untouched";
  });
  await click("invite");
  assert.equal(await page.evaluate(() => window.copied), "untouched");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "share", { value: undefined });
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await click("invite");
  assert.match(
    await page.locator("textarea").inputValue(),
    /daily\/2026-12-22$/,
  );
  await click("menu");
  await page.clock.setFixedTime(new Date("2026-12-23T00:00:01Z"));
  await click("daily");
  assert.match(await page.locator(".mission").textContent(), /2026-12-23/);
  assert.equal(await page.locator(".record").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "Friend invitation, deterministic Daily Boom, retry, sharing and UTC rollover passed",
  );
} catch (e) {
  await shot("challenge-failure");
  throw e;
} finally {
  await browser.close();
  await server.close();
}
