<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/branding/banners/readme-banner-1280x320-light.png">
    <img src=".github/branding/banners/readme-banner-1280x320-dark.png" alt="Taurifier Catalog Banner" width="100%">
  </picture>
</p>

# Taurifier Catalog

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=plastic&amp;labelColor=090b12" alt="License: MIT" height="22" /></a>
</p>

**Premade per-app profiles for Taurifier.** Each profile is a flat programmatic-API-shaped YAML file (`profiles/<id>.yml`) — the same `RawOptions` the builder API accepts, plus catalogue-relative `inject` scripts — so a premade app is a built-in builder option, not a script you run:

```sh
taurifier --catalogue "<app>"
```

```ts
await buildTaurifierApp({ catalogue: "outlook" });
```

Explicit CLI/API args override profile values.

- **Taurifier:** [github.com/HELIX-Origin-Dev/taurifier](https://github.com/HELIX-Origin-Dev/taurifier)
- **HELIX Origin Portal:** [www.helix-origin.club](https://www.helix-origin.club/)

## Profiles

Site profiles (own URLs): `youtube`, `youtube-music`, `facebook`, `x`, `github`, `reddit`, `instagram`, `netflix`, `twitch`, `google-sheets`, `outlook`, `udemy`, `hbo-max`, `whatsapp`.

General recipes (no URL of their own — pass one explicitly): `window-position`.

Profiles carry every field a site benefits from: `icon` discovery via the separate icons repo (no icon URLs here), `backgroundColor`, `tray`, `fileDownloadOptions`, `enableEs3Apis`, and `internalUrls` opt-ins for cross-domain auth flows. Electron-only keys from the upstream catalogue (`userAgent`, `browserwindowOptions`, `widevine`) are gone — Tauri v2 webviews provide stock UA, native pop-out routing, and platform DRM natively.

## Writing a profile

Drop a YAML file in `profiles/` using programmatic-API field names (`targetUrl`, `tray`, `hideWindowFrame`, `fileDownloadOptions`, …). Inject scripts live in `assets/` and are referenced by relative path; the builder downloads them with the profile.

## License

MIT — see [LICENSE](LICENSE).
