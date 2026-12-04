# Security audit — Pi Arabic 1.0.0-beta.1

This note records the review for the public beta. It does not add findings beyond the items below. How to report a new vulnerability is in [SECURITY.md](../SECURITY.md): GitHub Security tab → “Report a vulnerability”.

## Extension

The `pi-arabic` extension has no telemetry, no network calls, and no credential access. It registers no provider, tool, or message hooks. Its only write is `pi-arabic.json`, and only when you explicitly change the `/arabic` mode.

A dependency audit of both packages’ external dependencies reported 0 vulnerabilities. That external audit is separate from the runtime’s bundled Pi closure, which is covered below.

## GHSA-x3ff-w252-2g7j — not present in the runtime

Medium, CVSS 5.3, CWE-347. Ed25519 signature malleability in `@stablelib/ed25519` versions less than or equal to 2.0.2. The advisory lists no patched version.

`npm audit` reported it for an unpinned `npm install` of stock Pi 1.8.0, through `@anthropic-ai/sdk` → `standardwebhooks@1.4.1` → `@stablelib/ed25519@1.0.3`. The second “moderate” entry is `standardwebhooks` itself, for the same advisory.

That code is only used by the Anthropic SDK’s inbound webhook verification, which Pi never calls.

It is not present in the Pi Arabic runtime. The runtime is bundled from Pi’s pinned install lock, which resolves `standardwebhooks@1.1.1` (no ed25519 dependency), and the bundle contains no Ed25519 code. No action needed.

## GHSA-37g9-w4hg-h9qr / CVE-2026-140009 — fixed in the runtime

High, CVSS 7.5. `ws` versions below 8.23.0 have a memory-exhaustion denial of service: a malicious WebSocket peer floods pings while not reading pongs.

Found by auditing the runtime’s exact bundled closure. Pi’s install lock pinned `ws` 8.21.0, used by provider SDKs such as OpenAI and Google GenAI for WebSocket transports. Impact: a malicious or compromised provider or custom endpoint could crash the client. No code execution and no data exposure.

Fixed in the runtime. An npm `overrides` entry pins `ws` to 8.23.1, the same mechanism upstream uses for protobufjs, and that entry is in `patches/pi-v1.8.0.patch`.

After the fix, `npm audit --omit=dev` of the runtime’s bundled closure reports 0 vulnerabilities. The pi-ai unit suite, run isolated with no credentials, passed 2095, skipped 895, and failed 0, the same counts as before the override.

Stock Pi 1.8.0 is still affected upstream. We will report it to the upstream maintainers.

## Licenses

Bundled dependency licenses are permissive:

- MIT
- Apache-2.0
- BSD-3-Clause
- ISC
- BlueOak-1.0.0
- 0BSD
- Unlicense

Packages that publish no license file get the declared license text in the runtime `licenses/` folder: the full Apache-2.0 text, generated MIT notices attributed to the package author, and Pi’s own packages mapped to the upstream Pi MIT license. `licenses/dependency-index.json` lists the closure. Unicode data is under the Unicode License v3. See [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md).

## Secret scan

Scanned with gitleaks (`dir` and `git` modes, redacted output):

- Repository, all commits before publication: **0 findings**.
- Both extracted npm archives: **8 findings, all false positives** in upstream Pi's minified bundle (JavaScript identifiers, model-pricing catalog data, and 64-character SHA-256 content hashes in the model-catalog manifest). Every flagged string also appears verbatim in upstream's own published `@earendil-works/pi-coding-agent@1.8.0` npm bundle.
- A separate search of both archives and the repository for private paths, user names, host names and local project names found only generic upstream code (for example SDK lookups of the Windows `APPDATA` folder) and upstream documentation examples.

## Archive SHA256

`mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`, as published with `SHA256SUMS` on release `v1.0.0-beta.1`:

```
5ad823247a60474994e0771ce46cb91b2c8791e56b11057e18bd9ca28e874b23  mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

The `pi-arabic-1.0.0-beta.1.tgz` companion archive contains this document, so its checksum is listed only in the release's `SHA256SUMS` file. npm also publishes an integrity hash for each package version (`npm view <package>@1.0.0-beta.1 dist.integrity`).

The published archives are the ones built by this repository's GitHub Actions CI on Linux from the tagged source. A local Windows build of the same commit produces byte-identical file contents; only seven Unix executable bits differ, because Windows does not record them, so its archive checksum differs.
