/**
 * Self-update for the portable build (electron-updater does not support portable targets).
 *
 *  1. GitHub's "latest release" API names the .exe asset and its SHA-256 (`digest`).
 *  2. The file is downloaded from github.com and its SHA-256 must equal that digest.
 *  3. Install: the running .exe is renamed to *.old (Windows allows renaming a running file),
 *     the new one takes its name, it is started, this instance quits. *.old is deleted on the
 *     next start.
 *
 * Trust: HTTPS to GitHub plus the digest from GitHub's API. The builds are not code-signed,
 * so there is no publisher signature to check.
 */
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const REPO = 'lokalizator-repo/TwitchDropsFarmer';
const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
const DOWNLOAD_PREFIX = `https://github.com/${REPO}/releases/download/`;
const ASSET_RE = /^TwitchDropsFarmer_v[\d.]+\.exe$/;

function compareVersions(a, b) {
  const pa = String(a).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

/** From the release JSON: { version, asset: { name, size, sha256, url } } or { error } */
function parseRelease(release) {
  const version = String(release && release.tag_name || '').replace(/^v/i, '').trim();
  if (!/^\d+(\.\d+){0,3}$/.test(version)) return { error: 'Unexpected release tag' };
  const a = (release.assets || []).find(x => ASSET_RE.test(x.name || ''));
  if (!a) return { version, error: 'No portable .exe in the release' };
  const m = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || '');
  if (!m) return { version, error: 'The release does not publish a SHA-256 for the file' };
  if (!String(a.browser_download_url || '').startsWith(DOWNLOAD_PREFIX)) return { version, error: 'Unexpected download location' };
  return { version, asset: { name: a.name, size: a.size, sha256: m[1].toLowerCase(), url: a.browser_download_url } };
}

async function checkForUpdate(currentVersion, fetchImpl = fetch) {
  const res = await fetchImpl(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) return { error: `GitHub answered HTTP ${res.status}` };
  const info = parseRelease(await res.json());
  if (info.version) info.newer = compareVersions(info.version, currentVersion) > 0;
  info.current = currentVersion;
  return info;
}

/** Streams `url` to `dest` while hashing; keeps the file only if the SHA-256 matches. */
async function downloadVerified(asset, dest, onProgress = () => {}, fetchImpl = fetch) {
  const res = await fetchImpl(asset.url);
  if (!res.ok || !res.body) throw new Error(`Download failed: HTTP ${res.status}`);
  const total = Number(res.headers.get('content-length')) || asset.size || 0;
  const hash = crypto.createHash('sha256');
  const tmp = `${dest}.part`;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const out = fs.createWriteStream(tmp);
  let done = 0;
  try {
    for await (const chunk of res.body) {
      hash.update(chunk);
      done += chunk.length;
      if (!out.write(chunk)) await new Promise(r => out.once('drain', r));
      onProgress(done, total);
    }
    await new Promise((resolve, reject) => out.end(err => (err ? reject(err) : resolve())));
  } catch (e) {
    out.destroy();
    fs.rmSync(tmp, { force: true });
    throw e;
  }
  const got = hash.digest('hex');
  if (got !== asset.sha256) {
    fs.rmSync(tmp, { force: true });
    throw new Error(`Checksum mismatch (expected ${asset.sha256.slice(0, 12)}..., got ${got.slice(0, 12)}...). Update discarded.`);
  }
  fs.renameSync(tmp, dest);
  return dest;
}

/** Swap the running portable exe for the verified download. Returns the path to start. */
function swapExecutable(currentExe, newExe) {
  const old = `${currentExe}.old`;
  fs.rmSync(old, { force: true });
  fs.renameSync(currentExe, old);
  try {
    fs.copyFileSync(newExe, currentExe);
  } catch (e) {
    fs.renameSync(old, currentExe); // put the working version back
    throw e;
  }
  fs.rmSync(newExe, { force: true });
  return currentExe;
}

function cleanupOldExecutable(currentExe) {
  if (!currentExe) return;
  try { fs.rmSync(`${currentExe}.old`, { force: true }); } catch (e) { /* still locked: next time */ }
}

module.exports = { compareVersions, parseRelease, checkForUpdate, downloadVerified, swapExecutable, cleanupOldExecutable, RELEASE_API };
