# Taurifier Catalog

Premade per-app **profiles** for Taurifier, stored as flat
programmatic-API-shaped files (`profiles/<id>.yml` or `.json`).
A profile is a `RawOptions` object (plus `id`, `name`, `targetUrl`,
and catalogue-relative `inject` files) — the same shape
`buildTaurifierApp()` accepts. Build one with:

```sh
taurifier --catalogue "<app>"
```

or programmatically:

```ts
await buildTaurifierApp({ catalogue: "outlook" });
```

Explicit CLI/API args override profile values. Electron-only keys
from the upstream catalogue (`userAgent`, `browserwindowOptions`,
`widevine`) are gone — Tauri v2 webviews provide stock UA, native
pop-out routing, and platform DRM natively.

Profiles:

- `google-sheets`, `outlook`, `udemy`, `hbo-max`, `whatsapp` — site profiles with their own URLs.
- `window-position` — general recipe (no URL of its own; pass one explicitly).
- `assets/` — inject scripts referenced by profiles.
