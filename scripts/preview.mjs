import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const base = "/portfolio-leonardo-martins";
const port = Number(process.env.PORT ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".webp": "image/webp", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf" };
const safeFile = path => {
  const absolute = resolve(root, "." + path);
  return absolute.startsWith(root + sep) ? absolute : null;
};
function send(res, status, type, message) { res.writeHead(status, { "content-type": type, "x-content-type-options": "nosniff" }); res.end(message); }

createServer(async (req,res) => {
  if (req.method !== "GET" && req.method !== "HEAD") { send(res,405,"text/plain","Method not allowed"); return; }
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (url.pathname === "/" || url.pathname === base) {
      res.writeHead(308, { location: base + "/" }); res.end(); return;
    }
    const pathname = decodeURIComponent(url.pathname);
    if (!pathname.startsWith(base + "/") || pathname.includes("\\") || pathname.includes("\0")) { send(res,404,"text/plain","Not found"); return; }
    const relative = pathname.slice(base.length);
    let path = safeFile(relative.endsWith("/") ? relative + "index.html" : relative);
    if (!path) { send(res,404,"text/plain","Not found"); return; }
    const info = await stat(path);
    if (info.isDirectory()) { res.writeHead(308,{ location:url.pathname + "/" + url.search }); res.end(); return; }
    if (!info.isFile()) { send(res,404,"text/plain","Not found"); return; }
    res.writeHead(200,{ "content-type": types[extname(path)] ?? "application/octet-stream", "content-length": info.size, "x-content-type-options": "nosniff" });
    if (req.method === "HEAD") { res.end(); return; }
    const stream = createReadStream(path);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  } catch { send(res,404,"text/plain","Not found"); }
}).listen(port,"127.0.0.1",() => console.log(`Pré-visualização local: http://127.0.0.1:${port}${base}/`));
