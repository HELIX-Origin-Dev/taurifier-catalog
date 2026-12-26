---
title: Taurifier Catalog
description: App profiles, reusable recipes, and opt-in feature packs for Taurifier 54.x.
permalink: /
layout: default
nav_label: Home
nav_order: 1

hero:
  eyebrow: Taurifier Ecosystem • Apps & Features
  title: Taurifier Catalog
  lead: Preconfigured desktop app profiles, reusable site recipes, and opt-in feature packs (such as Icon Switching) built for Taurifier 54.x — keeping the core builder lean while extending apps declaratively.
  actions:
    - label: Browse Gallery
      url: /gallery/
      style: primary
    - label: Read Docs
      url: /docs/
    - label: GitHub Repo
      url: https://github.com/HELIX-Origin-Dev/Taurifier-Catalog
---

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="assets/images/banner-light.png">
    <img src="assets/images/banner-dark.png" alt="Taurifier Catalog" style="max-width:100%;border-radius:12px;">
  </picture>
</p>

## What lives here

- **App Profiles (`profiles/*.yml`):** ready-to-build site presets consumed via `taurifier --catalogue <id>`.
- **Recipes (`profiles/*.yml` without `targetUrl`):** reusable behavior presets applied to any URL you pass.
- **Feature Packs (`features/<id>/feature.yml`):** opt-in overlays, hooks, and template parameters consumed via `taurifier --feature <id>` — starting with **Icon Switching** (`icon-switching`).
