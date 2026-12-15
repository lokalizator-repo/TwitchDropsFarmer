const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createFileLogger } = require('../src/file-logger');

test('writes lines and rotates by size, keeping a fixed number of files', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tdf-log-'));
  const log = createFileLogger(dir, { maxBytes: 200, keep: 2 });
  for (let i = 0; i < 30; i++) log.write('info', `line ${i} ${'x'.repeat(20)}`);
  const files = fs.readdirSync(dir).sort();
  assert.deepEqual(files, ['app.1.log', 'app.2.log', 'app.log']);
  const current = fs.readFileSync(path.join(dir, 'app.log'), 'utf8');
  assert.match(current, /\[INFO\] line 29/);
  for (const f of files) assert.ok(fs.statSync(path.join(dir, f)).size <= 200);
  log.write('warn', 'multi\nline');
  assert.match(fs.readFileSync(path.join(dir, 'app.log'), 'utf8'), /\[WARN\] multi \| line/);
  fs.rmSync(dir, { recursive: true, force: true });
});
