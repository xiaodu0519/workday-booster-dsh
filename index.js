import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.join(ROOT, "assets");
const PREFIX = "/workday-booster";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml; charset=utf-8",
  ".ico": "image/x-icon",
};

export const inject = ["webServer"];

function injectBridge(html) {
  const bridge = '<script src="/workday-booster/bridge.js"></script>';
  if (html.includes('<script src="./engine.js"></script>')) {
    return html.replace('<script src="./engine.js"></script>', `${bridge}<script src="./engine.js"></script>`);
  }
  if (html.includes('<script src="./game.js"></script>')) {
    return html.replace('<script src="./game.js"></script>', `${bridge}<script src="./game.js"></script>`);
  }
  return html;
}

async function sendFile(res, file, injected = false) {
  try {
    let body = await readFile(file);
    if (injected) body = injectBridge(body.toString("utf8"));
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(body);
  } catch (error) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("Not found");
  }
}

async function handle(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method not allowed");
    return;
  }
  const url = new URL(req.url || "/", "http://localhost");
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad path");
    return;
  }
  if (pathname === PREFIX || pathname === `${PREFIX}/`) {
    res.writeHead(302, { Location: `${PREFIX}/web/index.html` });
    res.end();
    return;
  }
  if (pathname === `${PREFIX}/bridge.js`) {
    await sendFile(res, path.join(ROOT, "bridge.js"));
    return;
  }
  const rel = pathname.startsWith(`${PREFIX}/`) ? pathname.slice(PREFIX.length + 1) : "";
  if (rel === "web/index.html" || rel === "game/game.html") {
    await sendFile(res, path.join(ASSETS, rel), true);
    return;
  }
  if (rel.startsWith("web/") || rel.startsWith("game/")) {
    const file = path.resolve(ASSETS, rel);
    if (!file.startsWith(ASSETS + path.sep)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }
    await sendFile(res, file);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
  res.end("Not found");
}

export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: "prefix",
    path: PREFIX,
    auth: "required",
    handler: (req, res) => {
      handle(req, res).catch((error) => {
        if (!res.headersSent) res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        if (!res.writableEnded) res.end("Workday Booster route error");
      });
    },
  }), "workday-booster: http route");
}
