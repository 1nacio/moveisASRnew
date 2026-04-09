const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const root = __dirname;
const port = Number(process.env.PORT || 3000);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function safePath(requestUrl) {
  const url = new URL(requestUrl, `http://localhost:${port}`);
  const pathname = decodeURIComponent(url.pathname);
  const normalized = path.normalize(pathname).replace(/^([.]{2}[\/])+/, '');

  if (normalized === '/' || normalized === '\\') {
    return path.join(root, 'index.html');
  }

  return path.join(root, normalized);
}

const server = http.createServer((request, response) => {
  const filePath = safePath(request.url || '/');

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      const indexPath = path.join(root, 'index.html');

      fs.readFile(indexPath, (readError, data) => {
        if (readError) {
          response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          response.end('Erro ao carregar index.html');
          return;
        }

        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(data);
      });
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[extension] || 'application/octet-stream';

    fs.readFile(filePath, (readError, data) => {
      if (readError) {
        response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Erro ao ler o arquivo solicitado');
        return;
      }

      response.writeHead(200, { 'Content-Type': contentType });
      response.end(data);
    });
  });
});

server.listen(port, () => {
  console.log(`Móveis ASR static site running at http://localhost:${port}`);
});
