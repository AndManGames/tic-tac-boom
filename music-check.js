import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4188 } }),
  browser = await chromium.launch({
    args: ["--autoplay-policy=user-gesture-required"],
  });
try {
  const p = await browser.newPage();
  await p.addInitScript(() => {
    window.notes = 0;
    window.contexts = [];
    window.AudioContext = class extends AudioContext {
      constructor() {
        super();
        contexts.push(this);
      }
      createOscillator() {
        notes++;
        return super.createOscillator();
      }
    };
  });
  await p.goto(server.resolvedUrls.local[0]);
  const click = (a) => p.click(`[data-a=${a}]`);
  async function playing() {
    await p.waitForTimeout(360);
    const first = await p.evaluate(() => notes);
    await p.waitForTimeout(760);
    return p.evaluate(
      (n) =>
        notes > n && contexts.length === 1 && contexts[0].state === "running",
      first,
    );
  }
  await p.mouse.click(4, 4);
  const home = await playing();
  await click("ai");
  const menu = await playing();
  await click("menu");
  await click("settings");
  const music = await p.locator("[data-key=music]");
  await music.fill("0");
  assert.equal(await playing(), false);
  await music.fill("35");
  assert.equal(await playing(), true);
  await click("back");
  await click("local");
  if (await p.$("[data-a=secret]")) await click("secret");
  await p.waitForSelector("[data-a=resume]");
  const handoff = await playing();
  await click("resume");
  const game = await playing();
  await click("pause");
  const paused = await playing();
  console.log({ home, menu, handoff, game, paused });
  assert(home && menu && handoff && game && !paused);
} finally {
  await browser.close();
  await server.close();
}
