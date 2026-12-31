#!/usr/bin/env node
// Runs every unit test in the project with node:test: tools/tests/**/*.test.js and site/**/*.test.js.
// Usage: node tools/test.js            (Node 24+, built-ins only; exits non-zero if any test fails)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
function find(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) find(p, out); else if (e.name.endsWith('.test.js')) out.push(p);
  }
  return out;
}
const files = [...find(path.join(ROOT, 'tools/tests')), ...find(path.join(ROOT, 'site'))].sort();
if (!files.length) { console.log('No test files found.'); process.exit(0); }
console.log(`Running ${files.length} test file(s):\n${files.map((f) => '  ' + path.relative(ROOT, f)).join('\n')}\n`);
const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', ...files], { stdio: 'inherit', cwd: ROOT });
process.exit(r.status == null ? 1 : r.status);
