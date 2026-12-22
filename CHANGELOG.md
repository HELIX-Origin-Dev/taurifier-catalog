# Changelog

All notable changes to Taurifier Catalog are documented here.

## Unreleased

## 0.1.0 - 2026-12-22

Initial versioned release.

- Per-app premade profiles as flat programmatic-API-shaped YAML
  (`profiles/<id>.yml`), consumed via `taurifier --catalogue <id>` or
  `buildTaurifierApp({ catalogue: '<id>' })`.
- 15 profiles: YouTube, YouTube Music, Facebook, X, GitHub, Reddit,
  Instagram, Netflix, Twitch, Google Sheets, Outlook, Udemy,
  HBO Max, WhatsApp, and the general `window-position` recipe.
- Profiles carry beneficial fields (background color, tray,
  downloads, WebGL2, internal-urls opt-ins) and catalogue-relative
  inject scripts under `assets/`.
- Icons are provided by the separate taurifier-icons definitions
  engine (no icon URLs in profiles).
- Complete org-standard repo files and branding kit (stamped
  Taurifier raster master; banners/socials generated via the org
  branding generator).
