/**
 * Plain-text log file with size-based rotation: app.log, app.1.log ... app.<keep>.log
 * Users can send these files when something does not work.
 */
const fs = require('fs');
const path = require('path');

function createFileLogger(dir, { maxBytes = 2 * 1024 * 1024, keep = 3, name = 'app' } = {}) {
  const file = path.join(dir, `${name}.log`);
  let size = -1;
  let broken = false;

  function rotate() {
    for (let i = keep - 1; i >= 1; i--) {
      const from = path.join(dir, `${name}.${i}.log`);
      if (fs.existsSync(from)) fs.renameSync(from, path.join(dir, `${name}.${i + 1}.log`));
    }
    const last = path.join(dir, `${name}.${keep + 1}.log`);
    if (fs.existsSync(last)) fs.unlinkSync(last);
    if (fs.existsSync(file)) fs.renameSync(file, path.join(dir, `${name}.1.log`));
    size = 0;
  }

  function write(level, message) {
    if (broken) return;
    try {
      if (size < 0) {
        fs.mkdirSync(dir, { recursive: true });
        size = fs.existsSync(file) ? fs.statSync(file).size : 0;
      }
      const line = `${new Date().toISOString()} [${String(level).toUpperCase()}] ${String(message).replace(/\r?\n/g, ' | ')}\n`;
      if (size + line.length > maxBytes) rotate();
      fs.appendFileSync(file, line, 'utf8');
      size += Buffer.byteLength(line);
    } catch (e) {
      broken = true; // never let logging break the app
    }
  }

  return { write, dir, file };
}

module.exports = { createFileLogger };
