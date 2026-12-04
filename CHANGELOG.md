# Changelog

## 1.0.0-beta.2 — public beta

[Bilingual release notes](docs/release-beta2.md) · [Public installation verification](docs/verification/v1.0.0-beta.2/public.md). Both packages use the `beta` tag; `latest` was left on Beta 1.

- Font-specific diagnostics grounded in measured cmap coverage, shaped glyph advances and Windows Terminal captures. No font installation or profile change.
- Optional local reading view of the last visible assistant reply, with native browser shaping; no JavaScript, external resources or history export.
- See the [technical report](docs/typography/report.md) for terminal layout changes, visual QA and remaining host limitations.

## [1.0.0-beta.1]

- Public beta. The global `pi-arabic` command comes from `@mindistryx/pi-arabic-runtime` and does not replace `pi`.
- Security override pins `ws` to 8.23.1 in the runtime’s bundled closure.
- The runtime ships complete license notices for that closure, including Apache-2.0 text and generated MIT notices.
- The stock Pi companion now prints the runtime install command. It still cannot enable Arabic rendering.
- Install and troubleshooting guides, and GitHub issue templates.

## [1.0.0-rc] (unreleased release candidate)

- Initial MindistryX release candidate. The Pi package provides `/arabic` preferences and diagnostics on stock Pi.
- Separate, side-by-side Pi 1.8.0 runtime with contextual Arabic, mixed-direction text, visual prompt navigation, logical message copy, and UTF-8 input fixes.
- No automatic global changes, no extension telemetry, and no stock Pi self-update from the pinned runtime.
