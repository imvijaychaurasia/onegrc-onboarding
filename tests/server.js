/* Serves this folder on this machine alone, for the tests. */
const http = require("http"), fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const T = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png", woff2: "font/woff2" };
http.createServer((q, r) => {
  const f = path.normalize(path.join(root, decodeURIComponent(q.url.split("?")[0])));
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": T[f.split(".").pop()] || "text/plain" }); fs.createReadStream(f).pipe(r);
}).listen(8123, "127.0.0.1");
