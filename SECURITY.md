# Security policy

The extension does not read credentials, collect telemetry, call APIs, or register model/tool/message hooks. Its only persistent write is `pi-arabic.json` in the profile returned by Pi. Diagnostics display recognized signal names, not raw environment values. The separately shipped runtime contains ordinary Pi, with its existing provider, network and tool behavior; `--offline` disables startup network operations, not the user's control over tools or providers.

Do not forward credentials, raw terminal logs, session transcripts or proprietary files in a report. Until a repository security channel exists, use your existing private contact with MindistryX. After publication use the repository’s private vulnerability reporting feature if enabled. Include affected runtime and Pi versions, platform, and a minimal synthetic reproduction.

This project does not support older runtime builds once a patched replacement is released. Stock Pi self-update is disabled in the fork to prevent silently dropping the Arabic patch. Monitor upstream advisories and upgrade the runtime by installing a newly signed or checksummed asset in a separate prefix. See [release notes](docs/release-v1.md) for current findings.
