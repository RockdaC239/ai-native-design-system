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
  const click = (id) => p.locator("#ppt-" + id).click();
  const synced = () => p.locator('#ppt-sync[data-state="synced"]').waitFor();
  const openAudience = async (action) => {
    const popup = p.waitForEvent("popup");
    await action();
    const a = await popup;
    a.setDefaultTimeout(4500);
    await synced();
    return a;
  };
  const single = p.locator('#ppt-sync[data-state="single"]');
  const pages = ctx.pages().length;
  await key("p");
  await single.waitFor();
  await key("ArrowRight");
  await key("Space");
  await key("p");
  assert.equal(await index(), 1);
  assert.equal(await deck.evaluate((d) => d.revealed), 1);
  assert.equal(await deck.evaluate((d) => d.inert), false);
  await key("ArrowLeft");
  await p.mouse.move(620, 700);
  await p.getByTitle("演讲者模式 (P)", { exact: true }).click();
  await single.waitFor();
  assert.equal(ctx.pages().length, pages);
  assert.equal(await p.locator("#ppt-reopen").textContent(), "打开观众屏");
  let audience = await openAudience(() => click("reopen"));
  const at = async (i, steps = 0) =>
    audience.waitForFunction(
      ([i, n]) => {
        const s = document.querySelector("deck-stage");
        return s.index === i && s.revealed === n;
      },
      [i, steps],
    );
  await at(0);
  await audience.keyboard.press("ArrowRight");
  await at(1);
  assert.equal(await index(), 1);
  await audience.keyboard.press("ArrowLeft");
  await at(0);
  await click("source");
  const source = p.locator("#ppt-source-dialog");
  if (await source.locator("pre").count()) {
    assert.match(
      await source.textContent(),
      /GNU AFFERO GENERAL PUBLIC LICENSE/,
    );
  } else {
    assert.equal(await source.locator("a").count(), 4);
  }
  await source.locator("button").click();
  await click("preflight");
  assert.match(await p.locator("#ppt-dialog-body").textContent(), /观众屏连接/);
  await key("Escape");
  await click("rehearsal");
  const editor = p.locator("#ppt-note-editor");
  await editor.fill("排练 P");
  await key("Escape");
  await click("next");
  await at(1);
  assert.match(await editor.inputValue(), /空格/);
  await p
    .frameLocator("#ppt-current-frame")
    .locator('[data-deck-active][data-deck-slide="1"]')
    .waitFor();
  await p
    .frameLocator("#ppt-next-frame")
    .locator('[data-deck-active][data-deck-slide="2"]')
    .waitFor();
  await key("Space");
  await at(1, 1);
  await p
    .frameLocator("#ppt-current-frame")
    .locator("[data-step]")
    .first()
    .waitFor();
  await key("b");
  const cover = audience.locator("#ppt-audience-cover");
  await cover.waitFor();
  assert.equal(await cover.evaluate((el) => el.style.background), "black");
  await key("w");
  await audience.waitForFunction(
    () =>
      document.querySelector("#ppt-audience-cover").style.background ===
      "white",
  );
  await key("w");
  await cover.waitFor({ state: "hidden" });
  await key("f");
  await key("End");
  assert.equal(await index(), 2);
  await at(1, 1);
  await key("f");
  await at(2);
  await key("Escape");
  await p.locator(".ppt-overview-page").first().click();
  await at(0);
  assert.equal(await editor.inputValue(), "排练 P");
  for (const tool of ["circle", "pen", "laser"]) {
    await p.locator('[data-ppt-tool="' + tool + '"]').click();
    const rect = await p.locator("#ppt-presenter-ink").boundingBox();
    await p.mouse.move(rect.x + 10, rect.y + 10);
    await p.mouse.down();
    await p.mouse.move(rect.x + 120, rect.y + 100, { steps: 5 });
    if (tool !== "laser") await p.mouse.up();
    if (tool === "laser") {
      await audience.waitForFunction(() => {
        const c = document.querySelector("#ppt-audience-ink");
        return c
          .getContext("2d")
          .getImageData(0, 0, c.width, c.height)
          .data.some(Boolean);
      });
    } else {
      await audience.waitForFunction(
        () => window.__pptPresenter.debugState().audienceCircles.length === 1,
      );
    }
    if (tool === "laser") await p.mouse.up();
    await key("x");
    await key("Escape");
    await audience.waitForFunction(
      () => !window.__pptPresenter.debugState().audienceCircles.length,
    );
  }
  await click("rehearsal");
  assert.match(await p.locator("#ppt-dialog-title").textContent(), /排练记录/);
  await click("dialog-close");
  await audience.close();
  await p.locator('#ppt-sync[data-state="disconnected"]').waitFor();
  audience = await openAudience(() => click("reopen"));
  await at(0);
  await click("settings");
  await p.locator('[data-layout-choice="notes"]').click();
  await p.locator("#ppt-auto-seconds-setting").fill("1");
  await p.locator('label[for="ppt-auto-enabled-setting"] .ppt-switch').click();
  assert.ok(await p.locator("#ppt-auto-enabled-setting").isChecked());
  await click("settings-save");
  await key("b");
  await p.waitForTimeout(1250);
  assert.equal(await index(), 0);
  await key("b");
  await at(1);
  await key("a");
  const closed = audience.waitForEvent("close");
  await click("exit");
  await closed;
  assert.equal(await index(), 1);
  assert.equal(await deck.evaluate((s) => s.inert), false);
  await p.evaluate(() => {
    window.savedOpen = window.open;
    window.open = () => null;
  });
  await key("p");
  await single.waitFor();
  await click("reopen");
  await p.locator('#ppt-sync[data-state="blocked"]').waitFor();
  await p.evaluate(() => {
    window.open = window.savedOpen;
  });
  audience = await openAudience(() => click("reopen"));
  await at(1);
  const finished = audience.waitForEvent("close");
  await key("p");
  await finished;
  await key("End");
  assert.equal(await index(), 2);
  console.log(
    "Presenter, notes, rehearsal, screens, reconnect, auto, annotations, exit OK",
  );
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
  await p.goto(
    url(
      "presentation/examples/freeform.html?mode=audience&session=detached&slide=3#1",
    ),
  );
  await key("ArrowRight");
  assert.equal(await index(), 1);
  await key("p");
  await single.waitFor();
  await key("p");
  assert.equal(ctx.pages().length, pages);
  console.log("Single-tab P toggle, detached link and dual-screen arrows OK");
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
