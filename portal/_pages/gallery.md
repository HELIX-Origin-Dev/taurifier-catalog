---
title: Taurifier Catalog — Gallery
description: Search and filter Taurifier app profiles, reusable recipes, and opt-in feature packs.
permalink: /gallery/
layout: default
nav_label: Gallery
nav_order: 2

hero:
  eyebrow: Taurifier Catalog • Apps, Recipes & Features
  title: Catalog Gallery
  lead: Browse every profile, recipe, and opt-in feature pack sourced directly from `profiles/` and `features/`. Copy the CLI snippet to build or layer it onto any Taurifier 54.x app.
  actions:
    - label: ← Home
      url: /
    - label: Read Docs
      url: /docs/
---

<div class="catalog-controls">
  <input id="catalog-search" class="catalog-search" type="search" placeholder="Search profiles, recipes, features..." aria-label="Search catalog" />
  <div class="catalog-tabs" role="tablist" aria-label="Filter catalog items">
    <button class="catalog-tab is-active" type="button" data-kind="all">All</button>
    <button class="catalog-tab" type="button" data-kind="app">Apps</button>
    <button class="catalog-tab" type="button" data-kind="recipe">Recipes</button>
    <button class="catalog-tab" type="button" data-kind="feature">Features</button>
  </div>
  <span id="catalog-count" aria-live="polite">Loading...</span>
</div>

<div id="catalog-gallery" class="catalog-grid" data-catalog-url="../data/catalog.json"></div>

<script src="../assets/js/gallery.js"></script>
