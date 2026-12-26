---
title: Icon Switching
nav_order: 2
---

# Icon Switching

The **`icon-switching`** feature pack supplies opt-in integration hooks for apps that switch icons at runtime or on a schedule (for seasonal branding, holiday themes, release channels, or custom states) without adding app-specific logic to Taurifier's core templates.

## Included Hooks & Overlays

- **Linux (`overlays/linux/postinst.sh`):** removes stale `# Managed by <APP_NAME> <HEADER_LABEL>` user-local `.desktop` shadows during `.deb`/`.rpm` install or upgrade, then refreshes system desktop and hicolor icon caches.
- **Windows (`hooks.nsisUninstall`):** deletes the scheduled task at `{{TASK_PATH}}` on uninstall (skipped during updates).

## Required Parameters

| Parameter | Required | Purpose |
| --- | --- | --- |
| `APP_NAME` | Yes | Display name matched in managed Linux desktop-entry headers. |
| `STEM` | Yes | Desktop-entry filename stem without `.desktop`. |
| `HEADER_LABEL` | Yes | Suffix matched in `# Managed by <APP_NAME> <HEADER_LABEL>` headers. |
| `TASK_PATH` | No | Windows Task Scheduler task path removed during uninstall. |
