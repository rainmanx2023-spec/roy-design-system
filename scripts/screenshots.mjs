// Evidence screenshots: serves the built demo + Storybook, captures light/dark + Storybook pages.
// Usage: npm run build && npm run build-storybook && node scripts/screenshots.mjs
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, 'evidence');
mkdirSync(outDir, { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
function serve(dir, port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let path = decodeURIComponent(req.url.split('?')[0]);
      if (path === '/') path = '/index.html';
      let file = join(dir, path);
      if (!existsSync(file) || !extname(file)) file = join(dir, 'index.html');
      try {
        res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
        res.end(readFileSync(file));
      } catch { res.writeHead(404); res.end('not found'); }
    });
    server.listen(port, () => resolve(server));
  });
}

const demoServer = await serve(join(root, 'dist'), 4317);
const sbServer = await serve(join(root, 'storybook-static'), 4318);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

// Demo: light
await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
await page.screenshot({ path: join(outDir, 'demo-light.png'), fullPage: true });
// Demo: dark
await page.getByRole('button', { name: 'Switch to dark' }).click();
await page.waitForTimeout(300);
await page.screenshot({ path: join(outDir, 'demo-dark.png'), fullPage: true });
// Demo: position closed state (dark) — badge + footer swap
await page.getByRole('button', { name: 'Close position' }).click();
await page.waitForTimeout(300);
await page.screenshot({ path: join(outDir, 'demo-closed-dark.png'), fullPage: true });
await page.getByRole('button', { name: 'Reopen demo position' }).click();
// Demo: states tab (light)
await page.getByRole('button', { name: 'Switch to light' }).click();
await page.getByRole('tab', { name: 'States' }).click();
await page.waitForTimeout(300);
await page.screenshot({ path: join(outDir, 'demo-states-light.png'), fullPage: true });

// Storybook: wait for the preview iframe to actually render the story before capturing
const frame = () => page.frameLocator('#storybook-preview-iframe');
await page.goto('http://localhost:4318/?path=/story/components-button--sizes', { waitUntil: 'networkidle' });
await frame().getByRole('button', { name: 'Medium' }).waitFor({ timeout: 30000 });
await page.waitForTimeout(400);
await page.screenshot({ path: join(outDir, 'storybook-button.png') });
// Accessibility addon panel for the same story
await page.getByRole('tab', { name: 'Accessibility' }).click();
await page.waitForTimeout(1500);
await page.screenshot({ path: join(outDir, 'storybook-a11y.png') });
await page.goto('http://localhost:4318/?path=/story/foundations-token-architecture--three-layers', { waitUntil: 'networkidle' });
await frame().getByText('Three token layers').waitFor({ timeout: 30000 });
await page.waitForTimeout(400);
await page.screenshot({ path: join(outDir, 'storybook-tokens.png') });

await browser.close();
demoServer.close(); sbServer.close();
console.log('screenshots written to evidence/: demo-light, demo-dark, demo-closed-dark, demo-states-light, storybook-button, storybook-a11y, storybook-tokens');
