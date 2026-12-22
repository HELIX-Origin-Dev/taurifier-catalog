/**
 * Catalogue profile validation: every profiles/*.yml|yaml|json must
 * parse and carry a matching id + sane field types.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIR = path.join(ROOT, 'profiles');
const errors = [];

if (!fs.existsSync(DIR)) {
  console.error('profiles/ directory missing');
  process.exit(1);
}
const files = fs.readdirSync(DIR).filter((f) => /\.(yml|yaml|json)$/.test(f));
if (files.length === 0) errors.push('no profiles found');

for (const file of files) {
  const full = path.join(DIR, file);
  const text = fs.readFileSync(full, 'utf8');
  let parsed;
  try {
    parsed = file.endsWith('.json') ? JSON.parse(text) : parseYaml(text);
  } catch (err) {
    errors.push(`${file}: parse failed (${err.message})`);
    continue;
  }
  if (!parsed || typeof parsed !== 'object') {
    errors.push(`${file}: profile must be a mapping`);
    continue;
  }
  const slug = file.replace(/\.(yml|yaml|json)$/, '');
  if (parsed.id !== slug) errors.push(`${file}: id "${parsed.id}" != filename slug "${slug}"`);
  if (parsed.targetUrl !== undefined && typeof parsed.targetUrl !== 'string') {
    errors.push(`${file}: targetUrl must be a string`);
  }
  if (parsed.inject !== undefined && !Array.isArray(parsed.inject)) {
    errors.push(`${file}: inject must be an array`);
  }
}

if (errors.length) {
  console.error(`profile validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`profiles OK: ${files.length} validated`);
