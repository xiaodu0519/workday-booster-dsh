/* DSH browser bridge for the original Workday Booster 2.2.2 web kernel. */
(function () {
  "use strict";
  const isGame = location.pathname.indexOf("/game/") !== -1;
  const PREFS_KEY = "workday-booster.preferences.v1";
  const GAME_KEY = "wdb.dsh.game-today.v1";
  const listeners = new Set();
  let reminderItems = [];
  let reminderTimer = 0;
  let fired = new Set();
  let gameStart = 0;
  let gameBase = 0;
  let gameTicker = 0;
  let lastGameSave = 0;
  let noticeTimer = 0;
  if (!isGame) {
    const style = document.createElement("style");
    style.id = "wdb-dsh-hide-desktop-settings";
    style.textContent = ".wdb-form-block.wdb-window-behavior{display:none !important}";
    document.head.appendChild(style);
    const noticeStyle = document.createElement("style");
    noticeStyle.id = "wdb-dsh-notice-style";
    noticeStyle.textContent = [
      ".wdb-dsh-main-notice{position:fixed;z-index:2147483000;left:8px;right:8px;top:8px;pointer-events:none;font-family:'Microsoft YaHei UI','Microsoft YaHei',sans-serif;}",
      ".wdb-dsh-main-notice-card{position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;padding:13px 16px 14px;border-radius:20px;border:1px solid rgba(255,255,255,.55);box-shadow:0 16px 38px rgba(0,0,0,.3);animation:wdbDshNoticeIn .56s cubic-bezier(.18,.89,.32,1.2) both;}",
      ".wdb-dsh-main-notice.is-lunch .wdb-dsh-main-notice-card{background:linear-gradient(135deg,#fffaf0,#ffe3a1 58%,#f5bc63);color:#2f2512;}",
      ".wdb-dsh-main-notice.is-off .wdb-dsh-main-notice-card{background:radial-gradient(170px 90px at 82% 0%,rgba(255,210,100,.45),transparent 70%),linear-gradient(135deg,#192913,#493713 58%,#94691f);color:#fff7df;border-color:rgba(255,222,140,.62);}",
      ".wdb-dsh-main-notice .notice-kicker{font-size:11px;font-weight:800;letter-spacing:1.4px;opacity:.72;}",
      ".wdb-dsh-main-notice .notice-title{font-size:26px;font-weight:900;line-height:1.25;margin-top:3px;letter-spacing:-.4px;}",
      ".wdb-dsh-main-notice .notice-sub{font-size:15px;font-weight:800;margin-top:2px;}",
      ".wdb-dsh-main-notice .notice-note{font-size:12px;opacity:.8;margin-top:4px;}",
      ".wdb-dsh-main-notice .notice-preview{position:absolute;right:14px;top:12px;z-index:2;padding:2px 8px;border-radius:999px;background:rgba(0,0,0,.17);font-size:11px;font-weight:800;}",
      ".wdb-dsh-main-notice .notice-coins{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;}",
      ".wdb-dsh-main-notice .notice-coins span{position:absolute;top:-24px;color:rgba(255,225,143,.88);font-family:Georgia,serif;font-weight:900;text-shadow:0 0 10px rgba(255,206,96,.55);animation:wdbDshCoin 2.9s linear infinite;}",
      ".wdb-dsh-main-notice .notice-shine{position:absolute;inset:0;z-index:-1;overflow:hidden;}",
      ".wdb-dsh-main-notice .notice-shine:after{content:'';position:absolute;top:0;bottom:0;left:0;width:38%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);animation:wdbDshShine 2.6s ease-in-out .45s infinite;transform:skewX(-20deg);}",
      ".wdb-dsh-main-notice.is-leaving .wdb-dsh-main-notice-card{animation:wdbDshNoticeOut .32s ease both;}",
      "@keyframes wdbDshNoticeIn{0%{opacity:0;transform:translateY(-22px) scale(.94);}60%{opacity:1;transform:translateY(2px) scale(1.012);}100%{opacity:1;transform:none;}}",
      "@keyframes wdbDshNoticeOut{to{opacity:0;transform:translateY(-12px) scale(.97);}}",
      "@keyframes wdbDshCoin{0%{transform:translate3d(0,-28px,0) rotate(0);opacity:0;}12%{opacity:1;}100%{transform:translate3d(var(--dx,20px),205px,0) rotate(300deg);opacity:0;}}",
      "@keyframes wdbDshShine{0%{transform:translateX(-150%) skewX(-20deg);}100%{transform:translateX(400%) skewX(-20deg);}}",
    ].join("");
    document.head.appendChild(noticeStyle);
    const floatStyle = document.createElement("style");
    floatStyle.id = "wdb-dsh-float-style";
    floatStyle.textContent = [
      ".wdb-mini-app{background:radial-gradient(260px 170px at 92% -30%,rgba(255,210,109,.38),transparent 66%),linear-gradient(135deg,#071b15,#0e382b 60%,#283d23)!important;}",
      ".wdb-mini-capsule--privacy{position:relative!important;background:linear-gradient(128deg,rgba(255,255,255,.14),rgba(255,255,255,.04))!important;border-color:rgba(255,219,132,.56)!important;box-shadow:inset 0 1px rgba(255,255,255,.3),0 14px 30px -12px rgba(0,0,0,.55)!important;color:#fff7e0!important;padding:6px 9px 6px 12px!important;}",
      ".wdb-mini-capsule--privacy:before{content:'';position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(115deg,transparent 0 20px,rgba(255,255,255,.035) 20px 22px);pointer-events:none;}",
      ".wdb-mini-capsule--privacy:after{content:'✦';position:absolute;right:36px;top:5px;color:rgba(255,225,150,.6);font-size:11px;pointer-events:none;}",
      ".wdb-mini-capsule--privacy .wdb-mini-list{position:relative;z-index:1;}",
      ".wdb-mini-capsule--privacy .wdb-mini-label{color:#c7e3d2!important;}",
      ".wdb-mini-capsule--privacy .wdb-mini-value{color:#ffe08b!important;text-shadow:0 1px 0 rgba(0,0,0,.35);}",
      ".wdb-mini-capsule--privacy .wdb-mini-line--offwork .wdb-mini-value{color:#b6f0db!important;}",
      ".wdb-mini-capsule--privacy .wdb-mini-line--holiday .wdb-mini-value{color:#ffd28d!important;}",
      ".wdb-mini-capsule--privacy .wdb-mini-chevron{color:#ffe3a3!important;position:relative;z-index:1;}",
    ].join("");
    document.head.appendChild(floatStyle);
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function localDateKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  function todaysGameMs() {
    const today = localDateKey();
    const saved = readJSON(GAME_KEY, null);
    return saved && saved.date === today && Number.isFinite(Number(saved.ms)) ? Math.max(0, Number(saved.ms)) : 0;
  }
  function saveGameMs(ms) {
    writeJSON(GAME_KEY, { date: localDateKey(), ms: Math.max(0, Math.round(ms)) });
  }
  function prefs() {
    const saved = readJSON(PREFS_KEY, {});
    return {
      closeToTray: true,
      disableRemindersWhenHidden: false,
      floatItems: ["salary", "offwork", "holiday"],
      gameVolume: 65,
      gameMuted: false,
      ...(saved && typeof saved === "object" ? saved : {}),
    };
  }
  function send(message) {
    const event = { data: JSON.stringify(message) };
    for (const fn of Array.from(listeners)) {
      try { fn(event); } catch (e) {}
    }
  }
  function postParent(message) {
    try { window.parent.postMessage({ source: "workday-booster", ...message }, window.location.origin); } catch (e) {}
  }
  function showReminder(msg) {
    const isOff = msg.kind === "off";
    const p = msg.payload || msg;
    const minutes = Math.max(1, Number(p.remainingMinutes) || 1);
    const old = document.getElementById("wdb-dsh-main-notice");
    if (old) old.remove();
    window.clearTimeout(noticeTimer);
    const view = document.createElement("div");
    view.id = "wdb-dsh-main-notice";
    view.className = "wdb-dsh-main-notice " + (isOff ? "is-off" : "is-lunch");
    view.setAttribute("role", "status");
    const card = document.createElement("div");
    card.className = "wdb-dsh-main-notice-card";
    const shine = document.createElement("div");
    shine.className = "notice-shine";
    card.appendChild(shine);
    if (isOff) {
      const coins = document.createElement("div");
      coins.className = "notice-coins";
      for (let i = 0; i < 9; i += 1) {
        const coin = document.createElement("span");
        coin.textContent = "$";
        coin.style.left = (4 + i * 11) + "%";
        coin.style.fontSize = (16 + (i % 4) * 5) + "px";
        coin.style.animationDelay = (-i * 0.41) + "s";
        coin.style.animationDuration = (2.5 + (i % 3) * 0.35) + "s";
        coin.style.setProperty("--dx", ((i % 3) - 1) * 22 + "px");
        coins.appendChild(coin);
      }
      card.appendChild(coins);
    }
    const kicker = document.createElement("div");
    kicker.className = "notice-kicker";
    kicker.textContent = (isOff ? "下班提醒" : "午休提醒") + " · 主界面通知";
    const title = document.createElement("div");
    title.className = "notice-title";
    title.textContent = isOff ? "准备收尾，准时下班" : (p.lunchText || "别耽误吃饭");
    const sub = document.createElement("div");
    sub.className = "notice-sub";
    sub.textContent = isOff ? `还有 ${minutes} 分钟下班` : `还有 ${minutes} 分钟午休`;
    const note = document.createElement("div");
    note.className = "notice-note";
    note.textContent = isOff ? "记得先保存工作，再关闭电脑。" : "别让饭点输给忙，先放下手里的活。";
    card.append(kicker, title, sub, note);
    if (msg.preview) {
      const preview = document.createElement("span");
      preview.className = "notice-preview";
      preview.textContent = "预览";
      card.appendChild(preview);
    }
    view.appendChild(card);
    document.body.appendChild(view);
    noticeTimer = window.setTimeout(() => {
      view.classList.add("is-leaving");
      window.setTimeout(() => view.remove(), 360);
    }, 6500);
  }
  function armReminder() {
    window.clearTimeout(reminderTimer);
    const now = Date.now();
    const next = reminderItems
      .filter((item) => item && item.startMs > now && item.endMs > now && !fired.has(item.key))
      .sort((a, b) => a.startMs - b.startMs)[0];
    if (!next) return;
    reminderTimer = window.setTimeout(() => {
      fired.add(next.key);
      send({
        type: "reminderDue",
        kind: next.kind === "off" ? "off" : "lunch",
        remainingMinutes: Math.max(1, Math.round((next.endMs - Date.now()) / 60000)),
      });
      armReminder();
    }, Math.min(Math.max(0, next.startMs - now), 2147480000));
  }
  function handle(msg) {
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "getHostPreferences") {
      send({ type: "hostPreferences", ...prefs() });
    } else if (msg.type === "getGameStats") {
      send({ type: "gameStats", todayMs: isGame ? gameBase + (gameStart ? Date.now() - gameStart : 0) : todaysGameMs(), running: false });
    } else if (msg.type === "applyPreferences") {
      writeJSON(PREFS_KEY, msg);
    } else if (msg.type === "openGame") {
      if (!isGame) postParent({ type: "open-game" });
    } else if (msg.type === "resetWindow") {
      postParent({ type: "reset-window" });
    } else if (msg.type === "scheduleReminders") {
      reminderItems = Array.isArray(msg.items) ? msg.items : [];
      armReminder();
    } else if (msg.type === "showReminder") {
      showReminder(msg);
    } else if (msg.type === "enterCapsule") {
      postParent({ type: "enter-capsule" });
    } else if (msg.type === "exitCapsule") {
      postParent({ type: "exit-capsule" });
    } else if (msg.type === "floatDragBegin" || msg.type === "floatDragMove" || msg.type === "floatDragEnd") {
      postParent({
        type: msg.type === "floatDragBegin" ? "float-drag-begin" : msg.type === "floatDragMove" ? "float-drag-move" : "float-drag-end",
        screenX: Number(msg.screenX) || 0,
        screenY: Number(msg.screenY) || 0,
      });
    } else if (msg.type === "gameReady" && isGame) {
      gameBase = todaysGameMs();
      gameStart = Date.now();
      lastGameSave = 0;
      send({ type: "gameState", todayMs: gameBase, running: true });
      const p = prefs();
      send({ type: "gameAudio", volume: Number(p.gameVolume) || 65, muted: p.gameMuted === true });
      window.clearInterval(gameTicker);
      gameTicker = window.setInterval(() => {
        const now = Date.now();
        send({ type: "gameState", todayMs: gameBase + now - gameStart, running: true });
        if (now - lastGameSave > 1000) {
          saveGameMs(gameBase + now - gameStart);
          lastGameSave = now;
        }
      }, 250);
    } else if (msg.type === "closeGame" && isGame) {
      if (gameStart) saveGameMs(gameBase + Date.now() - gameStart);
      window.clearInterval(gameTicker);
      gameStart = 0;
      postParent({ type: "close-game" });
    }
  }

  try {
    window.chrome = window.chrome || {};
    if (!window.chrome.webview || typeof window.chrome.webview.addEventListener !== "function") {
      window.chrome.webview = {
        postMessage(raw) {
          let msg = raw;
          if (typeof raw === "string") {
            try { msg = JSON.parse(raw); } catch (e) { return; }
          }
          handle(msg);
        },
        addEventListener(type, fn) { if (type === "message" && typeof fn === "function") listeners.add(fn); },
        removeEventListener(type, fn) { if (type === "message") listeners.delete(fn); },
      };
    }
  } catch (e) {}

  window.addEventListener("beforeunload", () => {
    if (isGame && gameStart) saveGameMs(gameBase + Date.now() - gameStart);
  });
  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin) return;
    const message = event.data;
    if (message && message.source === "workday-booster-parent" && message.type === "refresh-game-stats") {
      send({ type: "gameStats", todayMs: todaysGameMs(), running: false });
    }
  });
})();
