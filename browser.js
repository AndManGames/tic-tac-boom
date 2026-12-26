import { preview } from "vite";
import { cards } from "./cards/index.ts";
import { chromium } from "playwright";
import { strict as assert } from "node:assert";
const server = await preview({ preview: { host: "127.0.0.1", port: 4179 } });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 800 } }),
  errors = [];
page.on("pageerror", (e) => {
  errors.push(e.message);
  console.error(e);
});
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
page.setDefaultTimeout(6000);
const click = (s) => page.locator(s).first().click(),
  action = (a) => click(`[data-a="${a}"]`),
  tile = (i) => click(`[data-i="${i}"]`),
  shot = async (name) => {
    await page.waitForTimeout(380);
    await page.screenshot({ path: `shots/${name}.png` });
  },
  resize = (width, height) => page.setViewportSize({ width, height });
try {
  const base = server.resolvedUrls.local[0];
  const profile = await browser.newPage({
    hasTouch: true,
    reducedMotion: "reduce",
    viewport: { width: 320, height: 568 },
  });
  const requests = [];
  profile.on("request", (r) => requests.push(r.url()));
  await profile.goto(new URL("links/", base).href);
  await profile.evaluate(() => document.fonts.ready);
  assert.equal(await profile.locator("script").count(), 0);
  assert.ok(requests.every((url) => url.startsWith(base)));
  assert.ok(
    await profile.getByRole("img", { name: "Tic Tac Boom" }).isVisible(),
  );
  const repo = "https://github.com/AndManGames/tic-tac-boom";
  assert.deepEqual(
    await profile.locator("a").evaluateAll((links) => links.map((a) => a.href)),
    [base, repo, `${repo}/discussions/7`, `${repo}/blob/main/docs/origin.md`],
  );
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [844, 390],
    [1366, 800],
  ]) {
    await profile.setViewportSize({ width, height });
    assert.ok(
      await profile.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll("nav a")].every(
            (a) => a.offsetHeight >= 44,
          ),
      ),
    );
    if (width === 390)
      await profile.screenshot({ path: "shots/profile.png", fullPage: true });
  }
  await profile.locator("a.play").tap();
  await profile.locator('[data-a="learn"]').first().waitFor({ timeout: 6000 });
  await profile.close();
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  await shot("menu");
  await action("codex");
  await shot("library");
  assert.equal(await page.locator("[data-entry]").count(), cards.length);
  for (const [id] of cards.entries()) {
    await click(`[data-entry="${id}"]`);
    await click(".replay");
    await page.waitForSelector(".sample .impact");
    await click(".replay");
  }
  await resize(360, 640);
  await click('[data-entry="5"]');
  await shot("mobile-library");
  await action("menu");
  await action("settings");
  await click("[data-key=contrast]");
  await page.reload();
  await action("settings");
  assert(await page.isChecked("[data-key=contrast]"));
  await click("[data-key=reduced]");
  await action("back");
  await action("codex");
  await click(".replay");
  assert.equal(await page.locator(".impact").count(), 0);
  assert(await page.$("body.still.contrast"));
  await action("menu");
  await action("settings");
  await click("[data-key=reduced]");
  await click("[data-key=contrast]");
  await action("back");
  await resize(390, 844);
  await shot("mobile");
  await action("learn");
  assert.deepEqual(await page.locator(".player b").allTextContents(), [
    "0",
    "0",
  ]);
  await tile(17);
  const boom = page.locator('[data-card="0"]', { hasText: "Boom" }),
    cancel = page.locator('[data-a="cancel"]');
  await boom.click();
  await shot("target");
  await cancel.click();
  assert(await cancel.isHidden());
  await boom.click();
  assert(await cancel.isVisible());
  await page.keyboard.press("Escape");
  assert(await page.getByRole("dialog").isHidden());
  assert(await cancel.isHidden());
  assert(await page.locator('[data-i="18"]').isDisabled());
  assert(await boom.isVisible());
  await boom.click();
  assert(await cancel.isVisible());
  await tile(18);
  await page.waitForSelector('#info:text("gap")');
  assert.equal(await page.locator(".card.draw").count(), 1);
  assert.equal(await page.locator(".card:disabled").count(), 3);
  assert.match(await page.locator("#steps .current").textContent(), /Place/);
  await shot("draw");
  await tile(18);
  await page.waitForSelector(".lit");
  await page.waitForSelector('#info:text("Keep playing")');
  assert.equal(await page.locator(".player.p1 b").textContent(), "1");
  assert.equal(await page.locator('[data-i="16"] .piece').count(), 0);
  await tile(23);
  await tile(8);
  await page.waitForSelector(".result");
  await shot("training");
  await action("ai");
  await shot("difficulty");
  await action("d1");
  await page.waitForSelector(".card");
  await shot("play");
  await click(".tile.ok");
  await page.waitForSelector('#info:text("Thinking")');
  await page.waitForSelector(".card");
  await resize(844, 390);
  await shot("landscape");
  await action("pause");
  await action("menu");
  await resize(1280, 800);
  await action("local");
  await action("shared");
  // A 2px hover lift used to move the bottom edge out from under the pointer.
  const corner = page.locator('[data-i="16"].ok');
  await corner.waitFor();
  const bounds = await corner.boundingBox();
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height - 1,
  );
  await shot("shared");
  assert.deepEqual(await corner.boundingBox(), bounds, "Tile moved on hover");
  assert(await corner.evaluate((el) => el.matches(":hover")));
  for (const [w, h] of [
    [320, 568],
    [667, 375],
    [1024, 600],
    [1366, 768],
  ]) {
    await resize(w, h);
    await page.waitForTimeout(330);
    const clipped = await page
      .locator("#board,.card,#reserve,.card span")
      .evaluateAll((nodes) =>
        nodes.some((node) => {
          const r = node.getBoundingClientRect();
          return (
            r.left < 0 ||
            r.right > innerWidth + 1 ||
            r.bottom > innerHeight + 1 ||
            r.top < 0 ||
            node.scrollHeight > node.clientHeight + 3
          );
        }),
      );
    assert(!clipped, `Overflow at ${w}x${h}`);
  }
  await resize(1280, 800);
  assert.equal(await page.locator("#reserve span").count(), 3);
  const first = await page.locator(".player.on strong").textContent();
  await tile(24);
  await page.waitForSelector(".card");
  assert.notEqual(await page.locator(".player.on strong").textContent(), first);
  assert.equal(await page.locator(".panel").count(), 0);
  await action("pause");
  await action("menu");
  await action("local");
  await action("secret");
  await page.waitForSelector(".panel");
  assert.equal(await page.locator(".card").count(), 0);
  await page.waitForTimeout(1150);
  assert.equal(await page.locator(".timer b").textContent(), "10");
  await action("resume");
  await shot("desktop");
  // Fill independent X and O lanes; avoid early lines until both expansions.
  const seq = [
    16, 17, 25, 23, 30, 32, 24, 8, 10, 12, 15, 19, 29, 33, 37, 39, 40,
  ];
  for (let k = 0; k < 60; k++) {
    if (k) await page.waitForSelector(".panel,.result");
    if (await page.$(".result")) break;
    if (k) await action("resume");
    if (k === 7) await shot("mayhem");
    if (k === 17) {
      await resize(360, 640);
      await shot("boom");
    }
    const id = seq[k];
    if (id !== undefined && (await page.$(`[data-i="${id}"].ok`)))
      await tile(id);
    else await click(".tile.ok");
  }
  await page.waitForSelector(".result");
  await shot("result");
  assert.equal(await page.locator('[data-a="invite"]').count(), 0);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "share", {
      value: async (data) => {
        window.shared = data;
      },
    });
  });
  await action("share");
  const localResult = await page.evaluate(() => window.shared);
  assert.match(localResult.text, /Local 2P/);
  assert.equal(localResult.url, server.resolvedUrls.local[0]);
  await action("again");
  await action("resume");
  assert.equal(await page.locator(".tile.ok").count(), 9);
  await action("pause");
  await action("menu");
  await action("ai");
  await action("d2");
  await page.waitForSelector(".card");
  await click(".card");
  await action("cancel");
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await action("resume");
  await page.waitForFunction(
    () => document.querySelector("#info")?.textContent.includes("Time up"),
    null,
    { timeout: 13000, polling: "raf" },
  );
  for (let k = 0; k < 50; k++) {
    await page.waitForSelector(".card,.result", { timeout: 9000 });
    if (await page.$(".result")) break;
    await click(".tile.ok");
  }
  await page.waitForSelector(".result");
  await action("invite");
  const invitation = await page.evaluate(() => window.shared);
  assert.match(
    new URL(invitation.url).hash,
    /^#v1\/friend\/2\/[12]\/[0-9a-f]{8}(?:\/\d+)?$/,
  );
  await action("menu");
  await action("ai");
  await action("d0");
  await page.waitForSelector(".card");
  await action("pause");
  await action("menu");
  assert.deepEqual(errors, []);
  console.log("Production Chromium flows passed");
} catch (e) {
  await shot("failure");
  throw e;
} finally {
  await browser.close();
  await server.close();
}
