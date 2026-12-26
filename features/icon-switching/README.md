# Icon Switching (Feature Pack)

Opt-in catalog feature pack providing runtime/scheduled app icon switching hooks (for seasonal themes, holiday icons, release channels, or custom branding swaps) without adding icon-switching logic to Taurifier's core templates.

## Usage

```sh
taurifier --feature icon-switching --target-url https://example.com --name "My App"
```

## What It Supplies

- **Linux overlay (`overlays/linux/postinst.sh`):** removes stale `# Managed by <APP_NAME> <HEADER_LABEL>` user-local `.desktop` shadows on `.deb`/`.rpm` install or upgrade, then refreshes system desktop and hicolor icon caches.
- **Windows hook (`hooks.nsisUninstall`):** deletes the scheduled task at `{{TASK_PATH}}` on uninstall (preserved across updates).

## Parameters

| Parameter | Required | Purpose |
| --- | --- | --- |
| `APP_NAME` | Yes | Display name matched in managed Linux desktop-entry headers. |
| `STEM` | Yes | Desktop-entry filename stem without `.desktop`. |
| `HEADER_LABEL` | Yes | Suffix matched in `# Managed by <APP_NAME> <HEADER_LABEL>` headers (e.g. `icon switching`). |
| `TASK_PATH` | No | Windows Task Scheduler task path removed during uninstall. |
