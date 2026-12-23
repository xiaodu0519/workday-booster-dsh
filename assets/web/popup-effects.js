(function () {
  "use strict";

  var params = new URLSearchParams(location.search);
  if (params.get("kind") !== "off") return;
  var isPreview = params.get("preview") === "1";
  var root = document.getElementById("popup-root");
  if (!root) return;

  function create(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // Each bill has a negative delay, so the first frame already shows a full
  // column of falling money; every animation loops seamlessly from top to bottom.
  var bills = [
    [3, -1.2, 9.6, 0.88, -16, 30, 3.0],
    [10, -6.4, 11.8, 0.62, 21, 22, 2.1],
    [17, -3.8, 8.6, 1.04, -25, 36, 3.8],
    [24, -8.9, 12.6, 0.72, 12, 24, 1.8],
    [31, -0.4, 10.2, 0.94, -8, 28, 3.3],
    [37, -5.2, 13.2, 0.56, 32, 22, 2.0],
    [44, -2.7, 9.1, 1.08, -20, 34, 3.5],
    [51, -7.5, 11.4, 0.79, 17, 26, 2.4],
    [58, -4.4, 8.8, 0.97, -12, 30, 3.6],
    [64, -9.8, 13.0, 0.6, 26, 24, 1.7],
    [70, -2.0, 10.6, 0.86, -23, 32, 3.2],
    [77, -6.8, 12.2, 0.68, 15, 24, 2.5],
    [83, -0.8, 9.9, 1.0, -10, 28, 3.1],
    [90, -5.7, 11.1, 0.74, 23, 26, 2.3],
    [96, -3.2, 8.9, 0.9, -18, 30, 3.4],
    [7, -10.1, 12.5, 0.58, 14, 24, 2.7],
    [21, -4.9, 10.9, 0.92, -28, 32, 3.0],
    [34, -1.8, 11.6, 0.65, 20, 22, 2.1],
    [48, -8.1, 9.5, 1.02, -15, 34, 3.7],
    [61, -3.5, 12.8, 0.57, 29, 22, 1.9],
    [74, -0.2, 10.1, 0.84, -21, 30, 3.2],
    [87, -7.9, 11.9, 0.7, 13, 24, 2.4],
    [93, -4.6, 8.7, 0.8, -9, 28, 3.1],
    [54, -9.4, 13.4, 0.54, 19, 24, 2.2],
  ];
  var glints = [
    [7, 12, 1.08, -0.3, 2.4],
    [15, 37, 0.62, -1.4, 3.0],
    [27, 71, 0.9, -2.2, 2.7],
    [35, 17, 0.55, -0.9, 2.0],
    [46, 49, 1.2, -1.8, 3.2],
    [55, 82, 0.62, -0.4, 2.5],
    [65, 26, 0.8, -2.5, 2.8],
    [73, 62, 1.06, -1.1, 2.3],
    [82, 9, 0.68, -0.7, 3.0],
    [88, 44, 0.96, -2.0, 2.6],
    [94, 76, 0.6, -1.3, 2.1],
    [41, 91, 0.52, -0.2, 2.9],
    [61, 6, 0.74, -1.6, 2.4],
    [25, 48, 0.45, -2.3, 3.1],
    [79, 29, 0.52, -0.6, 2.2],
    [4, 63, 0.55, -1.9, 2.6],
  ];

  function addEffects(popup) {
    var fx = create("div", "off-fx");
    fx.setAttribute("aria-hidden", "true");
    var sweep = create("div", "off-fx-sweep");
    fx.appendChild(sweep);

    bills.forEach(function (b, index) {
      var bill = create("span", "fx-bill" + (index % 4 === 0 ? " fx-bill--gold" : ""));
      bill.style.setProperty("--x", b[0] + "%");
      bill.style.setProperty("--d", b[1] + "s");
      bill.style.setProperty("--dur", b[2] + "s");
      bill.style.setProperty("--scale", String(b[3]));
      bill.style.setProperty("--rot", b[4] + "deg");
      bill.style.setProperty("--sway", b[5] + "px");
      bill.style.setProperty("--drift", b[6] + "vw");
      bill.appendChild(create("i", "fx-bill-border"));
      bill.appendChild(create("b", "fx-bill-mark", "$"));
      bill.appendChild(create("em", "fx-bill-num", index % 3 === 0 ? "100" : index % 3 === 1 ? "50" : "20"));
      fx.appendChild(bill);
    });

    glints.forEach(function (g) {
      var glint = create("span", "fx-glint", "✦");
      glint.style.left = g[0] + "%";
      glint.style.top = g[1] + "%";
      glint.style.setProperty("--gs", String(g[2]));
      glint.style.setProperty("--gd", g[3] + "s");
      glint.style.setProperty("--gt", g[4] + "s");
      fx.appendChild(glint);
    });
    popup.appendChild(fx);
  }

  function addShutdown(popup) {
    var actions = popup.querySelector(".off-actions");
    if (!actions) return;
    var trigger = create("button", "off-btn off-btn--power");
    trigger.type = "button";
    trigger.setAttribute("data-wdb-shutdown", "");
    trigger.setAttribute("aria-label", isPreview ? "关机按钮（预览不可用）" : "关机");
    trigger.title = isPreview ? "预览界面不会执行关机" : "关闭电脑";
    var icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("width", "1.05em");
    icon.setAttribute("height", "1.05em");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "2");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("aria-hidden", "true");
    var arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arc.setAttribute("d", "M12 2v10M6.2 5.6a8 8 0 1 0 11.6 0");
    icon.appendChild(arc);
    trigger.appendChild(icon);
    trigger.appendChild(create("span", null, "关机"));
    if (isPreview) {
      trigger.disabled = true;
      trigger.classList.add("is-disabled");
    }
    actions.appendChild(trigger);

    if (isPreview) return;

    var state = "idle";
    var deadline = 0;
    var timer = 0;
    var sent = false;
    var previousFocus = null;
    var overlay = null;

    function clearClock() {
      if (timer) {
        clearInterval(timer);
        timer = 0;
      }
    }

    function stopEvent(event) {
      event.stopPropagation();
    }

    function closeDialog(restoreFocus) {
      clearClock();
      if (overlay) {
        overlay.remove();
        overlay = null;
      }
      state = "idle";
      deadline = 0;
      sent = false;
      if (restoreFocus && previousFocus && document.contains(previousFocus)) {
        try {
          previousFocus.focus();
        } catch (e) {}
      }
      previousFocus = null;
    }

    function cancelPending(event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      }
      closeDialog(true);
    }

    function openOverlay(kind) {
      if (overlay) overlay.remove();
      overlay = create("div", "wdb-shutdown-overlay");
      overlay.addEventListener("pointerdown", stopEvent);
      overlay.addEventListener("click", stopEvent);
      var card = create("section", "wdb-shutdown-card wdb-shutdown-card--" + kind);
      card.setAttribute("role", "dialog");
      card.setAttribute("aria-modal", "true");
      card.setAttribute("aria-labelledby", "wdb-shutdown-title");
      card.addEventListener("pointerdown", stopEvent);
      overlay.appendChild(card);
      popup.appendChild(overlay);
      return card;
    }

    function startCountdown() {
      state = "countdown";
      previousFocus = trigger;
      var card = openOverlay("countdown");
      var badge = create("span", "wdb-shutdown-badge", "⚠ 强制关机提醒");
      var title = create("h2", "wdb-shutdown-title", "即将强制关机");
      title.id = "wdb-shutdown-title";
      var clock = create("div", "wdb-shutdown-clock");
      clock.setAttribute("role", "timer");
      clock.setAttribute("aria-live", "assertive");
      var num = create("b", "wdb-shutdown-num", "30");
      var unit = create("span", null, "秒");
      clock.appendChild(num);
      clock.appendChild(unit);
      var warning = create("p", "wdb-shutdown-warning", "倒计时结束后会强制关闭其他程序并关机，未保存的工作可能丢失。请立即保存。");
      var cancel = create("button", "off-btn off-btn--glass wdb-shutdown-cancel", "取消关机");
      cancel.type = "button";
      cancel.addEventListener("click", function (event) {
        cancelPending(event);
      });
      card.appendChild(badge);
      card.appendChild(title);
      card.appendChild(clock);
      card.appendChild(warning);
      card.appendChild(cancel);
      deadline = Date.now() + 30000;
      sent = false;
      num.textContent = "30";
      clearClock();
      timer = window.setInterval(function () {
        var left = Math.max(0, deadline - Date.now());
        var seconds = Math.ceil(left / 1000);
        num.textContent = String(seconds);
        clock.setAttribute("aria-label", "距离关机还有 " + seconds + " 秒");
        if (left <= 0 && !sent) {
          sent = true;
          clearClock();
          cancel.disabled = true;
          cancel.textContent = "正在执行关机…";
          warning.textContent = "正在调用 Windows 强制关机…";
          try {
            if (window.chrome && window.chrome.webview) {
              window.chrome.webview.postMessage(JSON.stringify({ type: "shutdownComputer" }));
            }
          } catch (e) {}
        }
      }, 200);
      try {
        cancel.focus();
      } catch (e) {}
    }

    function openConfirm() {
      state = "confirm";
      previousFocus = trigger;
      var card = openOverlay("confirm");
      var badge = create("span", "wdb-shutdown-badge", "下班提醒 · 关机");
      var title = create("h2", "wdb-shutdown-title", "确认要关机吗？");
      title.id = "wdb-shutdown-title";
      var warning = create("p", "wdb-shutdown-warning", "确认后会倒计时 30 秒并强制关闭电脑，其他程序不会询问保存；未保存的工作可能丢失。");
      var hint = create("p", "wdb-shutdown-hint", "请先保存正在处理的工作。倒计时期间可以点“取消关机”撤销。");
      var row = create("div", "wdb-shutdown-actions");
      var back = create("button", "off-btn off-btn--glass", "取消");
      back.type = "button";
      back.addEventListener("click", function (event) {
        cancelPending(event);
      });
      var confirm = create("button", "off-btn wdb-shutdown-confirm", "确认关机");
      confirm.type = "button";
      confirm.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        startCountdown();
      });
      row.appendChild(back);
      row.appendChild(confirm);
      card.appendChild(badge);
      card.appendChild(title);
      card.appendChild(warning);
      card.appendChild(hint);
      card.appendChild(row);
      try {
        back.focus();
      } catch (e) {}
    }

    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (state === "idle") openConfirm();
    });

    // Capture on window so Esc cancels the dialog/countdown before the page's
    // existing Esc handler can close the whole popup.
    window.addEventListener(
      "keydown",
      function (event) {
        if (event.key === "Escape" && state !== "idle") {
          cancelPending(event);
        }
      },
      true,
    );
  }

  var finished = false;
  function attach() {
    if (finished) return;
    var popup = root.querySelector(".popup--off");
    if (!popup) return;
    finished = true;
    addEffects(popup);
    addShutdown(popup);
  }

  if (typeof MutationObserver === "function") {
    new MutationObserver(attach).observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else {
    attach();
  }
  window.setTimeout(attach, 0);
  window.setTimeout(attach, 120);
})();
