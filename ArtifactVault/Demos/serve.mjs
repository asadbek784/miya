// serve.mjs — ArtifactVault Demos papkasini lokal HTTP serverda ochish (video uchun)
// Ishlatish: node serve.mjs  →  http://127.0.0.1:8931/gallery.html
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = normalize('D:/TEYNEX/MotionStudio/ArtifactVault/Demos');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.json': 'application/json',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.log': 'text/plain; charset=utf-8',
};

http
  .createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p === '/') p = '/gallery.html';
      const file = normalize(join(root, p));
      if (!file.startsWith(root)) {
        res.writeHead(403);
        res.end();
        return;
      }
      const data = await readFile(file);
      const type = types[extname(file)] || 'application/octet-stream';
      const range = req.headers.range;
      if (range) {
        const m = /bytes=(\d+)-(\d*)/.exec(range);
        const start = m ? parseInt(m[1], 10) : 0;
        const end = m && m[2] ? parseInt(m[2], 10) : data.length - 1;
        res.writeHead(206, {
          'Content-Type': type,
          'Content-Range': `bytes ${start}-${end}/${data.length}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
        });
        res.end(data.subarray(start, end + 1));
      } else {
        res.writeHead(200, {
          'Content-Type': type,
          'Content-Length': data.length,
          'Accept-Ranges': 'bytes',
        });
        res.end(data);
      }
    } catch {
      res.writeHead(404);
      res.end('not found');
    }
  })
  .listen(8931, '127.0.0.1', () => {
    console.log('Serving D:/TEYNEX/MotionStudio/ArtifactVault/Demos on http://127.0.0.1:8931/');
  });
