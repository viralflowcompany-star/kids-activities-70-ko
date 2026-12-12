import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { chromium } from 'playwright';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('all local font references exist', async () => {
  const html = await readFile(join(root, 'index.html'), 'utf8');
  const refs = [...new Set(html.match(/assets\/fonts\/[^)"\s]+/g) ?? [])];
  assert.equal(refs.length, 6);
  for (const ref of refs) {
    assert.ok((await stat(join(root, ref))).size > 0, ref);
  }
});

test('all six FAQ questions open without leaving the page', async () => {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + path, path === '/' ? 'index.html' : '');
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    try {
      const body = await readFile(file);
      res.setHeader('Content-Type', file.endsWith('.js') ? 'application/javascript' : file.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream');
      res.end(body);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
    const url = `http://127.0.0.1:${server.address().port}/`;
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    for (let i = 1; i <= 6; i++) {
      const button = page.locator(`button[aria-controls="faq-answer-${i}"]`);
      const answer = page.locator(`#faq-answer-${i}`);
      assert.equal(await button.getAttribute('aria-expanded'), 'false', `FAQ ${i} starts open`);
      assert.equal(await answer.isVisible(), false, `FAQ ${i} answer starts visible`);
      await button.click();
      assert.equal(new URL(page.url()).origin, new URL(url).origin, `FAQ ${i} navigated away`);
      assert.equal(await button.getAttribute('aria-expanded'), 'true', `FAQ ${i} did not open`);
      await page.waitForTimeout(400);
      const state = await answer.evaluate(el => ({ hidden: el.hidden, inline: el.getAttribute('style'), display: getComputedStyle(el).display, height: el.getBoundingClientRect().height }));
      assert.ok(await answer.isVisible(), `FAQ ${i} answer is invisible: ${JSON.stringify(state)}`);
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), 'false', `FAQ ${i} did not close`);
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
