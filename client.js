window.__ModuleLoader__.load({
  id: "@local/workday-booster-dsh",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const PANEL_ID = "workday-booster";
    const APP_URL = "/workday-booster/web/index.html";
    const GAME_URL = "/workday-booster/game/game.html";
    const MAIN_WIDTH = 360;
    const MINI_WIDTH = 250;
    const EDGE_BLEED = 4;

    const css = `
      .wdb-dsh-page { position:relative; height:100%; min-height:0; box-sizing:border-box; display:flex; flex-direction:column; gap:12px; padding:16px 0 20px; overflow:hidden; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-family:inherit; }
      .wdb-dsh-head { width:100%; max-width:none; margin:0; padding:0 24px; box-sizing:border-box; display:flex; align-items:flex-start; justify-content:space-between; gap:16px; flex:none; }
      .wdb-dsh-title { display:flex; align-items:baseline; flex-wrap:wrap; gap:9px; font-size:20px; line-height:1.25; font-weight:700; }
      .wdb-dsh-ver { font-size:12px; font-weight:600; padding:2px 8px; border:1px solid var(--dsw-alias-border-l1); border-radius:999px; color:var(--dsw-alias-label-secondary); }
      .wdb-dsh-desc { margin-top:4px; font-size:13px; line-height:1.4; color:var(--dsw-alias-label-secondary); }
      .wdb-dsh-back { flex:none; cursor:pointer; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-layer-1); border:1px solid var(--dsw-alias-border-l1); border-radius:10px; padding:7px 12px; font:inherit; font-size:13px; }
      .wdb-dsh-back:hover { border-color:var(--dsw-alias-border-l2); }
      .wdb-dsh-stage { flex:1; min-height:0; position:relative; overflow:hidden; }
      .wdb-dsh-frame { position:absolute; left:0; top:0; width:min(100%, 360px); height:min(calc(100vh - 205px), 620px); min-height:480px; border-radius:20px; overflow:hidden; background:#eef3ed; border:1px solid var(--dsw-alias-border-l1); box-shadow:0 14px 38px rgba(0,0,0,.20); }
      .wdb-dsh-frame iframe { display:block; width:100%; height:100%; border:0; }
      .wdb-dsh-frame--game { left:50%; top:50%; transform:translate(-50%,-50%); width:min(100%, 1040px); height:auto; max-height:100%; min-height:0; aspect-ratio:16/9; border-radius:18px; }
      .wdb-dsh-frame--mini { width:250px; height:73px; min-height:0; border-radius:16px; box-shadow:0 10px 28px rgba(0,0,0,.24); }
      .wdb-dsh-hidden { display:none !important; }
      .wdb-dsh-grip { position:absolute; z-index:30; left:50%; top:7px; transform:translateX(-50%); border:1px solid var(--dsw-alias-border-l1); border-radius:999px; padding:2px 10px 3px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); font:inherit; font-size:11px; line-height:1.3; cursor:grab; user-select:none; touch-action:none; opacity:.92; }
      .wdb-dsh-grip:active { cursor:grabbing; }
      .wdb-dsh-float-overlay { position:absolute; inset:0; z-index:30; cursor:grab; touch-action:none; user-select:none; }
      .wdb-dsh-float-overlay:active { cursor:grabbing; }
      .wdb-dsh-toast { position:fixed; z-index:80; left:50%; top:24px; transform:translateX(-50%); max-width:min(400px,calc(100vw - 48px)); box-sizing:border-box; padding:12px 18px; border-radius:14px; background:var(--dsw-alias-bg-overlay); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); box-shadow:0 16px 50px rgba(0,0,0,.3); font-size:13px; line-height:1.45; text-align:center; }
      .wdb-dsh-toast strong { display:block; margin-bottom:3px; font-size:14px; color:var(--dsw-alias-brand-primary); }
    `;

    function PanelIcon({ size = 18, active = false }) {
      return h("svg", { width: size, height: size, viewBox: "0 0 36 36", "aria-hidden": "true", style: { display: "block", color: active ? "var(--dsw-alias-brand-primary)" : "currentColor" } },
        h("path", { d: "M21.6 2.6 8.8 20.1h7.6l-2 13.3L29.2 15.7h-7.9z", fill: "currentColor" })
      );
    }

    function Page() {
      const [view, setView] = React.useState("app");
      const [floatMode, setFloatMode] = React.useState(false);
      const [pos, setPos] = React.useState(null);
      const [toast, setToast] = React.useState(null);
      const dragRef = React.useRef(null);
      const toastTimer = React.useRef(0);
      const appFrameRef = React.useRef(null);
      const stageRef = React.useRef(null);
      function moveDrag(sx, sy) {
        const drag = dragRef.current;
        if (!drag) return;
        const dx = sx - drag.x;
        const dy = sy - drag.y;
        if (dx === 0 && dy === 0) return;
        dragRef.current = {
          ...drag, x: sx, y: sy,
          moved: drag.moved || Math.abs(sx - drag.startX) + Math.abs(sy - drag.startY) > 3,
        };
        setPos((previous) => {
          if (!previous) return previous;
          const stage = stageRef.current;
          const frameEl = appFrameRef.current?.parentElement;
          if (!stage || !frameEl) return previous;
          const maxX = Math.max(0, stage.clientWidth - frameEl.offsetWidth + EDGE_BLEED);
          const maxY = Math.max(0, stage.clientHeight - frameEl.offsetHeight);
          return {
            x: Math.min(maxX, Math.max(0, previous.x + dx)),
            y: Math.min(maxY, Math.max(0, previous.y + dy)),
          };
        });
      }
      function beginDrag(event) {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        try { event.currentTarget.setPointerCapture(event.pointerId); } catch (e) {}
        dragRef.current = {
          x: event.screenX, y: event.screenY,
          startX: event.screenX, startY: event.screenY, moved: false,
        };
      }
      function endDrag(event) {
        dragRef.current = null;
        try { event.currentTarget.releasePointerCapture(event.pointerId); } catch (e) {}
      }
      function endFloatDrag(event) {
        const moved = dragRef.current && dragRef.current.moved;
        dragRef.current = null;
        try { event.currentTarget.releasePointerCapture(event.pointerId); } catch (e) {}
        if (!moved) {
          try { appFrameRef.current?.contentDocument?.querySelector(".wdb-mini-capsule")?.click(); } catch (e) {}
        }
      }
      React.useEffect(() => {
        function onMessage(event) {
          if (event.origin !== window.location.origin) return;
          const data = event.data;
          if (!data || data.source !== "workday-booster" || typeof data.type !== "string") return;
          if (data.type === "open-game") {
            setView("game");
            setFloatMode(false);
            dragRef.current = null;
          } else if (data.type === "close-game") {
            setView("app");
          } else if (data.type === "enter-capsule") {
            const stage = stageRef.current;
            if (stage) setPos({ x: Math.max(0, stage.clientWidth - MINI_WIDTH + EDGE_BLEED), y: 0 });
            setFloatMode(true);
          } else if (data.type === "exit-capsule") {
            const oldWidth = appFrameRef.current?.parentElement?.offsetWidth || MINI_WIDTH;
            setPos((previous) => previous ? { x: Math.max(0, previous.x + oldWidth - MAIN_WIDTH), y: previous.y } : previous);
            setFloatMode(false);
            dragRef.current = null;
          } else if (data.type === "reset-window") {
            setView("app");
            setFloatMode(false);
            setPos(null);
            dragRef.current = null;
          } else if (data.type.endsWith("-drag-begin")) {
            const x = Number(data.screenX) || 0;
            const y = Number(data.screenY) || 0;
            dragRef.current = { x, y, startX: x, startY: y, moved: false };
          } else if (data.type.endsWith("-drag-move") && dragRef.current) {
            const nx = Number(data.screenX) || 0;
            const ny = Number(data.screenY) || 0;
            moveDrag(nx, ny);
          } else if (data.type.endsWith("-drag-end")) {
            dragRef.current = null;
          } else if (data.type === "show-reminder") {
            setToast({ title: String(data.title || "上班打气器"), text: String(data.text || "") });
            window.clearTimeout(toastTimer.current);
            toastTimer.current = window.setTimeout(() => setToast(null), 8000);
          }
        }
        window.addEventListener("message", onMessage);
        return () => {
          window.removeEventListener("message", onMessage);
          window.clearTimeout(toastTimer.current);
        };
      }, []);
      React.useEffect(() => {
        if (view !== "app" || pos !== null) return;
        const stage = stageRef.current;
        const frameEl = appFrameRef.current?.parentElement;
        if (!stage || !frameEl) return;
        setPos({ x: Math.max(0, stage.clientWidth - frameEl.offsetWidth + EDGE_BLEED), y: 0 });
      }, [view, pos]);
      React.useEffect(() => {
        if (view !== "app" || pos === null) return;
        const stage = stageRef.current;
        const frameEl = appFrameRef.current?.parentElement;
        if (!stage || !frameEl) return;
        const maxX = Math.max(0, stage.clientWidth - frameEl.offsetWidth + EDGE_BLEED);
        const maxY = Math.max(0, stage.clientHeight - frameEl.offsetHeight);
        if (pos.x > maxX || pos.y > maxY) setPos({ x: Math.min(pos.x, maxX), y: Math.min(pos.y, maxY) });
      }, [floatMode, view, pos]);
      React.useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;
        const measure = () => {
          const frameEl = appFrameRef.current?.parentElement;
          if (!frameEl) return;
          setPos((previous) => {
            if (!previous) return previous;
            const maxX = Math.max(0, stage.clientWidth - frameEl.offsetWidth + EDGE_BLEED);
            const maxY = Math.max(0, stage.clientHeight - frameEl.offsetHeight);
            const x = Math.min(maxX, Math.max(0, previous.x));
            const y = Math.min(maxY, Math.max(0, previous.y));
            return (x === previous.x && y === previous.y) ? previous : { x, y };
          });
        };
        const observer = new ResizeObserver(measure);
        observer.observe(stage);
        window.addEventListener("resize", measure);
        return () => {
          observer.disconnect();
          window.removeEventListener("resize", measure);
        };
      }, []);
      React.useEffect(() => {
        if (view !== "app") return undefined;
        const timer = window.setTimeout(() => {
          try {
            appFrameRef.current?.contentWindow?.postMessage(
              { source: "workday-booster-parent", type: "refresh-game-stats" },
              window.location.origin
            );
          } catch (e) {}
        }, 180);
        return () => window.clearTimeout(timer);
      }, [view]);
      const game = view === "game";
      const description = game
        ? "正在《暴打老板》小游戏 · 关闭后回到打气器"
        : floatMode
          ? "浮窗预览 · 在面板内拖动，点击浮窗回到主界面"
          : "实时工资、倒计时、面板内浮窗与 Boss 对打 · 按住「⠿ 拖动」可移动，点 ↻ 复位到右上角。";
      return h("div", { className: "wdb-dsh-page", "data-workday-booster": "true" },
        h("style", null, css),
        h("div", { className: "wdb-dsh-head" },
          h("div", null,
            h("div", { className: "wdb-dsh-title" }, "上班打气器", h("span", { className: "wdb-dsh-ver" }, "2.2.2 · DSH 插件")),
            h("div", { className: "wdb-dsh-desc" }, description)
          ),
          game ? h("button", { type: "button", className: "wdb-dsh-back", onClick: () => setView("app") }, "返回打气器") : null
        ),
        h("div", { className: "wdb-dsh-stage", ref: stageRef },
          h("div", {
            className: "wdb-dsh-frame" + (game ? " wdb-dsh-hidden" : "") + (floatMode ? " wdb-dsh-frame--mini" : ""),
            style: pos ? { left: `${pos.x}px`, top: `${pos.y}px` } : { visibility: "hidden" },
          },
            h("iframe", { ref: appFrameRef, src: APP_URL, title: "上班打气器 2.2.2", allow: "autoplay" }),
            !game && !floatMode ? h("button", {
              type: "button", className: "wdb-dsh-grip", title: "按住拖动主界面；窗口不会移出面板",
              onPointerDown: beginDrag, onPointerMove: (event) => moveDrag(event.screenX, event.screenY),
              onPointerUp: endDrag, onPointerCancel: endDrag,
            }, "⠿ 拖动") : null,
            floatMode ? h("div", {
              className: "wdb-dsh-float-overlay", title: "按住拖动浮窗，点击回主界面",
              onPointerDown: beginDrag, onPointerMove: (event) => moveDrag(event.screenX, event.screenY),
              onPointerUp: endFloatDrag, onPointerCancel: endDrag,
            }) : null
          ),
          game ? h("div", { className: "wdb-dsh-frame wdb-dsh-frame--game" },
            h("iframe", { src: GAME_URL, title: "上班打气器 · 暴打老板", allow: "autoplay" })
          ) : null
        ),
        toast ? h("div", { className: "wdb-dsh-toast", role: "status" },
          h("strong", null, toast.title),
          h("span", null, toast.text)
        ) : null
      );
    }

    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
          name: "sidebar.panellist", id: PANEL_ID, order: 45, label: "上班打气器",
        }, PanelIcon));
        ctx.slots.inject("main", () => ctx.slots.register({
          name: "main", key: PANEL_ID,
        }, Page));
      },
    };
  },
});
