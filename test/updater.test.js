const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { compareVersions, parseRelease, downloadVerified, swapExecutable, cleanupOldExecutable } = require('../src/updater');

const release = (over = {}) => ({
  tag_name: 'v1.4.0',
  assets: [{
    name: 'TwitchDropsFarmer_v1.4.0.exe', size: 5,
    digest: 'sha256:' + crypto.createHash('sha256').update('hello').digest('hex'),
    browser_download_url: 'https://github.com/lokalizator-repo/TwitchDropsFarmer/releases/download/v1.4.0/TwitchDropsFarmer_v1.4.0.exe',
    ...over
  }]
});
const fakeFetch = (body) => async () => ({ ok: true, status: 200, headers: new Map([['content-length', String(body.length)]]), body: [Buffer.from(body)] });

test('compareVersions', () => {
  assert.equal(compareVersions('1.4.0', '1.3.0'), 1);
  assert.equal(compareVersions('v1.3', '1.3.0'), 0);
  assert.equal(compareVersions('1.10.0', '1.9.9'), 1);
  assert.equal(compareVersions('1.2.9', '1.3.0'), -1);
});

test('parseRelease: needs the exe, a sha256 digest and a github.com download URL', () => {
  assert.equal(parseRelease(release()).asset.name, 'TwitchDropsFarmer_v1.4.0.exe');
  assert.match(parseRelease(release({ digest: null })).error, /SHA-256/);
  assert.match(parseRelease(release({ browser_download_url: 'https://evil.example/x.exe' })).error, /location/);
  assert.match(parseRelease({ tag_name: 'v1.4.0', assets: [{ name: 'other.zip' }] }).error, /No portable/);
  assert.match(parseRelease({ tag_name: 'latest' }).error, /tag/);
});

test('downloadVerified keeps a matching file and rejects a tampered one', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tdf-upd-'));
  const { asset } = parseRelease(release());
  const ok = await downloadVerified(asset, path.join(dir, 'a.exe'), () => {}, fakeFetch('hello'));
  assert.equal(fs.readFileSync(ok, 'utf8'), 'hello');
  await assert.rejects(downloadVerified(asset, path.join(dir, 'b.exe'), () => {}, fakeFetch('hellO')), /Checksum mismatch/);
  assert.equal(fs.existsSync(path.join(dir, 'b.exe')), false);
  assert.equal(fs.existsSync(path.join(dir, 'b.exe.part')), false);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('swapExecutable renames the current exe to .old and cleanup removes it', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tdf-swap-'));
  const cur = path.join(dir, 'app.exe');
  const neu = path.join(dir, 'new.exe');
  fs.writeFileSync(cur, 'old');
  fs.writeFileSync(neu, 'new');
  swapExecutable(cur, neu);
  assert.equal(fs.readFileSync(cur, 'utf8'), 'new');
  assert.equal(fs.readFileSync(`${cur}.old`, 'utf8'), 'old');
  cleanupOldExecutable(cur);
  assert.equal(fs.existsSync(`${cur}.old`), false);
  fs.rmSync(dir, { recursive: true, force: true });
});
