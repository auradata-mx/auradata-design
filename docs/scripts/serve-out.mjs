// Serves docs/out on a free local port with the same answers as nginx: the file, its folder's index, or 404.html.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const out = fileURLToPath(new URL('../out', import.meta.url));

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'text/xml',
  '.md': 'text/markdown', '.mp4': 'video/mp4', '.vtt': 'text/vtt',
};
const isFile = (file) => existsSync(file) && statSync(file).isFile();

/** @returns {Promise<{ base: string, close: () => void }>} */
export async function serveOut() {
  const server = createServer((request, response) => {
    const file = path.join(out, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    const found = [file, path.join(file, 'index.html'), `${file}.html`].find(isFile);
    const type = TYPES[path.extname(found ?? '404.html')] ?? 'application/octet-stream';
    response.writeHead(found ? 200 : 404, { 'content-type': type.startsWith('text/') ? `${type}; charset=utf-8` : type });
    response.end(readFileSync(found ?? path.join(out, '404.html')));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}
