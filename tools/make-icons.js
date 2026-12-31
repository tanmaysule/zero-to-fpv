#!/usr/bin/env node
// Renders site/assets/icons/icon.svg to the PNG app icons (192 and 512 px) with headless Chrome.
// Usage: node tools/make-icons.js        (needs Google Chrome, like tools/smoke.js; re-run after editing the SVG)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { launchChrome, cdpClient, sleep } = require('./smoke.js');

const DIR = path.resolve(__dirname, '..', 'site', 'assets', 'icons');

async function main() {
  const { proc, dir, ws } = await launchChrome();
  const cdp = cdpClient(ws);
  try {
    for (const size of [192, 512]) {
      const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
      const s = (m, p) => cdp.send(m, p, sessionId);
      await s('Emulation.setDeviceMetricsOverride', { width: size, height: size, deviceScaleFactor: 1, mobile: false });
      await s('Page.navigate', { url: pathToFileURL(path.join(DIR, 'icon.svg')).href });
      await sleep(500);
      const { data } = await s('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: size, height: size, scale: 1 } });
      const out = path.join(DIR, `icon-${size}.png`);
      fs.writeFileSync(out, Buffer.from(data, 'base64'));
      console.log(`wrote ${path.relative(process.cwd(), out)} (${fs.statSync(out).size} bytes)`);
      await cdp.send('Target.closeTarget', { targetId });
    }
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    proc.kill();
    await sleep(200);
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ }
  }
}

main().catch((e) => { console.error(e.stack || String(e)); process.exit(1); });
