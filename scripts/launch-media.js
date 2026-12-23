import { chromium } from "playwright";
import { preview } from "vite";
import { copyFile, unlink } from "node:fs/promises";

// Local capture only. No account, upload, hosted service or external artwork.
const server = await preview({ preview: { host: "127.0.0.1", port: 4196 } });
const browser = await chromium.launch();
const url = server.resolvedUrls.local[0];
async function open(page) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}
async function target(page) {
  await page.click('[data-a="learn"]');
  await page.click('[data-i="17"]');
  await page.click('[data-card="0"]');
  await page.mouse.move(0, 0);
  await page.waitForTimeout(360);
}
try {
  const card = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await open(card);
  const logo = await card.locator(".logo").evaluate((e) => e.outerHTML);
  await target(card);
  // Compose a link preview from the actual rendered logo and training position.
  await card.evaluate((logo) => {
    const grid = document.querySelector("#board").outerHTML;
    document.querySelector("main").innerHTML =
      `<div class="poster">${logo}<h1>THREE IN A ROW.<br><em>THEN IT EXPLODES.</em></h1><div class="eyebrow">12 abilities · Daily challenge</div></div>${grid}`;
  }, logo);
  await card.addStyleTag({
    content: `main{display:flex;align-items:center;justify-content:space-evenly}.poster{text-align:center}.poster .logo{width:534px} .poster h1{font-size:64px;margin:12px auto 28px}.poster .eyebrow{font-size:16px;color:#75efff} #board.n3{width:468px;rotate:4deg} .grid{opacity:.55}`,
  });
  await card.waitForTimeout(380);
  await card.screenshot({ path: "public/social.jpg", quality: 92 });
  await card.close();

  // Silent vertical gameplay capture. Keep UI readable on a phone-sized screen.
  const page = await browser.newPage({
    viewport: { width: 720, height: 1280 },
    recordVideo: { dir: "shots/", size: { width: 720, height: 1280 } },
  });
  await open(page);
  await page.waitForTimeout(1200);
  await target(page);
  await page.waitForTimeout(1000);
  await page.click('[data-i="18"]');
  await page.waitForSelector('#info:text("gap")');
  await page.waitForTimeout(500);
  await page.click('[data-i="18"]');
  await page.waitForSelector('#info:text("Keep playing")');
  await page.waitForTimeout(850);
  await page.click('[data-a="menu"]');
  await page.click('[data-a="daily"]');
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1800);
  const video = page.video();
  await page.close();
  const path = await video.path();
  await copyFile(path, "docs/images/first-point.webm");
  await unlink(path);
  console.log(
    "Saved public/social.jpg and docs/images/first-point.webm. Rebuild before serving the new image.",
  );
} finally {
  await browser.close();
  await server.close();
}
