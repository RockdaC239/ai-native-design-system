/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * Guizang presenter CSS and JS © 2026 op7418
 * https://github.com/op7418/guizang-ppt-skill/blob/93d21bf4a73a851907a6eb00acbf30618236667a/assets/template.html
 * Modified 2026-12-26 by RockdaC239 for deck-stage, optional notes,
 * step synchronization, single-tab controls, optional audience and source access.
 * Distributed without warranty. See AGPL-3.0.txt or the embedded license.
 */
(() => {
  const script = document.currentScript;
  // Embedded and sandboxed previews may not have persistent storage.
  const memory = new Map();
  const localStorage = {
    getItem(key) {
      try {
        return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
      } catch {
        return memory.get(key) ?? null;
      }
    },
    setItem(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        memory.set(key, String(value));
      }
    },
  };
  const stage = document.querySelector("deck-stage");
  if (!stage || stage.hasAttribute("preview")) return;
  // A copied audience URL has no live controller. Open it as an ordinary deck.
  const entry = new URL(location.href);
  let modeParam = entry.searchParams.get("mode");
  if (modeParam === "audience" && (!window.opener || window.opener.closed)) {
    modeParam = null;
    for (const key of ["mode", "session", "slide"])
      entry.searchParams.delete(key);
    try {
      history.replaceState(null, "", entry.href);
    } catch {}
  }
  if (modeParam === "preview") {
    stage.setAttribute("preview", "");
    stage.querySelectorAll("audio,video").forEach((m) => {
      m.autoplay = false;
      m.muted = true;
      m.pause();
    });
  }
  if (stage.length) install();
  else stage.addEventListener("slidechange", install, { once: true });

  function install() {
    const slides = Array.from(stage.children).filter((s) =>
      s.hasAttribute("data-deck-slide"),
    );
    const total = slides.length;
    let idx = stage.index;
    function go(n) {
      if (Number.isInteger(n)) stage.goTo(n);
    }
    const speakerNotes = slides.map((s, i) => {
      const id = s.dataset.slideId || "slide-" + String(i + 1).padStart(2, "0");
      const list = Array.isArray(window.__SPEAKER_NOTES__)
        ? window.__SPEAKER_NOTES__
        : stage._notes;
      const item =
        list.find((n) => n?.id === id) ?? (list[i]?.id ? null : list[i]);
      const text =
        s.dataset.notes || (typeof item === "string" ? item : item?.text);
      return {
        title: s.dataset.title || s.dataset.screenLabel.replace(/^\d+\s*/, ""),
        talk: text ? [text] : [],
        ...(typeof item === "object" ? item : {}),
        id,
      };
    });
    const style = document.createElement("style");
    style.textContent = `
  #ppt-presenter{position:fixed;inset:0;z-index:90;display:none;min-width:0;min-height:0;overflow:hidden;background:#101216;color:#f5f6f7;font-family:Inter,"Noto Sans SC",sans-serif}
  body.ppt-presenter #ppt-presenter{display:grid;grid-template-rows:auto 1fr auto}
  .ppt-presenter-top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px 24px;border-bottom:1px solid #2b2e35;background:#15181d}
  .ppt-presenter-brand{font-weight:650;letter-spacing:.02em}.ppt-presenter-meta{display:flex;align-items:center;gap:12px;color:#aeb4be;font-size:14px}
  .ppt-sync{display:inline-flex;align-items:center;gap:8px;padding:7px 11px;border:1px solid #363a43;border-radius:999px;color:#d2d6dc;background:#1b1e24}
  .ppt-sync::before{content:"";width:8px;height:8px;border-radius:50%;background:#818894}
  .ppt-sync[data-state="synced"]::before{background:#72df99;box-shadow:0 0 0 4px rgba(114,223,153,.12)}
  .ppt-sync[data-state="connecting"]::before,.ppt-sync[data-state="frozen"]::before{background:#f0c766}.ppt-sync[data-state="unsynced"]::before,.ppt-sync[data-state="blocked"]::before{background:#ff9e64}.ppt-sync[data-state="disconnected"]::before{background:#ff6b72}
  .ppt-ui-btn{appearance:none;border:1px solid #3a3e48;background:#20242a;color:#f6f7f8;border-radius:8px;padding:9px 13px;font:600 14px/1 Inter,"Noto Sans SC",sans-serif;cursor:pointer}
  .ppt-ui-btn:hover{background:#2a2f37;border-color:#525864}.ppt-ui-btn:focus-visible{outline:2px solid #84a8ff;outline-offset:2px}.ppt-ui-btn:disabled{opacity:.28;cursor:not-allowed}
  .ppt-presenter-main{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,.75fr);gap:18px;min-height:0;padding:18px 24px}
  .ppt-preview-stack{position:relative;display:grid;grid-template-rows:minmax(0,1fr) clamp(132px,22vh,210px);gap:16px;min-width:0;min-height:0}
  .ppt-stage-card,.ppt-notes-card,.ppt-presenter-overview{background:#171a20;border:1px solid #2b2f37;border-radius:12px;overflow:hidden}
  .ppt-stage-card{display:grid;grid-template-rows:auto minmax(0,1fr);min-width:0;min-height:0}
  .ppt-stage-label{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 14px;color:#aeb4be;font-size:13px;border-bottom:1px solid #292d34}
  .ppt-annotation-tools{display:flex;align-items:center;gap:5px;margin-left:auto}.ppt-annotation-tools .ppt-ui-btn{padding:6px 9px;font-size:12px}.ppt-annotation-tools .ppt-ui-btn.is-active{color:#111318;background:#ff5b63;border-color:#ff5b63}.ppt-annotation-tools .ppt-grid-btn.is-active{color:#111318;background:#edf1f5;border-color:#edf1f5}.ppt-annotation-tools .ppt-clear-btn{min-width:0}.ppt-grid-btn{display:inline-flex;align-items:center;gap:6px}.ppt-grid-icon{display:grid;grid-template-columns:repeat(2,4px);gap:2px}.ppt-grid-icon i{width:4px;height:4px;background:currentColor}
  .ppt-frame-viewport{position:relative;display:grid;place-items:center;min-width:0;min-height:0;overflow:hidden;background:#08090b}
  .ppt-frame{display:block;width:0;height:0;max-width:100%;max-height:100%;aspect-ratio:16/9;border:0;background:#08090b}.ppt-next-frame{opacity:.86}#ppt-next-card.is-end .ppt-frame{visibility:hidden}#ppt-next-card.is-end .ppt-frame-viewport::after{content:"演示结束";position:absolute;color:#727a86;font:650 14px/1 Inter,"Noto Sans SC",sans-serif;letter-spacing:.08em}
  .ppt-annotation-layer{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;width:0;height:0;pointer-events:none;touch-action:none}.ppt-annotation-layer.is-active{pointer-events:auto;cursor:crosshair}
  #ppt-audience-ink{position:fixed;inset:0;z-index:70;width:100vw;height:100vh;pointer-events:none}#ppt-audience-cover{position:fixed;inset:0;z-index:80;display:none;pointer-events:none}#ppt-audience-cover.is-ended{display:grid!important;place-items:center;background:#101216!important;color:#f5f6f7;font:650 clamp(24px,3vw,46px)/1.2 Inter,"Noto Sans SC",sans-serif;letter-spacing:.08em}
  .ppt-preview-stack.is-overview>.ppt-stage-card{display:none}.ppt-presenter-overview{grid-row:1/-1;display:grid;grid-template-rows:auto minmax(0,1fr);min-width:0;min-height:0}.ppt-presenter-overview[hidden]{display:none}.ppt-overview-head{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-bottom:1px solid #292d34}.ppt-overview-head strong{font-size:15px}.ppt-overview-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;align-content:start;overflow:auto;padding:14px}.ppt-overview-page{appearance:none;min-height:112px;display:grid;grid-template-rows:auto 1fr auto;gap:12px;padding:13px;border:1px solid #343943;border-radius:10px;background:#111318;color:#eef1f4;text-align:left;cursor:pointer}.ppt-overview-page:hover{background:#1d2128;border-color:#636b78}.ppt-overview-page.is-current{border-color:#84a8ff;box-shadow:inset 0 0 0 1px #84a8ff}.ppt-overview-page-no{color:#8f97a3;font:600 12px/1 var(--mono,monospace)}.ppt-overview-page-title{font-size:14px;font-weight:650;line-height:1.35}.ppt-overview-page-meta{display:flex;justify-content:space-between;gap:8px;color:#7f8793;font-size:11px}
  .ppt-notes-card{display:grid;grid-template-rows:auto minmax(0,1fr);min-height:0}.ppt-notes-head{padding:16px 18px;border-bottom:1px solid #292d34}.ppt-notes-label{margin-bottom:6px;color:#848c98;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}.ppt-notes-title{font-size:21px;font-weight:680;line-height:1.32}.ppt-purpose-block{margin-top:14px;padding:11px 12px;border-left:3px solid #84a8ff;background:#111318}.ppt-purpose-copy{color:#c9ced6;font-size:14px;line-height:1.55}.ppt-notes-draft-head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:15px;padding-top:13px;border-top:1px solid #2d3139}.ppt-notes-draft-head .ppt-notes-label{margin:0 0 4px}.ppt-note-meta{color:#8f97a3;font-size:12px}
  .ppt-notes-tools{display:flex;align-items:center;gap:6px}.ppt-notes-tools .ppt-ui-btn{padding:7px 9px}.ppt-note-editor{width:100%;height:100%;min-height:0;resize:none;border:0;outline:0;background:#171a20;color:#edf0f3;padding:18px;font:400 var(--ppt-note-size,17px)/1.72 Inter,"Noto Sans SC",sans-serif}.ppt-note-editor:focus{box-shadow:inset 0 0 0 1px #3d4654}
  .ppt-saved{color:#72df99;white-space:nowrap}.ppt-presenter-bottom{display:grid;grid-template-columns:minmax(330px,1fr) auto minmax(110px,1fr);align-items:center;gap:20px;padding:12px 24px;border-top:1px solid #2b2e35;background:#15181d}
  .ppt-time-dashboard{display:flex;align-items:stretch;min-width:0}.ppt-time-stat{min-width:90px;display:grid;align-content:center;gap:4px;padding:0 16px}.ppt-time-stat:first-child{padding-left:0}.ppt-time-stat+.ppt-time-stat{border-left:1px solid #343943}.ppt-time-label{color:#89919d;font-size:11px;font-weight:700;letter-spacing:.1em}.ppt-time-value{color:#f7f8fa;font:650 23px/1 var(--mono,monospace);font-variant-numeric:tabular-nums}.ppt-time-hint{color:#747c88;font-size:11px;white-space:nowrap}.ppt-time-stat.is-over .ppt-time-label,.ppt-time-stat.is-over .ppt-time-value{color:#ff8a90}.ppt-time-stat.is-remaining .ppt-time-value{color:#72df99}
  .ppt-control-stack{display:grid;gap:7px;justify-items:center}.ppt-controls,.ppt-session-actions{display:flex;align-items:center;justify-content:center;gap:7px}.ppt-controls .ppt-ui-btn,.ppt-session-actions .ppt-ui-btn{min-width:68px}.ppt-session-actions{padding-top:7px;border-top:1px solid #343943}.ppt-rehearsal-on{color:#ff8a90}.ppt-page-state{text-align:right}.ppt-page-state strong{display:block;color:#fff;font-size:17px;margin-bottom:5px}.ppt-page-state span{color:#8f97a3;font:600 13px/1 var(--mono,monospace)}.ppt-auto-state{display:inline-flex;align-items:center;gap:6px;border-radius:999px}.ppt-auto-state.is-on{color:#72df99;border-color:rgba(114,223,153,.45);background:rgba(114,223,153,.08)}.ppt-auto-state.is-paused{color:#f0c766;border-color:rgba(240,199,102,.42);background:rgba(240,199,102,.08)}
  #ppt-presenter[data-layout="slides"] .ppt-presenter-main{grid-template-columns:minmax(0,2.15fr) minmax(260px,.58fr)}#ppt-presenter[data-layout="notes"] .ppt-presenter-main{grid-template-columns:minmax(0,1.15fr) minmax(380px,1fr)}
  .ppt-dialog{position:fixed;inset:0;z-index:130;display:grid;place-items:center;padding:24px;background:rgba(4,6,9,.72);backdrop-filter:blur(10px)}.ppt-dialog[hidden]{display:none}.ppt-dialog-panel{width:min(720px,calc(100vw - 48px));max-height:min(760px,calc(100vh - 48px));display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;border:1px solid #343943;border-radius:14px;background:#171a20;box-shadow:0 24px 80px rgba(0,0,0,.45)}.ppt-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;border-bottom:1px solid #2b2f37}.ppt-dialog-title{font-size:20px;font-weight:700}.ppt-dialog-body{overflow:auto;padding:18px;color:#d8dce2;font-size:14px;line-height:1.6}.ppt-dialog-section+.ppt-dialog-section{margin-top:22px}.ppt-dialog-section h3{margin:0 0 10px;color:#fff;font-size:15px}.ppt-dialog-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ppt-dialog-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid #282c33}.ppt-dialog-row:last-child{border-bottom:0}.ppt-field{display:grid;gap:6px}.ppt-field label{color:#aeb4be;font-size:12px}.ppt-field input{width:100%;border:1px solid #3a3e48;border-radius:8px;background:#101216;color:#fff;padding:9px 10px;font:600 14px Inter,sans-serif}.ppt-check{display:flex;align-items:flex-start;gap:10px}.ppt-check-dot{width:9px;height:9px;margin-top:7px;border-radius:50%;background:#ff6b72}.ppt-check.is-ok .ppt-check-dot{background:#72df99}.ppt-check.is-warn .ppt-check-dot{background:#f0c766}.ppt-summary{width:100%;border-collapse:collapse;font-size:13px}.ppt-summary th,.ppt-summary td{padding:9px 8px;border-bottom:1px solid #2b2f37;text-align:left}.ppt-summary th{color:#9fa6b1;font-weight:600}.ppt-summary td:last-child,.ppt-summary th:last-child{text-align:right}.ppt-muted{color:#8f96a1}.ppt-shortcuts{display:grid;grid-template-columns:auto 1fr;gap:8px 14px}.ppt-shortcuts kbd{min-width:44px;padding:4px 7px;border:1px solid #3a3e48;border-radius:6px;background:#101216;color:#fff;text-align:center;font:600 12px var(--mono,monospace)}
  .ppt-settings-card{padding:15px;border:1px solid #30353e;border-radius:12px;background:#12151a}.ppt-settings-card+.ppt-settings-card{margin-top:12px}.ppt-settings-card h3{margin:0 0 3px}.ppt-settings-copy{margin:0 0 14px;color:#858d99;font-size:12px}.ppt-switch-row{display:flex;align-items:center;justify-content:space-between;gap:18px;cursor:pointer}.ppt-switch-row input{position:absolute;opacity:0;pointer-events:none}.ppt-switch{width:48px;height:28px;flex:0 0 auto;padding:3px;border:1px solid #434955;border-radius:999px;background:#252a31;transition:.2s}.ppt-switch::after{content:"";display:block;width:20px;height:20px;border-radius:50%;background:#a8afb9;transition:.2s}.ppt-switch-row input:checked+.ppt-switch{border-color:#72df99;background:rgba(114,223,153,.16)}.ppt-switch-row input:checked+.ppt-switch::after{transform:translateX(20px);background:#72df99}.ppt-stepper{display:grid;grid-template-columns:38px minmax(72px,1fr) auto 38px;align-items:center;margin-top:14px;border:1px solid #363c46;border-radius:10px;background:#0d0f13;overflow:hidden}.ppt-stepper button{height:42px;border:0;background:#20242a;color:#fff;font-size:19px;cursor:pointer}.ppt-stepper button:hover{background:#2c323b}.ppt-stepper input{width:100%;height:42px;border:0!important;border-radius:0!important;background:transparent!important;text-align:center;font:650 16px var(--mono,monospace)!important;-moz-appearance:textfield}.ppt-stepper input::-webkit-inner-spin-button,.ppt-stepper input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.ppt-stepper-unit{color:#858d99;font-size:12px}.ppt-segmented{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.ppt-segmented.screen{grid-template-columns:repeat(4,1fr)}.ppt-segmented .ppt-ui-btn{min-width:0}.ppt-settings-save{width:100%;margin-top:14px;background:#edf1f5;color:#111318;border-color:#edf1f5}.ppt-settings-save:hover{background:#fff}.ppt-settings-save+.ppt-settings-copy{margin:10px 0 0}

  @media(max-width:1200px){.ppt-presenter-main{grid-template-columns:minmax(0,1.55fr) minmax(280px,.72fr)}}
  @media(max-width:1100px){.ppt-presenter-bottom{grid-template-columns:minmax(292px,1fr) auto minmax(86px,.6fr);gap:12px}.ppt-time-stat{min-width:82px;padding:0 11px}.ppt-time-value{font-size:20px}.ppt-controls .ppt-ui-btn,.ppt-session-actions .ppt-ui-btn{min-width:60px;padding:8px 9px}}
  @media(max-width:900px){.ppt-presenter-top{padding:12px 16px;flex-wrap:wrap}.ppt-presenter-top .ppt-presenter-meta{gap:6px}.ppt-presenter-top .ppt-ui-btn{padding:8px 9px}.ppt-presenter-main,#ppt-presenter[data-layout="slides"] .ppt-presenter-main,#ppt-presenter[data-layout="notes"] .ppt-presenter-main{grid-template-columns:minmax(0,1.45fr) minmax(250px,.72fr);gap:12px;padding:12px 16px}.ppt-preview-stack{gap:12px;grid-template-rows:minmax(0,1fr) clamp(104px,20vh,150px)}.ppt-saved{display:none}.ppt-presenter-bottom{grid-template-columns:minmax(270px,1fr) auto 74px;gap:8px;padding:9px 16px}.ppt-time-stat{min-width:0;padding:0 9px}.ppt-time-value{font-size:min(18px,2.5vh)}.ppt-time-hint{max-width:78px;overflow:hidden;text-overflow:ellipsis}.ppt-controls,.ppt-session-actions{gap:5px}.ppt-controls .ppt-ui-btn,.ppt-session-actions .ppt-ui-btn{min-width:52px;padding:7px 8px;font-size:min(12px,1.667vh)}.ppt-page-state strong{font-size:min(14px,1.944vh)}.ppt-dialog-grid{grid-template-columns:1fr}.ppt-segmented.screen{grid-template-columns:repeat(2,1fr)}}
  @media(max-height:700px){.ppt-presenter-top{padding-top:10px;padding-bottom:10px}.ppt-presenter-main{padding-top:10px;padding-bottom:10px}.ppt-preview-stack{grid-template-rows:minmax(0,1fr) clamp(88px,16vh,118px);gap:10px}.ppt-stage-label{padding:7px 10px}.ppt-notes-head{padding:12px 14px}.ppt-purpose-block{margin-top:10px;padding:8px 10px}.ppt-notes-draft-head{margin-top:10px;padding-top:9px}.ppt-presenter-bottom{padding-top:8px;padding-bottom:8px}.ppt-control-stack{gap:5px}.ppt-session-actions{padding-top:5px}}
  body.ppt-presenter deck-stage{display:none}
  #ppt-presenter,#ppt-presenter *{box-sizing:border-box}
  #ppt-presenter{font-size:16px;line-height:1.4;letter-spacing:normal;text-align:left;overflow:auto}
  #ppt-presenter .ppt-presenter-meta{flex-wrap:wrap}
  #ppt-presenter .ppt-frame{pointer-events:none}
  #ppt-presenter .ppt-grid-icon i{position:static;height:auto;width:auto}
  #ppt-presenter button{width:auto;margin:0;letter-spacing:normal}
  #ppt-presenter .ppt-ui-btn{white-space:nowrap}
  #ppt-audience-ink{inset:50% auto auto 50%;transform:translate(-50%,-50%)}
  #ppt-source-dialog{color:CanvasText;background:Canvas;max-width:min(90vw,740px);font:16px/1.6 system-ui}
  #ppt-source-dialog a{display:block;color:LinkText;text-decoration:underline}
  #ppt-source-dialog pre{max-height:40vh;white-space:pre-wrap;overflow:auto}
  #ppt-source-dialog button{font:inherit;color:inherit}
  @media(max-width:760px){#ppt-presenter{grid-template-rows:auto minmax(650px,1fr) auto}
    #ppt-presenter .ppt-presenter-main{grid-template-columns:1fr;grid-template-rows:410px 280px}
    #ppt-presenter .ppt-presenter-bottom{display:flex;flex-wrap:wrap}
    #ppt-presenter .ppt-stage-label,#ppt-presenter .ppt-annotation-tools{flex-wrap:wrap;gap:4px}}
`;
    document.head.append(style);

    function showSource() {
      const dialog = document.createElement("dialog");
      dialog.id = "ppt-source-dialog";
      dialog.textContent =
        "演讲者程序 © 2026 op7418 · RockdaC239 修改于 2026-12-26。按 GNU AGPL v3 提供，可依许可复制、修改和再分发，不提供担保。";
      function link(label, url) {
        const a = document.createElement("a");
        a.href = url;
        a.textContent = label;
        a.download = "";
        a.target = "_blank";
        a.rel = "noopener";
        dialog.append(a);
      }
      link("获取本页完整 HTML 源文件", location.href.split("#")[0]);
      if (script.src) {
        link("演讲者源码", script.src);
        link(
          "舞台源码",
          Array.from(document.scripts).find((s) =>
            s.src.includes("deck-stage.js"),
          )?.src || new URL("deck-stage.js", script.src),
        );
        link("GNU AGPL v3 全文", new URL("AGPL-3.0.txt", script.src));
      } else {
        const pre = document.createElement("pre");
        pre.textContent = document.getElementById("ppt-license")?.textContent;
        dialog.append(pre);
      }
      const close = document.createElement("button");
      close.textContent = "关闭";
      close.onclick = () => dialog.close();
      dialog.append(close);
      dialog.onclose = () => dialog.remove();
      document.body.append(dialog);
      dialog.showModal();
    }
    window.__pptPresenter = (() => {
      const query = new URLSearchParams(location.search);
      const requestedMode = modeParam || "deck";
      const originalTitle = document.title;
      const notes = () => speakerNotes;
      const slideId = (i) =>
        slides[i]?.dataset.slideId || `slide-${String(i + 1).padStart(2, "0")}`;
      const storageKey = (name) => `guizang-ppt-${name}:${location.pathname}`;
      let mode = "deck",
        session =
          (modeParam && query.get("session")) ||
          Math.random().toString(36).slice(2),
        audienceWindow = null;
      let channel = null,
        transportReady = false,
        popupBlocked = false,
        audienceOpenedAt = 0,
        lastAckAt = 0,
        lastAckIndex = -1,
        lastAckSeq = -1,
        seq = 0,
        lastPingAt = 0;
      let renderedNoteId = "",
        saveTimer = 0,
        noteSize = Number(localStorage.getItem("guizang-ppt-note-size") || 17),
        presenterFrameObserver = null;
      let elapsed = 0,
        timerRunning = false,
        timerStartedAt = 0,
        timedSlideIndex = idx,
        slideTimerStartedAt = 0,
        slideElapsed = Array(total).fill(0);
      let rehearsalActive = false,
        presenterOverviewOn = false;
      let layoutMode = localStorage.getItem(storageKey("layout")) || "balanced";
      let autoEnabled =
        localStorage.getItem(storageKey("auto-enabled")) === "1";
      let autoGlobalSeconds = Math.max(
        0,
        Number(localStorage.getItem(storageKey("auto-seconds")) || 0),
      );
      let autoDeadline = 0,
        autoRemainingMs = 0;
      let screenMode = "normal",
        audienceFrozen = false;
      let annotationTool = "none",
        annotationPointerDown = false,
        annotationStart = null,
        draftCircle = null,
        circles = [],
        audienceCircles = [];
      let laserPoint = null,
        audienceLaser = null,
        laserHideAt = 0,
        audienceLaserHideAt = 0,
        lastLaserSent = 0;
      const seenNonces = [],
        seenNonceSet = new Set();
      const syncKey = () => `guizang-ppt-sync:${location.pathname}:${session}`;
      const channelName = () => `guizang-ppt:${location.pathname}:${session}`;

      function noteAt(i) {
        const id = slideId(i);
        return (
          notes().find((n) => n.id === id) || {
            id,
            title: slides[i]?.dataset.title || `第 ${i + 1} 页`,
            purpose: "—",
            talk: [],
            transition: "",
          }
        );
      }
      function slideLabel(i) {
        return `${i + 1} / ${total} · ${noteAt(i).title || slideId(i)}`;
      }
      function escapeHTML(value) {
        return String(value ?? "").replace(
          /[&<>"']/g,
          (ch) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[ch],
        );
      }
      function valueLines(value) {
        if (Array.isArray(value))
          return value
            .filter(Boolean)
            .map((x) => `• ${x}`)
            .join("\n");
        return value ? String(value) : "";
      }
      function generatedNote(n) {
        const parts = [];
        if (Array.isArray(n.talk) && n.talk.length)
          parts.push(`【讲述要点】\n${valueLines(n.talk)}`);
        if (n.transition) parts.push(`【转场】\n${n.transition}`);
        const optional = [
          ["舞台提示", n.cue],
          ["互动", n.interaction],
          ["表达提示", n.delivery],
          ["翻页时机", n.advance],
          ["备用方案", n.fallback],
          ["读音提醒", n.pronunciation],
        ];
        optional.forEach(([label, value]) => {
          const text = valueLines(value);
          if (text) parts.push(`【${label}】\n${text}`);
        });
        return parts.join("\n\n") || "—";
      }
      function noteStorageKey(id) {
        return `guizang-ppt-note:${location.pathname}:${id}`;
      }
      function loadNoteValue(id, i, n) {
        const saved = localStorage.getItem(noteStorageKey(id));
        if (saved !== null) return saved;
        const prefix = window.__PPT_LEGACY_NOTE_KEY__;
        if (prefix) {
          const legacy = localStorage.getItem(`${prefix}:${i}`);
          if (legacy !== null) {
            localStorage.setItem(noteStorageKey(id), legacy);
            return legacy;
          }
        }
        return generatedNote(n);
      }
      function frameUrl(targetMode, i) {
        const url = new URL(location.href);
        url.hash = "";
        url.searchParams.set("mode", targetMode);
        url.searchParams.set("session", session);
        url.searchParams.set("slide", String(i + 1));
        return url.href;
      }
      function postPreviewGoto(frame, i) {
        try {
          frame.contentWindow?.postMessage(
            {
              __guizangPptSync: 1,
              session,
              role: "presenter",
              type: "preview-goto",
              index: i,
              steps: i === idx ? stage.revealed : 0,
            },
            "*",
          );
        } catch (e) {}
      }
      function updatePreviewFrame(frame, i) {
        frame.dataset.slide = String(i);
        if (!frame.dataset.previewBound) {
          frame.dataset.previewBound = "1";
          frame.addEventListener("load", () =>
            postPreviewGoto(frame, Number(frame.dataset.slide)),
          );
        }
        if (!frame.getAttribute("src")) frame.src = frameUrl("preview", i);
        else postPreviewGoto(frame, i);
      }
      function plannedMsAt(i) {
        const minutes = Number(noteAt(i).minutes);
        return Number.isFinite(minutes) && minutes > 0 ? minutes * 60000 : null;
      }
      function totalPlannedMs() {
        const values = Array.from({ length: total }, (_, i) => plannedMsAt(i));
        return values.length && values.every(Number.isFinite)
          ? values.reduce((sum, x) => sum + x, 0)
          : null;
      }
      function sectionInfo(i) {
        const name = String(noteAt(i).section || "").trim();
        if (!name) return null;
        let first = i,
          last = i;
        while (
          first > 0 &&
          String(noteAt(first - 1).section || "").trim() === name
        )
          first--;
        while (
          last < total - 1 &&
          String(noteAt(last + 1).section || "").trim() === name
        )
          last++;
        const targets = [];
        for (let x = first; x <= last; x++) targets.push(plannedMsAt(x));
        const planned = targets.every(Number.isFinite)
          ? targets.reduce((sum, x) => sum + x, 0)
          : null;
        const used =
          slideElapsed.slice(first, last + 1).reduce((sum, x) => sum + x, 0) +
          (timerRunning && timedSlideIndex >= first && timedSlideIndex <= last
            ? Date.now() - slideTimerStartedAt
            : 0);
        return {
          name,
          position: i - first + 1,
          count: last - first + 1,
          planned,
          used,
        };
      }
      function durationText(ms) {
        const value = Math.max(0, Math.round(Number(ms) || 0)),
          seconds = Math.floor(value / 1000);
        const hours = Math.floor(seconds / 3600),
          minutes = Math.floor((seconds % 3600) / 60),
          secs = seconds % 60;
        return hours
          ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
          : `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      }
      function signedDuration(ms) {
        return `${ms >= 0 ? "+" : "−"}${durationText(Math.abs(ms))}`;
      }
      function clockTime(timestamp) {
        return new Date(timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }

      function fitFrame(frame) {
        const viewport = frame?.closest(".ppt-frame-viewport");
        if (!viewport) return;
        const availableWidth = viewport.clientWidth,
          availableHeight = viewport.clientHeight;
        if (!availableWidth || !availableHeight) return;
        const ratio = stage.designWidth / stage.designHeight,
          width = Math.min(availableWidth, availableHeight * ratio),
          height = width / ratio;
        frame.style.width = `${width}px`;
        frame.style.height = `${height}px`;
        if (frame.id === "ppt-current-frame")
          sizeInk(document.getElementById("ppt-presenter-ink"), width, height);
      }
      function fitPresenterFrames() {
        fitFrame(document.getElementById("ppt-current-frame"));
        fitFrame(document.getElementById("ppt-next-frame"));
      }
      function sizeInk(canvas, width, height) {
        if (!canvas || !width || !height) return;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        const dpr = Math.min(devicePixelRatio || 1, 2),
          pixelWidth = Math.round(width * dpr),
          pixelHeight = Math.round(height * dpr);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
      }
      function drawEllipse(ctx, circle, width, height, alpha = 1) {
        if (circle.points) {
          ctx.save();
          ctx.strokeStyle = "#ff4f59";
          ctx.lineWidth = Math.max(3, width * 0.004);
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          circle.points.forEach((p) => ctx.lineTo(p.x * width, p.y * height));
          ctx.stroke();
          ctx.restore();
          return;
        }
        const x1 = circle.x1 * width,
          y1 = circle.y1 * height,
          x2 = circle.x2 * width,
          y2 = circle.y2 * height;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#ff4f59";
        ctx.lineWidth = Math.max(3, width * 0.004);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.ellipse(
          (x1 + x2) / 2,
          (y1 + y2) / 2,
          Math.abs(x2 - x1) / 2,
          Math.abs(y2 - y1) / 2,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
        ctx.restore();
      }
      function drawInk(canvas, list, laser, draft) {
        if (!canvas) return;
        const width = canvas.clientWidth,
          height = canvas.clientHeight;
        if (!width || !height) return;
        sizeInk(canvas, width, height);
        const dpr = canvas.width / width,
          ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
        (list || []).forEach((circle) =>
          drawEllipse(ctx, circle, width, height),
        );
        if (draft) drawEllipse(ctx, draft, width, height, 0.72);
        if (laser) {
          const x = laser.x * width,
            y = laser.y * height,
            r = Math.max(6, width * 0.007);
          const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 2.8);
          glow.addColorStop(0, "rgba(255,255,255,.98)");
          glow.addColorStop(0.2, "rgba(255,64,72,.98)");
          glow.addColorStop(1, "rgba(255,64,72,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, r * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      function renderInks() {
        const now = Date.now();
        if (now > laserHideAt) laserPoint = null;
        if (now > audienceLaserHideAt) audienceLaser = null;
        drawInk(
          document.getElementById("ppt-presenter-ink"),
          circles,
          laserPoint,
          draftCircle,
        );
        drawInk(
          document.getElementById("ppt-audience-ink"),
          audienceCircles,
          audienceLaser,
          null,
        );
      }
      function setAnnotationTool(tool) {
        annotationTool = annotationTool === tool ? "none" : tool;
        annotationPointerDown = false;
        draftCircle = null;
        const canvas = document.getElementById("ppt-presenter-ink");
        canvas?.classList.toggle("is-active", annotationTool !== "none");
        document
          .querySelectorAll("[data-ppt-tool]")
          .forEach((button) =>
            button.classList.toggle(
              "is-active",
              button.dataset.pptTool === annotationTool,
            ),
          );
        renderInks();
      }
      function annotationPoint(event) {
        const canvas = event.currentTarget,
          rect = canvas.getBoundingClientRect();
        return {
          x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
          y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
        };
      }
      function onAnnotationPointerDown(event) {
        if (!["pen", "circle"].includes(annotationTool)) return;
        event.preventDefault();
        annotationPointerDown = true;
        annotationStart = annotationPoint(event);
        draftCircle = {
          x1: annotationStart.x,
          y1: annotationStart.y,
          x2: annotationStart.x,
          y2: annotationStart.y,
        };
        if (annotationTool === "pen") draftCircle.points = [annotationStart];
        event.currentTarget.setPointerCapture?.(event.pointerId);
        renderInks();
      }
      function onAnnotationPointerMove(event) {
        if (annotationTool === "laser") {
          const point = annotationPoint(event);
          laserPoint = point;
          laserHideAt = Date.now() + 650;
          if (Date.now() - lastLaserSent > 32) {
            lastLaserSent = Date.now();
            emit({ type: "laser", index: idx, point }, { persist: false });
          }
          renderInks();
          return;
        }
        if (annotationTool === "pen" && annotationPointerDown && draftCircle) {
          draftCircle.points.push(annotationPoint(event));
          renderInks();
          return;
        }
        if (
          annotationTool === "circle" &&
          annotationPointerDown &&
          draftCircle
        ) {
          const point = annotationPoint(event);
          draftCircle.x2 = point.x;
          draftCircle.y2 = point.y;
          renderInks();
        }
      }
      function onAnnotationPointerUp(event) {
        if (!annotationPointerDown || !draftCircle) return;
        event.preventDefault();
        annotationPointerDown = false;
        const circle = { ...draftCircle };
        draftCircle = null;
        if (
          circle.points?.length > 1 ||
          (Math.abs(circle.x2 - circle.x1) > 0.012 &&
            Math.abs(circle.y2 - circle.y1) > 0.012)
        ) {
          circles.push(circle);
          emit({ type: "circle", index: idx, circle });
        }
        renderInks();
      }
      function onAnnotationPointerLeave() {
        if (annotationTool === "laser") {
          laserPoint = null;
          emit({ type: "laser", index: idx, point: null }, { persist: false });
          renderInks();
        }
      }
      function clearAnnotations(broadcast = true) {
        circles = [];
        draftCircle = null;
        laserPoint = null;
        if (broadcast) emit({ type: "clear", index: idx });
        renderInks();
      }

      function buildPresenterOverview() {
        const grid = document.getElementById("ppt-presenter-overview-grid");
        if (!grid) return;
        grid.innerHTML = "";
        slides.forEach((slide, i) => {
          const n = noteAt(i),
            button = document.createElement("button");
          button.type = "button";
          button.className = `ppt-overview-page${i === idx ? " is-current" : ""}`;
          button.innerHTML = `<span class="ppt-overview-page-no">${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span><span class="ppt-overview-page-title">${escapeHTML(n.title || slideId(i))}</span><span class="ppt-overview-page-meta"><span>${escapeHTML(n.section || "未分组")}</span><span>${Math.round(((i + 1) / total) * 100)}%</span></span>`;
          button.onclick = () => {
            togglePresenterOverview(false);
            go(i, { force: true });
          };
          grid.appendChild(button);
        });
        requestAnimationFrame(() =>
          grid
            .querySelector(".is-current")
            ?.scrollIntoView({ block: "nearest", inline: "nearest" }),
        );
      }
      function togglePresenterOverview(force) {
        presenterOverviewOn =
          typeof force === "boolean" ? force : !presenterOverviewOn;
        if (presenterOverviewOn && annotationTool !== "none")
          setAnnotationTool("none");
        const stack = document.querySelector(".ppt-preview-stack"),
          overview = document.getElementById("ppt-presenter-overview");
        stack?.classList.toggle("is-overview", presenterOverviewOn);
        if (overview) overview.hidden = !presenterOverviewOn;
        const button = document.getElementById("ppt-grid");
        if (button) {
          button.classList.toggle("is-active", presenterOverviewOn);
          button.setAttribute("aria-pressed", String(presenterOverviewOn));
        }
        if (presenterOverviewOn) buildPresenterOverview();
        else requestAnimationFrame(fitPresenterFrames);
        renderAutoState();
      }

      function mountShell() {
        if (document.getElementById("ppt-presenter")) return;
        document.body.insertAdjacentHTML(
          "beforeend",
          `<div id="ppt-presenter" data-layout="balanced" aria-label="演讲者视图">
      <div class="ppt-presenter-top"><div><div class="ppt-presenter-brand">演讲者视图 <button class="ppt-ui-btn" id="ppt-source">源码与许可</button></div><div class="ppt-presenter-meta"><span id="ppt-plan"></span><span id="ppt-section" hidden></span></div></div><div class="ppt-presenter-meta"><span id="ppt-sync" class="ppt-sync" data-state="disconnected" title="表示观众页面的软件同步状态，不代表 HDMI 等物理线缆状态">观众屏 · 未连接</span><button id="ppt-auto-toggle" class="ppt-ui-btn ppt-auto-state" type="button">自动翻页 · 关闭</button><button id="ppt-preflight" class="ppt-ui-btn" type="button">检查</button><button id="ppt-settings" class="ppt-ui-btn" type="button">设置</button><button id="ppt-reopen" class="ppt-ui-btn" type="button">重新打开观众屏</button><button id="ppt-exit" class="ppt-ui-btn" type="button" title="退出演讲者模式 (P)">退出 (P)</button></div></div>
      <div class="ppt-presenter-main"><div class="ppt-preview-stack"><div class="ppt-stage-card"><div class="ppt-stage-label"><span>当前页</span><span class="ppt-annotation-tools"><button id="ppt-grid" class="ppt-ui-btn ppt-grid-btn" type="button" aria-pressed="false" title="宫格选页（Esc）"><span class="ppt-grid-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span>宫格</button><button class="ppt-ui-btn" data-ppt-tool="laser" type="button" title="激光笔（L）">激光</button><button class="ppt-ui-btn" data-ppt-tool="circle" type="button" title="圈选（C）">圈选</button><button class="ppt-ui-btn" type="button" data-ppt-tool="pen">画笔</button><button id="ppt-ink-clear" class="ppt-ui-btn ppt-clear-btn" type="button" title="清除标记（X）">清除</button></span><span id="ppt-current-label"></span></div><div class="ppt-frame-viewport"><iframe id="ppt-current-frame" class="ppt-frame" title="当前页预览"></iframe><canvas id="ppt-presenter-ink" class="ppt-annotation-layer" aria-label="演讲标注层"></canvas></div></div><div class="ppt-stage-card" id="ppt-next-card"><div class="ppt-stage-label"><span>下一页</span><span id="ppt-next-label"></span></div><div class="ppt-frame-viewport"><iframe id="ppt-next-frame" class="ppt-frame ppt-next-frame" title="下一页预览"></iframe></div></div><div id="ppt-presenter-overview" class="ppt-presenter-overview" hidden><div class="ppt-overview-head"><strong>选择页面</strong><button id="ppt-overview-close" class="ppt-ui-btn" type="button">返回预览</button></div><div id="ppt-presenter-overview-grid" class="ppt-overview-grid"></div></div></div>
      <div class="ppt-notes-card"><div class="ppt-notes-head"><div class="ppt-notes-label">标题</div><div id="ppt-notes-title" class="ppt-notes-title"></div><div class="ppt-purpose-block"><div class="ppt-notes-label">本页目的</div><div id="ppt-notes-purpose" class="ppt-purpose-copy"></div></div><div class="ppt-notes-draft-head"><div><div class="ppt-notes-label">草稿（备注）</div><div id="ppt-note-meta" class="ppt-note-meta"></div></div><span class="ppt-notes-tools"><span id="ppt-saved" class="ppt-saved">已保存</span><button id="ppt-note-smaller" class="ppt-ui-btn" type="button" title="缩小备注字号">A−</button><button id="ppt-note-larger" class="ppt-ui-btn" type="button" title="放大备注字号">A+</button></span></div></div><textarea id="ppt-note-editor" class="ppt-note-editor" spellcheck="false" aria-label="本页演讲备注"></textarea></div></div>
      <div class="ppt-presenter-bottom"><div class="ppt-time-dashboard"><div class="ppt-time-stat"><span class="ppt-time-label">已进行</span><strong id="ppt-clock" class="ppt-time-value">00:00</strong><span class="ppt-time-hint">总时长</span></div><div class="ppt-time-stat"><span class="ppt-time-label">本页</span><strong id="ppt-slide-clock" class="ppt-time-value">00:00</strong><span id="ppt-slide-plan" class="ppt-time-hint">计划 —</span></div><div id="ppt-slide-status-box" class="ppt-time-stat"><span id="ppt-slide-status-label" class="ppt-time-label">计划</span><strong id="ppt-slide-status" class="ppt-time-value">—</strong><span id="ppt-slide-status-hint" class="ppt-time-hint">未设置</span></div></div><div class="ppt-control-stack"><div class="ppt-controls"><button id="ppt-first" class="ppt-ui-btn" type="button">首页</button><button id="ppt-prev" class="ppt-ui-btn" type="button">上一页</button><button id="ppt-next" class="ppt-ui-btn" type="button">下一页</button><button id="ppt-last" class="ppt-ui-btn" type="button">尾页</button></div><div class="ppt-session-actions"><button id="ppt-timer-toggle" class="ppt-ui-btn" type="button">开始计时</button><button id="ppt-timer-reset" class="ppt-ui-btn" type="button">重置计时</button><button id="ppt-rehearsal" class="ppt-ui-btn" type="button">排练</button></div></div><div class="ppt-page-state"><strong id="ppt-page-count"></strong><span id="ppt-page-percent"></span></div></div>
      <div id="ppt-dialog" class="ppt-dialog" hidden><div class="ppt-dialog-panel" role="dialog" aria-modal="true"><div class="ppt-dialog-head"><div id="ppt-dialog-title" class="ppt-dialog-title"></div><button id="ppt-dialog-close" class="ppt-ui-btn" type="button">关闭</button></div><div id="ppt-dialog-body" class="ppt-dialog-body"></div></div></div>
    </div>`,
        );
        document.getElementById("ppt-reopen").onclick = reopenAudience;
        document.getElementById("ppt-exit").onclick = exitPresenter;
        document.getElementById("ppt-source").onclick = showSource;
        document.getElementById("ppt-preflight").onclick = openPreflight;
        document.getElementById("ppt-settings").onclick = openSettings;
        document.getElementById("ppt-first").onclick = () =>
          go(0, { force: true });
        document.getElementById("ppt-prev").onclick = () =>
          go(idx - 1, { force: true });
        document.getElementById("ppt-grid").onclick = () =>
          togglePresenterOverview();
        document.getElementById("ppt-overview-close").onclick = () =>
          togglePresenterOverview(false);
        document.getElementById("ppt-next").onclick = () => stage.next();
        document.getElementById("ppt-last").onclick = () =>
          go(idx === total - 1 ? 0 : total - 1, { force: true });
        document.getElementById("ppt-timer-toggle").onclick = toggleTimer;
        document.getElementById("ppt-timer-reset").onclick = resetTimer;
        document.getElementById("ppt-rehearsal").onclick = toggleRehearsal;
        document.getElementById("ppt-auto-toggle").onclick = toggleAutoAdvance;
        document.getElementById("ppt-note-smaller").onclick = () =>
          setNoteSize(noteSize - 1);
        document.getElementById("ppt-note-larger").onclick = () =>
          setNoteSize(noteSize + 1);
        document
          .getElementById("ppt-note-editor")
          .addEventListener("input", saveNote);
        document
          .querySelectorAll("[data-ppt-tool]")
          .forEach(
            (button) =>
              (button.onclick = () =>
                setAnnotationTool(button.dataset.pptTool)),
          );
        document.getElementById("ppt-ink-clear").onclick = () =>
          clearAnnotations(true);
        const ink = document.getElementById("ppt-presenter-ink");
        ink.addEventListener("pointerdown", onAnnotationPointerDown);
        ink.addEventListener("pointermove", onAnnotationPointerMove);
        ink.addEventListener("pointerup", onAnnotationPointerUp);
        ink.addEventListener("pointercancel", onAnnotationPointerUp);
        ink.addEventListener("pointerleave", onAnnotationPointerLeave);
        document.getElementById("ppt-dialog-close").onclick = closeDialog;
        document.getElementById("ppt-dialog").onclick = (event) => {
          if (event.target.id === "ppt-dialog") closeDialog();
        };
        if ("ResizeObserver" in window) {
          presenterFrameObserver = new ResizeObserver(() =>
            requestAnimationFrame(fitPresenterFrames),
          );
          presenterFrameObserver.observe(
            document.querySelector(".ppt-preview-stack"),
          );
        } else addEventListener("resize", fitPresenterFrames);
        setNoteSize(noteSize, false);
        applyLayout(layoutMode, false);
        requestAnimationFrame(fitPresenterFrames);
      }
      function updateShell() {
        if (mode !== "presenter") return;
        mountShell();
        const n = noteAt(idx),
          next = Math.min(idx + 1, total - 1),
          id = slideId(idx),
          editor = document.getElementById("ppt-note-editor");
        const currentFrame = document.getElementById("ppt-current-frame"),
          nextFrame = document.getElementById("ppt-next-frame");
        if (currentFrame.dataset.slide !== String(idx))
          updatePreviewFrame(currentFrame, idx);
        if (nextFrame.dataset.slide !== String(next))
          updatePreviewFrame(nextFrame, next);
        document
          .getElementById("ppt-next-card")
          .classList.toggle("is-end", idx === total - 1);
        document.getElementById("ppt-current-label").textContent =
          `${idx + 1} / ${total}`;
        document.getElementById("ppt-next-label").textContent =
          idx === total - 1 ? "已到尾页" : `${next + 1} / ${total}`;
        document.getElementById("ppt-notes-title").textContent =
          n.title || `第 ${idx + 1} 页`;
        document.getElementById("ppt-notes-purpose").textContent =
          n.purpose || "—";
        const target = plannedMsAt(idx);
        document.getElementById("ppt-note-meta").textContent =
          `建议 ${target ? (target / 60000).toFixed(1) : "—"} 分钟 · ${id}`;
        document.getElementById("ppt-page-count").textContent =
          `第 ${idx + 1} / ${total} 页`;
        document.getElementById("ppt-page-percent").textContent =
          `${Math.round(((idx + 1) / total) * 100)}%`;
        document.getElementById("ppt-first").disabled = idx === 0;
        document.getElementById("ppt-prev").disabled = idx === 0;
        document.getElementById("ppt-next").disabled =
          idx === total - 1 && stage.revealed === stage.steps.length;
        document.getElementById("ppt-last").textContent =
          idx === total - 1 ? "重新开始" : "尾页";
        if (renderedNoteId !== id) {
          renderedNoteId = id;
          editor.value = loadNoteValue(id, idx, n);
          editor.scrollTop = 0;
          document.getElementById("ppt-saved").textContent = "已保存";
        }
        if (presenterOverviewOn) buildPresenterOverview();
        requestAnimationFrame(fitPresenterFrames);
        renderTimer();
        updateSyncStatus();
      }
      function saveNote() {
        const saved = document.getElementById("ppt-saved");
        saved.textContent = "保存中…";
        saved.classList.remove("ppt-saved");
        clearTimeout(saveTimer);
        localStorage.setItem(
          noteStorageKey(renderedNoteId),
          document.getElementById("ppt-note-editor").value,
        );
        saveTimer = setTimeout(() => {
          saved.textContent = "已保存";
          saved.classList.add("ppt-saved");
        }, 300);
      }
      function setNoteSize(value, persist = true) {
        noteSize = Math.max(14, Math.min(26, value));
        document.documentElement.style.setProperty(
          "--ppt-note-size",
          `${noteSize}px`,
        );
        if (persist)
          localStorage.setItem("guizang-ppt-note-size", String(noteSize));
      }
      function currentElapsed() {
        return elapsed + (timerRunning ? Date.now() - timerStartedAt : 0);
      }
      function currentSlideElapsed(i = idx) {
        return (
          slideElapsed[i] +
          (timerRunning && timedSlideIndex === i
            ? Date.now() - slideTimerStartedAt
            : 0)
        );
      }
      function commitRunningTime(now = Date.now()) {
        if (!timerRunning) return;
        elapsed += now - timerStartedAt;
        slideElapsed[timedSlideIndex] += now - slideTimerStartedAt;
        timerStartedAt = now;
        slideTimerStartedAt = now;
      }
      function rollSlideTimer(nextIndex) {
        if (timerRunning) commitRunningTime();
        timedSlideIndex = nextIndex;
        slideTimerStartedAt = Date.now();
      }
      function renderTimer() {
        const totalUsed = currentElapsed(),
          pageUsed = currentSlideElapsed(),
          target = plannedMsAt(idx),
          clock = document.getElementById("ppt-clock");
        if (clock) clock.textContent = durationText(totalUsed);
        const slideClock = document.getElementById("ppt-slide-clock"),
          slidePlan = document.getElementById("ppt-slide-plan"),
          statusBox = document.getElementById("ppt-slide-status-box"),
          statusLabel = document.getElementById("ppt-slide-status-label"),
          statusValue = document.getElementById("ppt-slide-status"),
          statusHint = document.getElementById("ppt-slide-status-hint");
        if (slideClock) slideClock.textContent = durationText(pageUsed);
        if (slidePlan)
          slidePlan.textContent = target
            ? `计划 ${durationText(target)}`
            : "计划 —";
        if (statusBox && statusLabel && statusValue && statusHint) {
          const over = Boolean(target && pageUsed > target),
            remaining = Boolean(target && !over);
          statusBox.classList.toggle("is-over", over);
          statusBox.classList.toggle("is-remaining", remaining);
          statusLabel.textContent = over ? "超时" : remaining ? "剩余" : "计划";
          statusValue.textContent = target
            ? durationText(Math.abs(target - pageUsed))
            : "—";
          statusHint.textContent = over
            ? "已超出本页计划"
            : remaining
              ? "距本页计划"
              : "未设置";
        }
        const totalPlan = totalPlannedMs(),
          plan = document.getElementById("ppt-plan");
        if (plan)
          plan.textContent = totalPlan
            ? `计划 ${Number(totalPlan / 60000).toFixed(1)} 分钟 · 预计 ${clockTime(Date.now() + Math.max(0, totalPlan - totalUsed))}`
            : "计划 —";
        const section = sectionInfo(idx),
          sectionEl = document.getElementById("ppt-section");
        if (sectionEl) {
          sectionEl.hidden = !section;
          sectionEl.textContent = section
            ? `${section.name} · ${section.position}/${section.count}${section.planned ? ` · 剩余 ${durationText(Math.max(0, section.planned - section.used))}` : ""}`
            : "";
        }
        const timerButton = document.getElementById("ppt-timer-toggle");
        if (timerButton)
          timerButton.textContent = timerRunning
            ? "暂停"
            : totalUsed
              ? "继续计时"
              : "开始计时";
        const rehearsalButton = document.getElementById("ppt-rehearsal");
        if (rehearsalButton) {
          rehearsalButton.textContent = rehearsalActive ? "结束排练" : "排练";
          rehearsalButton.classList.toggle("ppt-rehearsal-on", rehearsalActive);
        }
        renderAutoState();
      }
      function toggleTimer() {
        const now = Date.now();
        if (timerRunning) {
          commitRunningTime(now);
          timerRunning = false;
        } else {
          timerStartedAt = now;
          slideTimerStartedAt = now;
          timedSlideIndex = idx;
          timerRunning = true;
        }
        renderTimer();
      }
      function resetTimer() {
        elapsed = 0;
        slideElapsed = Array(total).fill(0);
        timedSlideIndex = idx;
        if (timerRunning) {
          timerStartedAt = Date.now();
          slideTimerStartedAt = timerStartedAt;
        } else {
          timerStartedAt = 0;
          slideTimerStartedAt = 0;
        }
        renderTimer();
      }
      function rehearsalHistory() {
        try {
          return JSON.parse(
            localStorage.getItem(storageKey("rehearsals")) || "[]",
          );
        } catch (e) {
          return [];
        }
      }
      function toggleRehearsal() {
        if (rehearsalActive) {
          finishRehearsal(true);
          return;
        }
        rehearsalActive = true;
        if (timerRunning) {
          commitRunningTime();
          timerRunning = false;
        }
        resetTimer();
        toggleTimer();
        renderTimer();
      }
      function finishRehearsal(showSummary) {
        if (!rehearsalActive) return;
        if (timerRunning) {
          commitRunningTime();
          timerRunning = false;
        }
        const result = {
          endedAt: Date.now(),
          totalMs: elapsed,
          slides: slideElapsed.map((ms, i) => ({
            index: i,
            id: slideId(i),
            title: noteAt(i).title || slideId(i),
            ms,
            targetMs: plannedMsAt(i),
          })),
        };
        const history = rehearsalHistory();
        history.unshift(result);
        try {
          localStorage.setItem(
            storageKey("rehearsals"),
            JSON.stringify(history.slice(0, 5)),
          );
        } catch (e) {}
        rehearsalActive = false;
        renderTimer();
        if (showSummary) openRehearsalSummary(result, history.slice(0, 5));
      }
      function openRehearsalSummary(result, history) {
        const rows = result.slides
          .filter((item) => item.ms > 0)
          .map(
            (item) =>
              `<tr><td>${item.index + 1}</td><td>${escapeHTML(item.title)}</td><td>${durationText(item.ms)}</td><td>${item.targetMs ? signedDuration(item.ms - item.targetMs) : "—"}</td></tr>`,
          )
          .join("");
        const recent = history
          .map(
            (item) =>
              `<div class="ppt-dialog-row"><span>${new Date(item.endedAt).toLocaleString()}</span><strong>${durationText(item.totalMs)}</strong></div>`,
          )
          .join("");
        openDialog(
          "排练记录",
          `<div class="ppt-dialog-section"><div class="ppt-dialog-row"><span>本次总时长</span><strong>${durationText(result.totalMs)}</strong></div><table class="ppt-summary"><thead><tr><th>#</th><th>页面</th><th>实际</th><th>与计划相比</th></tr></thead><tbody>${rows || '<tr><td colspan="4">没有记录到页面时间</td></tr>'}</tbody></table></div><div class="ppt-dialog-section"><h3>最近排练</h3>${recent}</div>`,
        );
      }

      function autoDurationMs(i = idx) {
        const explicit = Number(noteAt(i).autoAdvanceSeconds);
        const seconds =
          Number.isFinite(explicit) && explicit > 0
            ? explicit
            : autoGlobalSeconds;
        return seconds > 0 ? seconds * 1000 : null;
      }
      function armAutoAdvance() {
        autoDeadline = 0;
        autoRemainingMs = autoDurationMs() || 0;
      }
      function autoBlockedReason() {
        if (presenterOverviewOn) return "宫格选页中";
        if (annotationTool !== "none") return "标注中";
        if (screenMode !== "normal") return "观众屏已暂停";
        if (document.hidden) return "窗口不可见";
        const dialog = document.getElementById("ppt-dialog");
        if (dialog && !dialog.hidden) return "设置中";
        if (audienceOpenedAt && syncState() !== "synced")
          return "等待观众屏同步";
        return "";
      }
      function updateAutoAdvance() {
        if (mode !== "presenter" || !autoEnabled) return;
        const duration = autoDurationMs();
        if (
          !duration ||
          (idx === total - 1 && stage.revealed === stage.steps.length)
        )
          return;
        const blocked = autoBlockedReason(),
          now = Date.now();
        if (blocked) {
          if (autoDeadline) {
            autoRemainingMs = Math.max(0, autoDeadline - now);
            autoDeadline = 0;
          }
          return;
        }
        if (!autoDeadline) autoDeadline = now + (autoRemainingMs || duration);
        autoRemainingMs = Math.max(0, autoDeadline - now);
        if (now >= autoDeadline) {
          autoDeadline = 0;
          autoRemainingMs = 0;
          stage.next();
        }
      }
      function renderAutoState() {
        const button = document.getElementById("ppt-auto-toggle");
        if (!button) return;
        const duration = autoDurationMs(),
          blocked = autoEnabled ? autoBlockedReason() : "";
        button.classList.toggle("is-on", autoEnabled && !blocked);
        button.classList.toggle("is-paused", autoEnabled && Boolean(blocked));
        if (!autoEnabled) button.textContent = "自动翻页 · 关闭";
        else if (!duration) button.textContent = "自动翻页 · 等待时长";
        else if (idx === total - 1 && stage.revealed === stage.steps.length)
          button.textContent = "自动翻页 · 已结束";
        else if (blocked) button.textContent = `自动翻页 · ${blocked}`;
        else
          button.textContent = `自动翻页 · ${durationText(autoRemainingMs || duration)}`;
      }
      function toggleAutoAdvance() {
        if (!autoEnabled && !autoDurationMs()) {
          openSettings();
          return;
        }
        autoEnabled = !autoEnabled;
        localStorage.setItem(
          storageKey("auto-enabled"),
          autoEnabled ? "1" : "0",
        );
        armAutoAdvance();
        renderAutoState();
      }

      function openDialog(title, html) {
        const dialog = document.getElementById("ppt-dialog");
        if (!dialog) return;
        document.getElementById("ppt-dialog-title").textContent = title;
        document.getElementById("ppt-dialog-body").innerHTML = html;
        dialog.hidden = false;
        renderAutoState();
      }
      function closeDialog() {
        const dialog = document.getElementById("ppt-dialog");
        if (dialog) dialog.hidden = true;
        renderAutoState();
      }
      function applyLayout(value, persist = true) {
        layoutMode = ["balanced", "slides", "notes"].includes(value)
          ? value
          : "balanced";
        document
          .getElementById("ppt-presenter")
          ?.setAttribute("data-layout", layoutMode);
        if (persist) localStorage.setItem(storageKey("layout"), layoutMode);
        requestAnimationFrame(fitPresenterFrames);
      }
      function applyAudienceScreen(value) {
        const cover = document.getElementById("ppt-audience-cover");
        if (!cover) return;
        cover.classList.remove("is-ended");
        cover.textContent = "";
        if (value === "black" || value === "white") {
          cover.style.display = "block";
          cover.style.background = value;
        } else cover.style.display = "none";
      }
      function showAudienceEnded() {
        const cover = document.getElementById("ppt-audience-cover");
        if (cover) {
          cover.style.display = "";
          cover.style.background = "";
          cover.textContent = "演示已结束";
          cover.classList.add("is-ended");
        }
        setTimeout(() => {
          try {
            window.close();
          } catch (e) {}
        }, 120);
      }
      function setScreenMode(value) {
        const next = ["normal", "black", "white", "frozen"].includes(value)
            ? value
            : "normal",
          wasFrozen = audienceFrozen;
        screenMode = next;
        audienceFrozen = next === "frozen";
        emit({ type: "screen", mode: next });
        if (wasFrozen && !audienceFrozen) sendGoto(true);
        updateSyncStatus();
        armAutoAdvance();
        renderAutoState();
      }
      function openSettings() {
        openDialog(
          "演示设置",
          `<div class="ppt-settings-card"><label class="ppt-switch-row" for="ppt-auto-enabled-setting"><span><strong>自动翻页</strong><br><span class="ppt-muted">需要时手动开启，默认关闭</span></span><input id="ppt-auto-enabled-setting" type="checkbox" ${autoEnabled ? "checked" : ""}><span class="ppt-switch" aria-hidden="true"></span></label><div class="ppt-field"><label for="ppt-auto-seconds-setting">全局间隔</label><div class="ppt-stepper"><button id="ppt-auto-minus" type="button" aria-label="减少一秒">−</button><input id="ppt-auto-seconds-setting" type="number" min="1" step="1" value="${autoGlobalSeconds || ""}" placeholder="—"><span class="ppt-stepper-unit">秒</span><button id="ppt-auto-plus" type="button" aria-label="增加一秒">+</button></div></div><button id="ppt-settings-save" class="ppt-ui-btn ppt-settings-save" type="button">保存自动翻页</button><p class="ppt-settings-copy">单页 autoAdvanceSeconds 优先于全局间隔；minutes 只是讲述计划。</p></div><div class="ppt-settings-card"><h3>演讲者布局</h3><p class="ppt-settings-copy">根据屏幕宽度调整页面与备注的比例</p><div class="ppt-segmented"><button class="ppt-ui-btn" data-layout-choice="balanced" type="button">均衡</button><button class="ppt-ui-btn" data-layout-choice="slides" type="button">页面优先</button><button class="ppt-ui-btn" data-layout-choice="notes" type="button">备注优先</button></div></div><div class="ppt-settings-card"><h3>观众屏</h3><p class="ppt-settings-copy">临时遮挡或冻结观众屏</p><div class="ppt-segmented screen"><button class="ppt-ui-btn" data-screen-choice="normal" type="button">正常</button><button class="ppt-ui-btn" data-screen-choice="black" type="button">黑屏 B</button><button class="ppt-ui-btn" data-screen-choice="white" type="button">白屏 W</button><button class="ppt-ui-btn" data-screen-choice="frozen" type="button">冻结 F</button></div></div><div class="ppt-dialog-section"><button id="ppt-open-shortcuts" class="ppt-ui-btn" type="button">查看快捷键</button></div>`,
        );
        document.querySelectorAll("[data-layout-choice]").forEach((button) => {
          button.classList.toggle(
            "ppt-primary",
            button.dataset.layoutChoice === layoutMode,
          );
          button.onclick = () => {
            applyLayout(button.dataset.layoutChoice);
            openSettings();
          };
        });
        document.querySelectorAll("[data-screen-choice]").forEach((button) => {
          button.classList.toggle(
            "ppt-primary",
            button.dataset.screenChoice === screenMode,
          );
          button.onclick = () => {
            setScreenMode(button.dataset.screenChoice);
            openSettings();
          };
        });
        const secondsInput = document.getElementById(
            "ppt-auto-seconds-setting",
          ),
          stepSeconds = (delta) => {
            const current = Math.max(0, Number(secondsInput.value || 0));
            secondsInput.value = String(Math.max(1, current + delta));
          };
        document.getElementById("ppt-auto-minus").onclick = () =>
          stepSeconds(-1);
        document.getElementById("ppt-auto-plus").onclick = () => stepSeconds(1);
        document.getElementById("ppt-settings-save").onclick = () => {
          autoEnabled = document.getElementById(
            "ppt-auto-enabled-setting",
          ).checked;
          autoGlobalSeconds = Math.max(0, Number(secondsInput.value || 0));
          localStorage.setItem(
            storageKey("auto-enabled"),
            autoEnabled ? "1" : "0",
          );
          localStorage.setItem(
            storageKey("auto-seconds"),
            String(autoGlobalSeconds),
          );
          armAutoAdvance();
          closeDialog();
        };
        document.getElementById("ppt-open-shortcuts").onclick = openShortcuts;
      }
      function openShortcuts() {
        const items = [
          ["P", "退出演讲者模式"],
          ["← / →", "上一页 / 下一页"],
          ["Home / End", "首页 / 尾页"],
          ["Esc", "宫格选页；标注工具激活时先退出工具"],
          ["L", "激光笔"],
          ["C", "圈选"],
          ["X", "清除标记"],
          ["B / W", "观众屏黑屏 / 白屏"],
          ["F", "冻结 / 恢复观众屏"],
          ["A", "开启 / 关闭自动翻页"],
          ["R", "开始 / 结束排练"],
          ["?", "快捷键说明"],
        ];
        openDialog(
          "快捷键",
          `<div class="ppt-shortcuts">${items.map(([key, label]) => `<kbd>${key}</kbd><span>${label}</span>`).join("")}</div>`,
        );
      }
      function preflightChecks() {
        const images = [...document.images],
          videos = [...document.querySelectorAll("video")],
          frame = document.getElementById("ppt-current-frame"),
          rect = frame?.getBoundingClientRect();
        return [
          {
            label: "观众屏连接",
            ok: ["single", "synced", "frozen"].includes(syncState()),
            detail: `当前状态：${document.getElementById("ppt-sync")?.textContent || "未连接"}`,
          },
          {
            label: "弹窗权限",
            ok: !popupBlocked,
            detail: popupBlocked ? "浏览器阻止了观众窗口" : "未检测到弹窗拦截",
          },
          {
            label: "全屏状态",
            ok: Boolean(document.fullscreenElement),
            warn: true,
            detail: document.fullscreenElement
              ? "已进入全屏"
              : "尚未全屏，可在演讲前进入",
          },
          {
            label: "字体加载",
            ok: !document.fonts || document.fonts.status === "loaded",
            detail: document.fonts
              ? `状态：${document.fonts.status}`
              : "浏览器不提供字体状态",
          },
          {
            label: "图片资源",
            ok: images.every(
              (image) => image.complete && image.naturalWidth > 0,
            ),
            detail: `${images.filter((image) => image.complete && image.naturalWidth > 0).length} / ${images.length} 已加载`,
          },
          {
            label: "视频资源",
            ok: videos.every((video) => video.readyState >= 2),
            detail: videos.length
              ? `${videos.filter((video) => video.readyState >= 2).length} / ${videos.length} 可播放`
              : "没有视频",
          },
          {
            label: "当前页 16:9",
            ok: Boolean(
              rect && Math.abs(rect.width / rect.height - 16 / 9) < 0.003,
            ),
            detail: rect
              ? `${Math.round(rect.width)} × ${Math.round(rect.height)}`
              : "尚未渲染",
          },
        ];
      }
      function openPreflight() {
        const checks = preflightChecks(),
          html = checks
            .map(
              (item) =>
                `<div class="ppt-dialog-row"><div class="ppt-check ${item.ok ? "is-ok" : item.warn ? "is-warn" : ""}"><span class="ppt-check-dot"></span><span><strong>${item.label}</strong><br><span class="ppt-muted">${item.detail}</span></span></div><strong>${item.ok ? "正常" : item.warn ? "建议" : "异常"}</strong></div>`,
            )
            .join("");
        openDialog(
          "演前检查",
          `<div class="ppt-dialog-section">${html}</div><div class="ppt-dialog-section"><button id="ppt-preflight-refresh" class="ppt-ui-btn" type="button">重新检查</button> <button id="ppt-enter-fullscreen" class="ppt-ui-btn" type="button">进入全屏</button></div><p class="ppt-muted">这里只能检查浏览器和观众页面的软件状态，不能确认 HDMI、转接器或投影仪线缆是否物理连接。</p>`,
        );
        document.getElementById("ppt-preflight-refresh").onclick =
          openPreflight;
        document.getElementById("ppt-enter-fullscreen").onclick = async () => {
          try {
            await document.documentElement.requestFullscreen();
          } catch (e) {}
          openPreflight();
        };
      }

      function initTransport() {
        if (transportReady) return;
        transportReady = true;
        if ("BroadcastChannel" in window) {
          try {
            channel = new BroadcastChannel(channelName());
            channel.onmessage = (e) => receive(e.data);
          } catch (e) {}
        }
        addEventListener("message", (e) => receive(e.data));
        addEventListener("storage", (e) => {
          if (e.key === syncKey() && e.newValue) {
            try {
              receive(JSON.parse(e.newValue));
            } catch (err) {}
          }
        });
      }
      function emit(payload, { persist = true } = {}) {
        if (mode === "presenter" && !audienceOpenedAt) return;
        const message = {
          __guizangPptSync: 1,
          session,
          role: mode,
          ...payload,
          at: Date.now(),
          nonce: Math.random().toString(36).slice(2),
        };
        try {
          channel?.postMessage(message);
        } catch (e) {}
        if (persist)
          try {
            localStorage.setItem(syncKey(), JSON.stringify(message));
          } catch (e) {}
        try {
          if (mode === "presenter" && audienceWindow && !audienceWindow.closed)
            audienceWindow.postMessage(message, "*");
        } catch (e) {}
        try {
          if (mode === "audience" && window.opener && !window.opener.closed)
            window.opener.postMessage(message, "*");
        } catch (e) {}
      }
      function receive(message) {
        if (
          !message ||
          message.__guizangPptSync !== 1 ||
          message.session !== session ||
          message.role === mode
        )
          return;
        if (message.nonce) {
          if (seenNonceSet.has(message.nonce)) return;
          seenNonceSet.add(message.nonce);
          seenNonces.push(message.nonce);
          if (seenNonces.length > 256) seenNonceSet.delete(seenNonces.shift());
        }
        if (mode === "presenter") {
          if (!audienceOpenedAt) return;
          if (message.type === "navigate" && !audienceFrozen) {
            if (message.key === "ArrowLeft") stage.prev();
            if (message.key === "ArrowRight") stage.next();
            return;
          }
          if (message.type === "ready") {
            popupBlocked = false;
            sendGoto(true);
          }
          if (message.type === "ack" && Number(message.seq) >= lastAckSeq) {
            lastAckAt = Date.now();
            lastAckIndex = Number(message.index);
            lastAckSeq = Number(message.seq);
            updateSyncStatus();
          }
          return;
        }
        if (mode !== "audience") return;
        if (message.type === "bye") {
          showAudienceEnded();
          return;
        }
        if (message.type === "screen") {
          applyAudienceScreen(message.mode);
          return;
        }
        if (message.type === "laser" && Number(message.index) === idx) {
          audienceLaser = message.point || null;
          audienceLaserHideAt = Date.now() + 650;
          renderInks();
          return;
        }
        if (
          message.type === "circle" &&
          Number(message.index) === idx &&
          message.circle
        ) {
          audienceCircles.push(message.circle);
          renderInks();
          return;
        }
        if (message.type === "clear" && Number(message.index) === idx) {
          audienceLaser = null;
          audienceCircles = [];
          renderInks();
          return;
        }
        if (message.type === "goto" || message.type === "ping") {
          if (message.type === "goto") {
            if (message.seq < seq) return;
            seq = message.seq;
            audienceLaser = null;
            audienceCircles = Array.isArray(message.circles)
              ? message.circles
              : [];
            applyAudienceScreen(message.screenMode);
            go(Number(message.index));
            stage.reveal(message.steps || 0);
          }
          emit({ type: "ack", index: idx, seq });
        }
      }
      function receivePreview(message) {
        if (
          !message ||
          message.__guizangPptSync !== 1 ||
          message.session !== session ||
          message.role !== "presenter" ||
          message.type !== "preview-goto"
        )
          return;
        go(Number(message.index));
        stage.reveal(message.steps || 0);
      }
      function sendGoto(force = false) {
        if (mode !== "presenter" || audienceFrozen) return;
        if (force || lastAckIndex !== idx) seq++;
        emit({
          type: "goto",
          index: idx,
          steps: stage.revealed,
          seq,
          screenMode,
          circles,
        });
        updateSyncStatus();
      }
      function syncState() {
        if (!audienceOpenedAt) return "single";
        if (popupBlocked) return "blocked";
        if (audienceWindow && audienceWindow.closed) return "disconnected";
        if (audienceFrozen) return "frozen";
        if (!lastAckAt)
          return audienceOpenedAt && Date.now() - audienceOpenedAt < 2600
            ? "connecting"
            : "disconnected";
        if (Date.now() - lastAckAt > 2600) return "disconnected";
        if (lastAckIndex !== idx || lastAckSeq < seq) return "unsynced";
        return "synced";
      }
      function updateSyncStatus() {
        const el = document.getElementById("ppt-sync");
        if (!el) return;
        const state = syncState();
        const labels = {
          blocked: "弹窗被拦截",
          disconnected: "未连接",
          connecting: "连接中",
          unsynced: "未同步",
          frozen: "已冻结",
          synced: `已同步 · 第 ${idx + 1} 页`,
        };
        el.dataset.state = state;
        el.textContent =
          state === "single" ? "单屏模式" : `观众屏 · ${labels[state]}`;
        document.getElementById("ppt-reopen").textContent =
          state === "single" ? "打开观众屏" : "重新打开观众屏";
      }
      function reopenAudience() {
        initTransport();
        popupBlocked = false;
        audienceOpenedAt = Date.now();
        lastAckAt = 0;
        lastAckIndex = -1;
        lastAckSeq = -1;
        if (audienceFrozen) {
          audienceFrozen = false;
          screenMode = "normal";
        }
        audienceWindow = window.open(
          frameUrl("audience", idx),
          `guizang-ppt-audience-${session}`,
          "popup=yes,width=1440,height=900",
        );
        if (!audienceWindow) popupBlocked = true;
        updateSyncStatus();
      }
      function enterPresenter() {
        if (mode === "presenter") return;
        mode = "presenter";
        stage.inert = true;
        stage.querySelectorAll("video,audio").forEach((media) => media.pause());
        timedSlideIndex = idx;
        mountShell();
        document.body.classList.remove("ppt-audience", "ppt-preview");
        document.body.classList.add("ppt-presenter");
        document.title = `演讲者视图 · ${originalTitle}`;
        updateShell();
        armAutoAdvance();
      }
      function exitPresenter() {
        setAnnotationTool("none");
        clearAnnotations(false);
        closeDialog();
        screenMode = "normal";
        audienceFrozen = false;
        stage.inert = false;
        document.querySelectorAll("#ppt-presenter iframe").forEach((frame) => {
          frame.removeAttribute("src");
          delete frame.dataset.slide;
        });
        if (rehearsalActive) finishRehearsal(false);
        else if (timerRunning) {
          commitRunningTime();
          timerRunning = false;
        }
        togglePresenterOverview(false);
        emit({ type: "bye" });
        audienceWindow = null;
        audienceOpenedAt = 0;
        popupBlocked = false;
        lastAckAt = 0;
        lastAckIndex = -1;
        lastAckSeq = -1;
        mode = "deck";
        document.body.classList.remove("ppt-presenter");
        document.title = originalTitle;
      }
      function initAudience() {
        mode = "audience";
        document.body.classList.add("ppt-audience");
        document.title = `观众屏 · ${originalTitle}`;
        document.body.insertAdjacentHTML(
          "beforeend",
          '<canvas id="ppt-audience-ink" aria-hidden="true"></canvas><div id="ppt-audience-cover" aria-hidden="true"></div>',
        );
        const resize = () => {
          const bounds = stage.shadowRoot
            .querySelector(".canvas")
            .getBoundingClientRect();
          sizeInk(
            document.getElementById("ppt-audience-ink"),
            bounds.width,
            bounds.height,
          );
          renderInks();
        };
        addEventListener("resize", resize);
        resize();
        initTransport();
        emit({ type: "ready", index: idx });
      }
      function initPreview() {
        mode = "preview";
        document.body.classList.add("ppt-preview");
        addEventListener("message", (e) => {
          if (e.source === parent) receivePreview(e.data);
        });
      }
      function onSlideChange(nextIndex) {
        if (mode !== "presenter") return;
        rollSlideTimer(nextIndex);
        circles = [];
        draftCircle = null;
        laserPoint = null;
        annotationPointerDown = false;
        armAutoAdvance();
        updateShell();
        sendGoto();
      }
      function handleKey(e) {
        const editable = e.target?.matches?.(
          'input,textarea,[contenteditable="true"]',
        );
        if (editable) {
          if (e.key === "Escape") e.target.blur();
          return true;
        }
        if (
          mode === "audience" &&
          ["ArrowLeft", "ArrowRight"].includes(e.key) &&
          !e.target.closest?.("audio,video")
        ) {
          e.preventDefault();
          emit({ type: "navigate", key: e.key }, { persist: false });
          return true;
        }
        if (mode === "audience" || mode === "preview") return true;
        if (
          mode === "deck" &&
          e.key?.toLowerCase() === "p" &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.altKey
        ) {
          e.preventDefault();
          enterPresenter();
          return true;
        }
        if (mode !== "presenter") return false;
        const key = e.key?.toLowerCase();
        const dialog = document.getElementById("ppt-dialog");
        if (!dialog?.hidden) {
          if (e.key === "Escape") {
            e.preventDefault();
            closeDialog();
          }
          return true;
        }
        if (e.key === "?" || key === "/") {
          e.preventDefault();
          openShortcuts();
          return true;
        }
        if (key === "p") {
          e.preventDefault();
          exitPresenter();
          return true;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          if (annotationTool !== "none") setAnnotationTool("none");
          else togglePresenterOverview();
          return true;
        }
        if (presenterOverviewOn) return true;
        if (key === "l") {
          e.preventDefault();
          setAnnotationTool("laser");
          return true;
        }
        if (key === "c") {
          e.preventDefault();
          setAnnotationTool("circle");
          return true;
        }
        if (key === "x") {
          e.preventDefault();
          clearAnnotations(true);
          return true;
        }
        if (key === "b") {
          e.preventDefault();
          setScreenMode(screenMode === "black" ? "normal" : "black");
          return true;
        }
        if (key === "w") {
          e.preventDefault();
          setScreenMode(screenMode === "white" ? "normal" : "white");
          return true;
        }
        if (key === "f") {
          e.preventDefault();
          setScreenMode(audienceFrozen ? "normal" : "frozen");
          return true;
        }
        if (key === "a") {
          e.preventDefault();
          toggleAutoAdvance();
          return true;
        }
        if (key === "r") {
          e.preventDefault();
          toggleRehearsal();
          return true;
        }
        if (["ArrowRight", "PageDown", " ", "ArrowDown"].includes(e.key)) {
          e.preventDefault();
          stage.next();
          return true;
        }
        if (["ArrowLeft", "PageUp", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          go(idx - 1, { force: true });
          return true;
        }
        if (e.key === "Home") {
          e.preventDefault();
          go(0, { force: true });
          return true;
        }
        if (e.key === "End") {
          e.preventDefault();
          go(total - 1, { force: true });
          return true;
        }
        return false;
      }
      function initMode() {
        if (requestedMode === "audience") initAudience();
        else if (requestedMode === "preview") initPreview();
        else if (requestedMode === "presenter") enterPresenter();
      }
      setInterval(() => {
        if (mode === "presenter") {
          renderTimer();
          renderInks();
          updateAutoAdvance();
        } else if (mode === "audience") renderInks();
        if (
          mode === "presenter" &&
          audienceOpenedAt &&
          Date.now() - lastPingAt > 900
        ) {
          lastPingAt = Date.now();
          if (audienceWindow?.closed) updateSyncStatus();
          emit({ type: "ping", index: idx, seq });
          updateSyncStatus();
        }
      }, 250);
      stage.addEventListener("stepchange", () => {
        if (mode !== "presenter") return;
        postPreviewGoto(document.getElementById("ppt-current-frame"), idx);
        updateShell();
        sendGoto(true);
      });
      addEventListener("pagehide", () => {
        if (mode === "presenter") exitPresenter();
      });
      return {
        exitPresenter,
        initMode,
        onSlideChange,
        handleKey,
        slideLabel,
        enterPresenter,
        reopenAudience,
        toggleOverview: togglePresenterOverview,
        debugState: () => ({
          mode,
          idx,
          session,
          syncState: syncState(),
          timerRunning,
          rehearsalActive,
          presenterOverviewOn,
          autoEnabled,
          autoGlobalSeconds,
          autoRemainingMs,
          screenMode,
          annotationTool,
          circles: [...circles],
          audienceCircles: [...audienceCircles],
          layoutMode,
        }),
      };
    })();
    const presenter = window.__pptPresenter;
    const toolbar = stage.shadowRoot.querySelector(".overlay");
    function control(label, title, action) {
      const b = document.createElement("button");
      b.className = "btn";
      b.textContent = label;
      b.title = title;
      b.onclick = action;
      toolbar.append(b);
    }
    if (modeParam === "audience") {
      toolbar.querySelectorAll(".prev,.next,.reset").forEach((b) => b.remove());
      stage.shadowRoot
        .querySelector(".canvas")
        .addEventListener(
          "touchstart",
          (e) => e.stopImmediatePropagation(),
          true,
        );
    } else if (modeParam !== "preview") {
      control("P", "演讲者模式 (P)", () => presenter.enterPresenter());
    }
    if (modeParam !== "preview")
      control("源码", "AGPL · 源码与许可", showSource);
    stage.addEventListener("slidechange", (e) => {
      idx = e.detail.index;
      presenter.onSlideChange(idx);
    });
    addEventListener(
      "keydown",
      (e) => {
        if (document.getElementById("ppt-source-dialog")) {
          e.stopImmediatePropagation();
          return;
        }
        if (
          e.key === " " &&
          e.composedPath()[0].closest?.("button,a") &&
          !document.body.classList.contains("ppt-presenter")
        )
          return;
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.altKey ||
          e.ctrlKey ||
          e.target.closest?.("[data-interactive]")
        )
          return;
        if (e.repeat && e.key.toLowerCase() === "p") {
          e.stopImmediatePropagation();
          return;
        }
        if (presenter.handleKey(e)) e.stopImmediatePropagation();
      },
      true,
    );
    if (["preview", "audience", "presenter"].includes(modeParam))
      go(Number(new URLSearchParams(location.search).get("slide")) - 1);
    presenter.initMode();
  }
})();
