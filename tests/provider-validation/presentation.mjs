import assert from "node:assert/strict";
import { chromium } from "playwright";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.cwd() + "/");
const url = (s) => new URL(s, root).href;
const rows = JSON.parse(
  fs.readFileSync("presentation/selection-index.json"),
).templates;
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const errors = [];
try {
  const ctx = await browser.newContext({ hasTouch: true });
  ctx.on("page", (p) => p.on("pageerror", (e) => errors.push(e.message)));
  const p = await ctx.newPage();
  p.setDefaultTimeout(4000);
  const deck = p.locator("deck-stage");
  const key = (k) => p.keyboard.press(k);
  const index = () => deck.evaluate((d) => d.index);
  for (const row of rows.filter((r) => r.deck || r.colors)) {
    await p.goto(
      url("presentation/" + (row.deck || "study.html?id=" + row.id)),
    );
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForFunction(
        () =>
          Math.abs(
            document.querySelector("[data-deck-active]").getBoundingClientRect()
              .width - Math.min(innerWidth, (innerHeight * 16) / 9),
          ) < 1,
      );
      const overflow = await deck.evaluate((d) =>
        [...d.children]
          .filter(
            (s) =>
              s.scrollHeight > s.clientHeight + 1 ||
              s.scrollWidth > s.clientWidth + 1,
          )
          .map((s) => s.dataset.screenLabel),
      );
      assert.deepEqual(overflow, [], row.id + " overflow " + overflow);
    }
  }
  console.log("Stage and page bounds OK");
  await p.setViewportSize({ width: 1280, height: 720 });
  await p.goto(url("presentation/examples/findfire.html"));
  await key("ArrowRight");
  await p.getByText("02　测量").click();
  assert.match(await p.locator("output").textContent(), /网络/);
  await p.goto(url(process.argv[2] || "presentation/examples/freeform.html"));
  await key("End");
  assert.equal(await index(), 2);
  await key("Home");
  assert.equal(await index(), 0);
  assert.ok(
    await p
      .locator('svg[viewBox="0 0 900 900"]')
      .evaluate((s) => s.getAnimations().length),
  );
  await key("Space");
  await key("Space");
  assert.equal(await index(), 1);
  assert.equal(await deck.evaluate((d) => d.revealed), 1);
  await key("ArrowLeft");
  await p.mouse.move(640, 710);
  await p.getByTitle("Fullscreen", { exact: true }).click();
  assert.ok(await p.evaluate(() => !!document.fullscreenElement));
  await p.evaluate(() => document.exitFullscreen());
  await p.evaluate(() => document.activeElement.blur());
  const popup = p.waitForEvent("popup");
  await key("p");
  const speaker = await popup;
  speaker.setDefaultTimeout(4000);
  await speaker.locator("#practice").click();
  await speaker.locator("#next").click();
  assert.equal(await index(), 1);
  await speaker.locator("p").getByText(/空格/).waitFor();
  await speaker
    .frameLocator("iframe")
    .first()
    .locator('[data-deck-active][data-deck-slide="1"]')
    .waitFor();
  await speaker
    .frameLocator("iframe")
    .last()
    .locator('[data-deck-active][data-deck-slide="2"]')
    .waitFor();
  await speaker.locator("#next").click();
  await speaker
    .frameLocator("iframe")
    .first()
    .locator("[data-step]")
    .first()
    .waitFor();
  await speaker.locator("#pen").click();
  const rect = await speaker.locator("canvas").boundingBox();
  await speaker.mouse.move(rect.x + 10, rect.y + 10);
  await speaker.mouse.down();
  await speaker.mouse.move(rect.x + 130, rect.y + 130);
  await speaker.mouse.up();
  const drawn = () =>
    deck
      .locator("canvas")
      .evaluate((c) =>
        c
          .getContext("2d")
          .getImageData(0, 0, c.width, c.height)
          .data.some(Boolean),
      );
  assert.ok(await drawn());
  await speaker.locator("#clear").click();
  assert.ok(!(await drawn()));
  await speaker.locator("#laser").click();
  await speaker.mouse.move(rect.x + 80, rect.y + 100);
  assert.ok(await drawn());
  await speaker.waitForFunction(
    () => document.querySelector("time").textContent !== "00:00",
  );
  await speaker.locator("details button").last().click();
  assert.equal(await index(), 2);
  await speaker.close();
  console.log("Keys, steps, fullscreen, speaker, rehearsal, annotation OK");
  await p.evaluate(async () => {
    const v = document.createElement("video");
    v.controls = true;
    v.muted = true;
    v.volume = 0.4;
    document.querySelector("[data-deck-active]").append(v);
    const canvas = document.createElement("canvas");
    v.srcObject = canvas.captureStream(10);
    canvas.getContext("2d").fillRect(0, 0, 20, 20);
    await v.play();
  });
  assert.deepEqual(
    await p.locator("video").evaluate((v) => [v.paused, v.volume]),
    [false, 0.4],
  );
  await key("Home");
  assert.ok(await p.locator("video").evaluate((v) => v.paused));
  const cdp = await ctx.newCDPSession(p);
  for (const [type, x] of [
    ["touchStart", 920],
    ["touchMove", 300],
    ["touchEnd", 0],
  ])
    await cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x ? [{ x, y: 300 }] : [],
    });
  assert.equal(await index(), 1);
  await p.goto(url("showcase/index.html"));
  await p.evaluate(async () => {
    for (const row of catalog) {
      for (const src of row.images || []) {
        const image = new Image();
        image.src = "../presentation/" + src;
        await image.decode();
      }
    }
  });
  await p.getByRole("button", { name: "设计系统", exact: true }).click();
  assert.equal(await p.locator("figure").count(), 4);
  await p.getByRole("button", { name: "Bold", exact: true }).click();
  assert.equal(
    await p.locator("figure").count(),
    rows.filter((r) => r.group === "Bold").length,
  );
  await p.locator("figure").first().click();
  await p.locator("dialog button").last().click();
  await p.locator("dialog img").evaluate((i) => i.decode());
  await key("Escape");
  await p.locator("input").fill("orbit");
  assert.equal(await p.locator("figure").count(), 1);
  assert.deepEqual(errors, []);
  console.log("Media, touch and Gallery OK");
} finally {
  await browser.close();
}
