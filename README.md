# Pi Arabic

Read and edit Arabic in Pi Coding Agent’s terminal without changing the Unicode text sent to the provider or saved in a session. [بالعربي](README.ar.md) · [Beta 2 release](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.2) · MIT, MindistryX

## Install or update — Windows PowerShell and Linux

Use Node.js 22.19 or newer. Close any running `pi-arabic`, then:

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

**`beta` is `1.0.0-beta.2`; `latest` remains Beta 1 at release.** The runtime adds a separate `pi-arabic` executable based on Pi **1.8.0**; it does not replace `pi`. It uses the same profile by default. For an independent profile, run `pi-arabic --agent-dir ./arabic-test-profile`. To check the package version, use `npm ls -g @mindistryx/pi-arabic-runtime`; `pi-arabic --version` reports the upstream Pi version instead.

The [runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime) includes `/arabic`. The optional [companion](https://www.npmjs.com/package/pi-arabic) adds preferences and diagnostics to **stock Pi**, not Arabic rendering. Install it there with `pi install npm:pi-arabic@beta`, or remove it with `pi remove npm:pi-arabic`.

## What changed in Beta 2?

[Beta 1 screenshot](docs/typography/terminal/b2-beta1-f0-fullscreen.png) → [Beta 2, same terminal and font](docs/typography/terminal/b2-beta2-f0-fullscreen.png)

- Arabic paragraphs in the editor and replies align right on the visual backend, including wrapped lines. Cursor positions still refer to the original text. Code and tables keep their grid. `PI_TUI_ALIGN=auto|left|right` controls prose alignment separately from ordering.
- A standalone marked letter can retain its original base rather than an unavailable presentation form. Mixed fractions such as `ت1/2` keep their order. See the [font measurements and mark comparison](docs/typography/report.md).
- `/arabic read reply.html` saves only the last visible reply in a new local file. Open it in a browser for font-level shaping, including ligatures the terminal grid cannot represent. Do not put private replies in shared or synced folders.
- All **91,699** Unicode 13 vectors passed at the paragraph-direction and grapheme-start ordering seam. In the 600-row history [benchmark](docs/typography/bench/README.md), p95 frame time fell from **40.72 to 16.09 ms**; that is not a GPU paint measurement.

## Choose a mode and font

Use `/arabic status` and `/arabic doctor` first. `/arabic auto` is the default; `/arabic on` forces visual ordering, `/arabic native` delegates to a terminal that shapes and reorders Arabic, and `/arabic off` disables Pi’s visual processing. Restart after changing modes. The terminal’s actual fallback font is **unknown**.

If `بببببب` looks disconnected, compare a **separate** Windows Terminal profile in Courier New 6.95 or DejaVu Sans Mono 2.35 at the same size. Both avoided the gaps measured in Cascadia Mono/Code 2407.024 for that sample; neither guarantees perfect Arabic. Pi doesn’t change fonts or terminal settings. The visual editor keeps lam–alef as two editable graphemes. Terminal-native selection may copy visual forms; use Pi’s Copy Last Message for logical text.

[Install, rollback and uninstall](docs/install.md) · [Compatibility, including VS Code](docs/compatibility.md) · [Troubleshooting](docs/troubleshooting.md) · [Architecture](docs/architecture.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)
