// Optional companion. The audience window owns navigation and never renders notes.
(() => {
  const stage = document.querySelector("deck-stage");
  if (!stage || stage.hasAttribute("preview")) return;
  let panel;
  const button = document.createElement("button");
  button.className = "btn";
  button.title = "Presenter (P)";
  button.textContent = "P";
  stage.shadowRoot.querySelector(".overlay").append(button);
  button.onclick = openPanel;
  window.addEventListener("keydown", (e) => {
    if (
      e.key.toLowerCase() === "p" &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !e.target.isContentEditable &&
      !e.target.closest("input,textarea,select,[data-interactive]")
    )
      openPanel();
  });
  function openPanel() {
    if (panel && !panel.closed) {
      panel.focus();
      return;
    }
    panel = window.open("", "_blank", "popup,width=1120,height=790");
    if (!panel) {
      alert("请允许弹出窗口，再按 P");
      return;
    }
    const doc = panel.document;
    doc.title = "演讲者 · " + document.title;
    doc.documentElement.lang = "zh-CN";
    doc.body.innerHTML = `<style>
body{background:#17181b;color:white;font:18px system-ui;margin:3%}
main{display:grid;grid-template-columns:3fr 2fr;gap:2%}
iframe,canvas{width:100%;display:block;border:0;aspect-ratio:var(--ratio)}
iframe{pointer-events:none}figure{position:relative;margin:8px 0}
i{position:absolute;width:12px;height:12px;background:#ff3041;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;display:none}canvas{position:absolute;inset:0;touch-action:none;cursor:crosshair}
header,nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:16px 0}
button{background:#33363d;color:white;border:0;border-radius:6px;padding:10px 14px;font:inherit;cursor:pointer}
button:hover,button[aria-pressed=true]{background:#2d56d9}
time{font:26px monospace;margin-right:auto}
p{font-size:23px;white-space:pre-wrap}small{color:#bec2cc}
</style>
<header><time>00:00</time><button id="clock">开始计时</button><button id="reset">清零</button><button id="practice">排练</button></header>
<main><div>当前页<figure><iframe title="当前页"></iframe><canvas></canvas><i></i></figure></div>
<div><span>下一页</span><figure><iframe title="下一页"></iframe></figure></div></main>
<nav><button id="prev">←</button><button id="next">下一步 →</button><button id="laser">激光笔</button><button id="pen">画笔</button><button id="clear">清除</button></nav>
<p></p><details><summary>页面总览 · 排练用时</summary><nav></nav></details>`;
    const $ = (s) => doc.querySelector(s);
    const slides = [...stage.querySelectorAll(":scope > [data-deck-slide]")];
    const frames = [...doc.querySelectorAll("iframe")];
    const canvas = $("canvas"),
      ink = document.createElement("canvas");
    stage.shadowRoot.querySelector(".canvas").append(ink);
    ink.style =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
    doc.body.style.setProperty(
      "--ratio",
      stage.designWidth + "/" + stage.designHeight,
    );
    for (const el of [canvas, ink]) {
      el.width = stage.designWidth;
      el.height = stage.designHeight;
    }
    const ctx = canvas.getContext("2d"),
      out = ink.getContext("2d");
    let drawing = false,
      tool = "laser";
    function paint(point) {
      out.clearRect(0, 0, ink.width, ink.height);
      out.drawImage(canvas, 0, 0);
      $("i").style.display = point ? "block" : "none";
      if (point) {
        const c = out;
        $("i").style.left = (point[0] / ink.width) * 100 + "%";
        $("i").style.top = (point[1] / ink.height) * 100 + "%";
        c.beginPath();
        c.fillStyle = "#ff3041";
        c.arc(...point, 15, 0, 2 * Math.PI);
        c.fill();
      }
    }
    function clear() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      paint();
    }
    function select(v) {
      tool = v;
      for (const k of ["laser", "pen"])
        $("#" + k).setAttribute("aria-pressed", k === tool);
    }
    select(tool);
    $("#laser").onclick = () => select("laser");
    $("#pen").onclick = () => select("pen");
    $("#clear").onclick = clear;
    function xy(e) {
      return [
        (e.offsetX * canvas.width) / canvas.clientWidth,
        (e.offsetY * canvas.height) / canvas.clientHeight,
      ];
    }
    canvas.onpointerdown = (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(...xy(e));
    };
    canvas.onpointermove = (e) => {
      if (tool === "laser") {
        paint(xy(e));
        return;
      }
      if (drawing) {
        ctx.lineTo(...xy(e));
        ctx.strokeStyle = "#ff3041";
        ctx.lineWidth = 7;
        ctx.stroke();
        paint();
      }
    };
    canvas.onpointerleave =
      canvas.onpointercancel =
      canvas.onpointerup =
        () => {
          drawing = false;
          paint();
        };
    let start = null,
      active = stage.index;
    const times = slides.map(() => 0);
    const fmt = (ms) =>
      [Math.floor(ms / 60000), Math.floor(ms / 1000) % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
    const overview = slides.map((s, i) => {
      const b = doc.createElement("button");
      b.onclick = () => stage.goTo(i);
      $("details nav").append(b);
      return b;
    });
    function tick() {
      if (start !== null) {
        const now = performance.now();
        times[active] += now - start;
        start = now;
      }
      $("time").textContent = fmt(times.reduce((a, b) => a + b, 0));
      overview.forEach((b, i) => {
        b.textContent = slides[i].dataset.screenLabel + " · " + fmt(times[i]);
        b.setAttribute("aria-pressed", i === active);
      });
    }
    $("#clock").onclick = () => {
      tick();
      start = start === null ? performance.now() : null;
      $("#clock").textContent = start === null ? "继续计时" : "暂停";
    };
    $("#reset").onclick = () => {
      start = null;
      times.fill(0);
      tick();
      $("#clock").textContent = "开始计时";
    };
    $("#practice").onclick = () => {
      $("#reset").click();
      stage.reset();
      stage.reveal(0);
      $("#clock").click();
      $("details").open = true;
    };
    $("#prev").onclick = () => stage.prev();
    $("#next").onclick = () => stage.next();
    doc.onkeydown = (e) => {
      if (e.target.tagName === "BUTTON" && e.key === " ") return;
      if (["ArrowRight", " ", "PageDown"].includes(e.key)) {
        e.preventDefault();
        stage.next();
      }
      if (["ArrowLeft", "PageUp"].includes(e.key)) stage.prev();
      if (e.key === "Home") stage.reset();
      if (e.key === "End") stage.goTo(slides.length - 1);
    };
    const previewId = crypto.getRandomValues(new Uint32Array(4)).join("-");
    function sync() {
      tick();
      if (active !== stage.index) clear();
      active = stage.index;
      const note = stage._notes[active];
      $("p").textContent =
        slides[active].dataset.notes ||
        (typeof note === "string" ? note : note?.text) ||
        "";
      frames[1].style.visibility =
        active + 1 < slides.length ? "visible" : "hidden";
      $("span").textContent =
        active + 1 < slides.length ? "下一页" : "已到末页";
      frames.forEach((f, i) =>
        f.contentWindow.postMessage(
          { previewId, slide: active + i, steps: i ? 0 : stage.revealed },
          "*",
        ),
      );
    }
    frames.forEach((f, i) => {
      const u = new URL(location.href);
      u.searchParams.set("preview", previewId);
      u.hash = stage.index + i + 1;
      f.onload = sync;
      f.src = u;
    });
    stage.addEventListener("slidechange", sync);
    stage.addEventListener("stepchange", sync);
    sync();
    const timer = setInterval(() => {
      if (panel.closed) cleanup();
      else tick();
    }, 250);
    function cleanup() {
      clearInterval(timer);
      ink.remove();
      stage.removeEventListener("slidechange", sync);
      stage.removeEventListener("stepchange", sync);
    }
    panel.addEventListener("pagehide", cleanup, { once: true });
  }
})();
