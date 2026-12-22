# Security Policy

## Security Posture

**Taurifier Catalog** provides per-app premade profiles (programmatic-API-shaped YAML) consumed via `taurifier --catalogue <id>`. By design:

- profiles are data-only (options + inject scripts); inject scripts run in the wrapped app page context, so profile contributions must be treated like any other code review.
- no secrets or credentials are stored in this repository.

## Reporting a Vulnerability

If you discover a security flaw, please report it responsibly:

- Open a **Private Security Advisory** on [GitHub Security Advisories](https://github.com/HELIX-Origin-Dev/taurifier-catalog/security/advisories/new).
- Do not publicly disclose vulnerabilities before a fix is published.
- Include your OS, shell version, reproduction steps, and expected vs. actual behavior.
