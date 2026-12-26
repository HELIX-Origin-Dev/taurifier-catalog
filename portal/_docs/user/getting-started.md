---
title: Getting Started
nav_order: 1
---

# Getting Started

Use **Taurifier Catalog** entries directly from Taurifier 54.x:

## App Profile

```sh
taurifier --catalogue outlook
```

Explicit CLI flags override values provided by the profile.

## Reusable Recipe

```sh
taurifier --catalogue window-position --target-url https://example.com
```

## Opt-In Feature Pack

```sh
taurifier --scaffold ./my-app --feature icon-switching --param APP_NAME="My App" --param STEM="MyApp" --param HEADER_LABEL="icon switching"
```
