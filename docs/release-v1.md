# Pi Arabic 1.0.0-beta.1 — public beta

**Owner:** MindistryX · **License:** MIT · **Runtime base:** Pi 1.8.0 (`867444aa64f64a5dd69efe74a620530fa5fd37ea`)

## What it is

Pi Arabic makes Arabic readable in Pi Coding Agent’s terminal and keeps the original Unicode for the model, history, tools, and session files.

This beta has two packages, and they are not substitutes:

- `@mindistryx/pi-arabic-runtime` provides the `pi-arabic` command. This is the program that renders Arabic. It does not replace or modify `pi`. It is pinned to Pi 1.8.0, includes `/arabic`, and blocks Pi self-update.
- `pi-arabic` is a stock Pi extension for preferences and diagnostics. **Installing only that extension does not enable Arabic rendering on stock Pi.**

## Install

Node.js 22.19 or newer (npm included), and any terminal font with Arabic coverage.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Same arguments as `pi`, and the same profile, providers, logins, models, settings, skills, extensions, and sessions. Normal `pi` keeps working. Optional test profile: `pi-arabic --agent-dir ./arabic-test-profile`.

Update with `npm install -g @mindistryx/pi-arabic-runtime@beta`. Roll back with `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. Run `pi` at any time. Uninstall with `npm uninstall -g @mindistryx/pi-arabic-runtime` (optional: delete `pi-arabic.json` from the Pi profile, default `~/.pi/agent/`).

Optional diagnostics on stock Pi, which do **not** turn on rendering: `pi install npm:pi-arabic@beta`, remove with `pi remove npm:pi-arabic`. From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`.

Offline: download `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` and `SHA256SUMS` from this release, verify (`sha256sum -c SHA256SUMS`, or PowerShell `Get-FileHash -Algorithm SHA256`), then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`.

Full steps: [install.md](install.md). npm: <https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime> and <https://www.npmjs.com/package/pi-arabic>. Repository: <https://github.com/MindistryX/pi-arabic>.

## What was tested

- Windows Terminal 1.24 + Windows PowerShell (interactive, real).
- Linux (Debian) in tmux, regular and fullscreen modes.
- Narrow and wide layouts.
- xterm.js headless.

Details and the visual checks are in [compatibility.md](compatibility.md). [Before](media/before.png) · [After](media/after.png) · [Short demo](media/demo.gif).

## What was not tested

- VS Code integrated terminal (blocked).
- WSL.
- macOS.
- SSH.
- Graphical Linux terminals other than via tmux capture.

Persian, Urdu, and Hebrew are not declared supported. Mixed Hebrew appears in Unicode test vectors only.

## Known limitations

- Covers Arabic prompts and streamed output, mixed code, paths, and versions, Iraqi Arabic letters and common diacritics, Markdown, logical message copy, and fullscreen transcript selection. Original text still goes to the provider, history, tools, and session files.
- The fallback uses one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef ligature compaction. Soft wraps retain base direction, not arbitrary embeddings across rows. RTL order is automatic. Layout chrome stays in Pi’s existing grid, so paragraphs are not globally right-aligned.
- Terminal-owned selection in regular mode can copy visual cells. Use Pi’s Copy Last Message or fullscreen transcript selection. Third-party editors that draw or position their own cursors may behave differently.
- A mode applies after you restart `pi-arabic`. `PI_TUI_BIDI` overrides the saved mode. Auto-detection is a heuristic, not a glyph probe.

## Security

Summary of [security-audit.md](security-audit.md):

- The extension has no telemetry, no network calls, no credential access, and no provider, tool, or message hooks. It writes `pi-arabic.json` only when you change `/arabic` mode. External dependency audits of both packages reported 0 vulnerabilities.
- GHSA-x3ff-w252-2g7j (Ed25519 malleability via an unpinned stock Pi install) is not present in the runtime bundle. No action needed.
- GHSA-37g9-w4hg-h9qr / CVE-2026-140009 (`ws` below 8.23.0) was in the bundled closure at `ws` 8.21.0 and is fixed by an npm override to `ws` 8.23.1. After that fix, `npm audit --omit=dev` on the bundled closure reports 0 vulnerabilities. Stock Pi 1.8.0 is still affected upstream; we will report it to the upstream maintainers.

Report vulnerabilities in private. See [SECURITY.md](../SECURITY.md): GitHub Security tab → “Report a vulnerability”.

## Checksums

`mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` is published with `SHA256SUMS` on this release. Compare with `sha256sum -c SHA256SUMS`, or in PowerShell `Get-FileHash -Algorithm SHA256`.

Runtime archive SHA-256: `5ad823247a60474994e0771ce46cb91b2c8791e56b11057e18bd9ca28e874b23`. The companion archive's checksum is in `SHA256SUMS` on the release page.

## Report a problem

Use synthetic text only. Never paste API keys, credentials, private prompts, or session files.

- [Bug report](https://github.com/MindistryX/pi-arabic/issues/new?template=bug_report.yml)
- [Terminal compatibility](https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml) — OS, terminal, shell, tmux/SSH/WSL, font, version, `/arabic status`, `/arabic doctor`, and which sample lines render
- [Feature request](https://github.com/MindistryX/pi-arabic/issues/new?template=feature_request.yml)

Blank issues are disabled. The forms live in `.github/ISSUE_TEMPLATE/`.

## Path to stable 1.0.0

Not done in this beta:

- Wider terminal testing, including the VS Code integrated terminal, macOS, WSL, and SSH.
- Community feedback, especially terminal reports on the compatibility form.
- The upstream discussion in [upstream-proposal.md](upstream-proposal.md). No pull request will be opened until a Pi maintainer replies `lgtm`.
- Trusted publishing with provenance.
