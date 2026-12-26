/**
 * Builds `portal/data/catalog.json` directly from `profiles/*.yml|yaml|json`
 * and `features/<id>/feature.yml|yaml|json` so the Gallery page stays in sync
 * with the real catalog entries (single source of truth).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORTAL_DIR = path.dirname(SCRIPT_DIR);
const ROOT = path.dirname(PORTAL_DIR);
const PROFILES_DIR = path.join(ROOT, 'profiles');
const FEATURES_DIR = path.join(ROOT, 'features');
const OUT_DIR = path.join(PORTAL_DIR, 'data');
const OUT_FILE = path.join(OUT_DIR, 'catalog.json');

function parseFile(fullPath) {
  const text = fs.readFileSync(fullPath, 'utf8');
  return fullPath.endsWith('.json') ? JSON.parse(text) : parseYaml(text);
}

const items = [];

if (fs.existsSync(PROFILES_DIR)) {
  const files = fs
    .readdirSync(PROFILES_DIR)
    .filter((f) => /\.(yml|yaml|json)$/.test(f))
    .sort();
  for (const file of files) {
    const parsed = parseFile(path.join(PROFILES_DIR, file));
    if (!parsed || typeof parsed !== 'object') continue;
    const isRecipe = !parsed.targetUrl;
    const flags = [];
    if (parsed.tray && parsed.tray !== 'false') flags.push(`tray:${parsed.tray}`);
    if (parsed.fileDownloadOptions) flags.push('downloads');
    if (parsed.enableEs3Apis) flags.push('webgl-es3');
    if (Array.isArray(parsed.inject) && parsed.inject.length > 0) flags.push('inject');
    if (parsed.internalUrls) flags.push('auth-domains');

    items.push({
      id: parsed.id,
      name: parsed.name || parsed.id,
      kind: isRecipe ? 'recipe' : 'app',
      category: isRecipe ? 'Recipe' : 'App Profile',
      summary: parsed.targetUrl
        ? `Preconfigured Taurifier desktop profile for ${parsed.targetUrl}.`
        : 'Reusable general recipe profile (pass --target-url explicitly).',
      targetUrl: parsed.targetUrl || null,
      platforms: ['win32', 'linux', 'darwin'],
      status: 'stable',
      version: null,
      topics: flags,
      cli: isRecipe
        ? `taurifier --catalogue ${parsed.id} --target-url https://example.com`
        : `taurifier --catalogue ${parsed.id}`,
      sourceUrl: `https://github.com/HELIX-Origin-Dev/Taurifier-Catalog/blob/main/profiles/${file}`,
    });
  }
}

if (fs.existsSync(FEATURES_DIR)) {
  const dirs = fs
    .readdirSync(FEATURES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  for (const slug of dirs) {
    const featureDir = path.join(FEATURES_DIR, slug);
    const manifestName = ['feature.yml', 'feature.yaml', 'feature.json'].find((n) =>
      fs.existsSync(path.join(featureDir, n)),
    );
    if (!manifestName) continue;
    const parsed = parseFile(path.join(featureDir, manifestName));
    if (!parsed || typeof parsed !== 'object') continue;
    items.push({
      id: parsed.id,
      name: parsed.name || parsed.id,
      kind: 'feature',
      category: 'Feature Pack',
      summary: parsed.summary || '',
      targetUrl: null,
      platforms: Array.isArray(parsed.platforms) ? parsed.platforms : [],
      status: parsed.status || 'experimental',
      version: parsed.version || null,
      topics: [parsed.category, ...(Array.isArray(parsed.overlays) ? ['overlay'] : [])].filter(
        Boolean,
      ),
      cli: `taurifier --feature ${parsed.id} --target-url https://example.com --name "My App"`,
      sourceUrl: `https://github.com/HELIX-Origin-Dev/Taurifier-Catalog/tree/main/features/${slug}`,
    });
  }
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(
  OUT_FILE,
  JSON.stringify(
    {
      version: 2,
      generated: new Date().toISOString().slice(0, 10),
      counts: {
        total: items.length,
        apps: items.filter((x) => x.kind === 'app').length,
        recipes: items.filter((x) => x.kind === 'recipe').length,
        features: items.filter((x) => x.kind === 'feature').length,
      },
      items,
    },
    null,
    2,
  ) + '\n',
);
console.log(`catalog.json OK: ${items.length} items`);
