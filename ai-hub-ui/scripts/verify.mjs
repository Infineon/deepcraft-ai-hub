// Post-build sanity check. Fails the build (exit 1) if the published folder is incomplete.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..');
const docs = path.join(repoRoot, 'docs');
const dataName = process.env.DATA_FILE || 'master_dev.json';

const problems = [];
const need = (rel) => {
  if (!fs.existsSync(path.join(docs, rel))) problems.push(`missing file: docs/${rel}`);
};

need('index.html');
need('master.json');
need('.nojekyll');
need('static/media/favicon.ico');

let catalog = {};
try {
  catalog = JSON.parse(fs.readFileSync(path.join(docs, 'master.json'), 'utf8'));
} catch (e) {
  problems.push(`docs/master.json is not valid JSON: ${e.message}`);
}

// readdir returns the real on-disk names, so this also catches letter-case mismatches
// that work on Windows but would 404 on GitHub Pages (Linux, case-sensitive).
const imagesDir = path.join(docs, 'images');
const present = new Set(fs.existsSync(imagesDir) ? fs.readdirSync(imagesDir) : []);
const referenced = new Set();
for (const entry of Object.values(catalog)) {
  for (const key of ['thumbnail_image_id', 'main_image_id', 'brand_image_id']) {
    if (entry && typeof entry[key] === 'string' && entry[key].trim()) referenced.add(entry[key].trim());
  }
}
for (const id of referenced) {
  if (!present.has(id)) problems.push(`image referenced in ${dataName} but not found: ${id}`);
}

// Warning only (never fails the build): a card opens "#/models/<title without special characters>",
// which must equal the catalog key, otherwise clicking that card shows "Page Not Found".
const warnings = [];
const slug = (t) => String(t || '').replace(/[^a-zA-Z0-9_\-()\[\]{}]/g, '');
for (const [key, entry] of Object.entries(catalog)) {
  if (slug(entry && entry.title) !== key) {
    warnings.push(`card "${entry && entry.title}" would open a missing page (catalog key is "${key}")`);
  }
}

const sizeOf = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).reduce((sum, d) => {
    const p = path.join(dir, d.name);
    return sum + (d.isDirectory() ? sizeOf(p) : fs.statSync(p).size);
  }, 0);

if (problems.length) {
  console.error('\nBuild verification FAILED:');
  problems.forEach((p) => console.error('  - ' + p));
  process.exit(1);
}

if (warnings.length) {
  console.warn('\nWarnings (build still succeeded):');
  warnings.forEach((w) => console.warn('  - ' + w));
}

const mb = (sizeOf(docs) / 1024 / 1024).toFixed(1);
console.log(
  `\nBuild verified: ${Object.keys(catalog).length} catalog entries from ${dataName}, ` +
    `${referenced.size} images, docs/ = ${mb} MB`,
);
