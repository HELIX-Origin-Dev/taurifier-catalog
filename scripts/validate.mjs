/**
 * Catalogue validation: validates both app profiles (`profiles/*.yml|yaml|json`)
 * and opt-in feature packs (`features/<id>/feature.yml|yaml|json`).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PROFILES_DIR = path.join(ROOT, 'profiles');
const FEATURES_DIR = path.join(ROOT, 'features');
const ALLOWED_PLATFORMS = new Set([
  'darwin',
  'linux',
  'win32',
  'android',
  'ios',
]);
const errors = [];

function parseStructuredFile(fullPath) {
  const text = fs.readFileSync(fullPath, 'utf8');
  return fullPath.endsWith('.json') ? JSON.parse(text) : parseYaml(text);
}

function isSafeRelativePath(relPath) {
  if (typeof relPath !== 'string' || relPath.length === 0) return false;
  if (path.isAbsolute(relPath) || relPath.startsWith('/') || relPath.startsWith('\\')) {
    return false;
  }
  const normalized = path.posix.normalize(relPath.replaceAll('\\', '/'));
  return !normalized.startsWith('..') && !normalized.includes('/../');
}

function validateProfiles() {
  if (!fs.existsSync(PROFILES_DIR)) {
    errors.push('profiles/ directory missing');
    return 0;
  }
  const files = fs
    .readdirSync(PROFILES_DIR)
    .filter((f) => /\.(yml|yaml|json)$/.test(f));
  if (files.length === 0) errors.push('no profiles found');

  for (const file of files) {
    const full = path.join(PROFILES_DIR, file);
    let parsed;
    try {
      parsed = parseStructuredFile(full);
    } catch (err) {
      errors.push(`profiles/${file}: parse failed (${err.message})`);
      continue;
    }
    if (!parsed || typeof parsed !== 'object') {
      errors.push(`profiles/${file}: profile must be a mapping`);
      continue;
    }
    const slug = file.replace(/\.(yml|yaml|json)$/, '');
    if (parsed.id !== slug) {
      errors.push(`profiles/${file}: id "${parsed.id}" != filename slug "${slug}"`);
    }
    if (parsed.targetUrl !== undefined && typeof parsed.targetUrl !== 'string') {
      errors.push(`profiles/${file}: targetUrl must be a string`);
    }
    if (parsed.inject !== undefined && !Array.isArray(parsed.inject)) {
      errors.push(`profiles/${file}: inject must be an array`);
    }
  }
  return files.length;
}

function validateFeatures() {
  if (!fs.existsSync(FEATURES_DIR)) return 0;
  const dirs = fs
    .readdirSync(FEATURES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const slug of dirs) {
    const featureDir = path.join(FEATURES_DIR, slug);
    const manifestName = ['feature.yml', 'feature.yaml', 'feature.json'].find((n) =>
      fs.existsSync(path.join(featureDir, n)),
    );
    if (!manifestName) {
      errors.push(`features/${slug}: missing feature.yml|yaml|json manifest`);
      continue;
    }
    let parsed;
    try {
      parsed = parseStructuredFile(path.join(featureDir, manifestName));
    } catch (err) {
      errors.push(`features/${slug}/${manifestName}: parse failed (${err.message})`);
      continue;
    }
    if (!parsed || typeof parsed !== 'object') {
      errors.push(`features/${slug}/${manifestName}: manifest must be a mapping`);
      continue;
    }
    if (parsed.id !== slug) {
      errors.push(`features/${slug}: id "${parsed.id}" != directory slug "${slug}"`);
    }
    for (const field of ['name', 'category', 'summary', 'version']) {
      if (typeof parsed[field] !== 'string' || parsed[field].trim() === '') {
        errors.push(`features/${slug}: missing or invalid "${field}"`);
      }
    }
    if (!Array.isArray(parsed.platforms) || parsed.platforms.length === 0) {
      errors.push(`features/${slug}: platforms must be a non-empty array`);
    } else {
      for (const plat of parsed.platforms) {
        if (!ALLOWED_PLATFORMS.has(plat)) {
          errors.push(`features/${slug}: unsupported platform "${plat}"`);
        }
      }
    }
    if (parsed.overlays !== undefined) {
      if (!Array.isArray(parsed.overlays)) {
        errors.push(`features/${slug}: overlays must be an array`);
      } else {
        for (const overlay of parsed.overlays) {
          if (!overlay || typeof overlay !== 'object') {
            errors.push(`features/${slug}: overlay entry must be a mapping`);
            continue;
          }
          if (!isSafeRelativePath(overlay.source)) {
            errors.push(`features/${slug}: unsafe overlay source "${overlay.source}"`);
          } else if (!fs.existsSync(path.join(featureDir, overlay.source))) {
            errors.push(`features/${slug}: missing overlay file "${overlay.source}"`);
          }
          if (!isSafeRelativePath(overlay.target)) {
            errors.push(`features/${slug}: unsafe overlay target "${overlay.target}"`);
          }
        }
      }
    }
    if (parsed.params !== undefined && !Array.isArray(parsed.params)) {
      errors.push(`features/${slug}: params must be an array`);
    }
  }
  return dirs.length;
}

const profileCount = validateProfiles();
const featureCount = validateFeatures();

if (errors.length) {
  console.error(`catalogue validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`catalogue OK: ${profileCount} profiles, ${featureCount} features validated`);
