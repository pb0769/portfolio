import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "@playwright/test";
import { preview } from "vite";
import { NAV } from "../src/content.ts";

test("Lap navigation, deep links, keyboard and responsive layouts", async (t) => {
  const server = await preview({ preview: { host: "127.0.0.1", port: 4197 } });
  t.after(() => server.close());
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  t.after(() => browser.close());
  const page = await browser.newPage({ baseURL: server.resolvedUrls.local[0], reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", msg => {
    if (["error", "warning"].includes(msg.type())) errors.push(msg.text().slice(0, 120));
  });
  page.on("response", r => { if (r.status() >= 400) errors.push(r.url()); });

  await page.goto("/#experience");
  await page.locator(".pit-link.active").filter({ hasText: "Career" }).waitFor();
  assert.deepEqual(await page.locator("main section").evaluateAll(els => els.map(el => el.id)),
    NAV.map(item => item.id));
  const cards = page.locator(".pit-exp");
  assert.deepEqual(await cards.locator("h3").allTextContents(), ["Robotics Society, IIT Jodhpur", "Zeevron"]);
  assert.equal(await cards.first().locator(".live").count(), 1);
  assert.equal(await cards.last().locator(".live").count(), 0);
  await cards.locator("img").evaluateAll(els => Promise.all(els.map(el => el.decode())));
  assert.deepEqual(await cards.locator("img").evaluateAll(els => els.map(el =>
    [el.getAttribute("src"), getComputedStyle(el).objectFit])),
    [["/robotics-society.png", "contain"], ["/zeevron.png", "contain"]]);

  const sizes = [[1700,900],[1280,720],[1101,800],[1001,700],[981,742],[910,750],
    [821,1180],[820,1180],[700,960],[390,844],[320,680],[740,360]];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    const mobile = width <= 980;
    const burger = page.locator(".pit-burger");
    if (mobile) {
      await burger.click();
      await page.keyboard.press("Escape");
      assert.equal(await burger.getAttribute("aria-expanded"), "false");
    }
    for (const [i, item] of NAV.entries()) {
      if (mobile) await burger.click();
      await page.locator(mobile ? "#mobile-nav button" : ".pit-link").nth(i).click();
      await page.locator('.pit-link[aria-current="location"]').filter({ hasText: item.label }).waitFor({ state: "attached" });
      assert.ok(await page.locator("#" + item.id).evaluate(el =>
        el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0));
    }
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "cname");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), width + "px");
    const clipped = await page.locator(".pit-exp,.pit-stack,.pit-ach,.pit-form,.pit-field,.pit-proj,.pit-proj-btn,.pit-ccard")
      .evaluateAll(els => els.filter(el => el.scrollWidth > el.clientWidth + 2).map(el => el.className));
    assert.deepEqual(clipped, [], width + "px");
  }
  assert.deepEqual(errors, []);
});
