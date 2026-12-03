// Tiny dependency-free static server to test the build the way GitHub Pages will serve it.
//   npm run preview                 -> http://localhost:8080/deepcraft-ai-hub/   (project-page URL)
//   node scripts/preview.mjs --base / --port 8081 --dir <folder>               (custom domain / other folder)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const root = path.resolve(opt('dir', path.resolve(here, '..', '..', 'docs')));
let base = opt('base', '/deepcraft-ai-hub/');
if (!base.startsWith('/')) base = '/' + base;
if (!base.endsWith('/')) base += '/';
const port = Number(opt('port', '8080'));

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

http
  .createServer((req, res) => {
    let url;
    try {
      url = decodeURIComponent((req.url || '/').split('?')[0]);
    } catch {
      res.writeHead(400);
      return res.end('400 (malformed URL)');
    }
    if (url === '/' && base !== '/') {
      res.writeHead(302, { Location: base });
      return res.end();
    }
    if (!url.startsWith(base)) {
      res.writeHead(404);
      return res.end('404 (outside base path ' + base + ')');
    }
    let file = path.join(root, url.slice(base.length));
    // Refuse anything that resolves outside the served folder (e.g. "..\" tricks).
    const rel = path.relative(root, file);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      res.writeHead(403);
      return res.end();
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      return res.end('404');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  // Bind to this computer only, so the preview is not reachable from other machines on the network.
  .listen(port, '127.0.0.1', () => console.log(`Serving ${root}\n  http://localhost:${port}${base}`));
