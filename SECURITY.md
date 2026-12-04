# Security policy

The extension does not read credentials, collect telemetry, call APIs, or register model/tool/message hooks. Its only persistent write is `pi-arabic.json` in the profile returned by Pi. Diagnostics display recognized signal names, not raw environment values. The separately shipped runtime contains ordinary Pi, with its existing provider, network and tool behavior; `--offline` disables startup network operations, not the user's control over tools or providers.

Do not forward credentials, raw terminal logs, session transcripts or proprietary files in a report. Report vulnerabilities privately: on GitHub open the Security tab and choose "Report a vulnerability" (<https://github.com/MindistryX/pi-arabic/security/advisories/new>). Include affected runtime and Pi versions, platform, and a minimal synthetic reproduction. The review for this beta is in [docs/security-audit.md](docs/security-audit.md).

This project does not support older runtime builds once a patched replacement is released. Stock Pi self-update is disabled in the fork to prevent silently dropping the Arabic patch. Monitor upstream advisories and update with `npm install -g @mindistryx/pi-arabic-runtime@beta`; roll back with an exact version such as `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. See the [release notes](docs/release-v1.md) and [security audit](docs/security-audit.md).
