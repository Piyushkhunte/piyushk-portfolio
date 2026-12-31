// Compile a portable preview from the static Astro build. There are no HTTP
// requests for assets, so the file also works when opened directly on Windows.
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const mime = {
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};
function embed(path) {
  return (
    'data:' + mime[extname(path)] + ';base64,' + readFileSync('dist' + path).toString('base64')
  );
}
let html = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="stylesheet" href="([^"]+)".*?>/g, (_, file) => {
    const css = readFileSync('dist' + file, 'utf8').replace(
      /url\((\/[^)]+)\)/g,
      (_, url) => 'url(' + embed(url) + ')',
    );
    return '<style>' + css + '</style>';
  })
  .replace(
    /<script type="module" src="(\/[^"]+)"><\/script>/g,
    (_, file) => '<script type="module">' + readFileSync('dist' + file, 'utf8') + '</script>',
  )
  .replace(
    /(src|href)="(\/[^"]+\.(?:webp|svg|pdf))"/g,
    (_, attr, path) => attr + '="' + embed(path) + '"',
  )
  .replace(/<meta property="og:image"[^>]*>/g, '');
if (/(?:href|src)="\//.test(html)) throw new Error('Unexpected unbundled asset in preview');
writeFileSync('Portfolio-Preview.html', html);
