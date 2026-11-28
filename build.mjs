// Static build for hosting (Render static site, Netlify, etc.): copies exactly what the browser loads into dist/.
// That is the root .html, .css and .js files plus assets/. Backups (qa/), notes (*.md) and the local dev servers (*.mjs) stay out.
// The app uses hash routes (#/features, #/app ...), so no rewrite rules are needed on the host.
import { readdir, mkdir, copyFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
const keep = name => /\.(html|css|js)$/.test(name);

async function copyDir(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name), b = path.join(to, entry.name);
    if (entry.isDirectory()) await copyDir(a, b); else await copyFile(a, b);
  }
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
let files = 0;
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && keep(entry.name)) { await copyFile(path.join(root, entry.name), path.join(out, entry.name)); files++; }
}
await copyDir(path.join(root, 'assets'), path.join(out, 'assets'));
const size = async dir => { let n = 0; for (const e of await readdir(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); n += e.isDirectory() ? await size(p) : (await stat(p)).size; } return n; };
console.log('dist/ ready: ' + files + ' root files + assets/, ' + ((await size(out)) / 1048576).toFixed(1) + ' MB');
