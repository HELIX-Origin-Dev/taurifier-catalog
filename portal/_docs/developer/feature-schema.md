---
title: Feature Pack Schema
nav_order: 1
---

# Feature Pack Schema

Every opt-in feature pack lives at `features/<id>/feature.yml` (or `.yaml` / `.json`).

## Required Fields

- `id`: kebab-case slug matching the directory name.
- `name`: human-readable display name.
- `category`: short grouping label (`branding`, `packaging`, `integration`, etc.).
- `summary`: single-line description displayed in the Gallery.
- `version`: semantic version string (`1.0.0`).
- `platforms`: non-empty list from `darwin`, `linux`, `win32`, `android`, `ios`.

## Optional Fields

- `status`: `stable`, `beta`, or `experimental`.
- `overlays`: list of `{ source, target, mode? }` entries using safe relative paths (absolute paths and `..` traversal are rejected by both `scripts/validate.mjs` and the Rust builder).
- `hooks`: lifecycle hooks such as `nsisUninstall: { command, when }`.
- `params`: list of `{ name, description, required }` placeholders substituted as `{{NAME}}`.

## Validation

Run `npm run validate` before committing to check all profiles and feature packs.
