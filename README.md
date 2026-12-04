# Pi Arabic

**Beta 2 development branch — not published.** The npm commands below still install Beta 1. See the [typography investigation, pixels and review gates](docs/typography/report.md). A reading-only graphical fallback is available in the candidate: `/arabic read reply.html` explicitly saves the last visible assistant text in a new local file. Open it in your browser; it does not edit, execute or upload anything. Delete it afterwards, especially in a shared or synced workspace.

**Readable Arabic in Pi Coding Agent’s terminal, with the original Unicode preserved.** A free, MIT-licensed project by MindistryX. Public beta **1.0.0-beta.1**. [اقرأ بالعربي](README.ar.md).

![Pi Arabic rendering a mixed Arabic reply in Windows Terminal](docs/media/after.png)

Pi Arabic has **two independent packages**. Stock Pi does not expose a renderer or input-decoder hook, so the extension and the runtime are not interchangeable:

| Package | What it does |
| --- | --- |
| `pi-arabic` | A normal Pi extension for `/arabic` preferences and diagnostics. **Installing only this extension does not enable Arabic rendering on stock Pi.** |
| `@mindistryx/pi-arabic-runtime` | The program that does the rendering. It adds the `pi-arabic` command, pinned to upstream **Pi 1.8.0**, and it already includes `/arabic`. Do not install the companion into this command just to get those commands. |

## Install

You need **Node.js 22.19 or newer** (that includes npm) and any terminal font that can draw Arabic letters.

Arabic rendering needs the runtime. The extension alone cannot turn it on.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

`pi-arabic` accepts the same arguments as `pi`. It uses the same Pi profile, providers, logins, models, settings, skills, extensions, and sessions. The normal `pi` command keeps working unchanged.

Optional separate test profile:

```sh
pi-arabic --agent-dir ./arabic-test-profile
```

- **Update:** `npm install -g @mindistryx/pi-arabic-runtime@beta`
- **Roll back to this beta:** `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`
- **Use stock Pi again:** run `pi`
- **Uninstall:** `npm uninstall -g @mindistryx/pi-arabic-runtime`

Uninstall leaves your Pi profile in place. You can delete `pi-arabic.json` from the Pi profile folder if you want (default `~/.pi/agent/`).

Pi’s own self-update is blocked inside `pi-arabic`, so an update cannot drop the Arabic changes or replace `pi`. Use the npm command above.

**Optional companion, diagnostics only.** People who stay on stock Pi can run `pi install npm:pi-arabic@beta` and remove it with `pi remove npm:pi-arabic`. From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. This does **not** enable Arabic rendering.

**Advanced / offline.** Download `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` and `SHA256SUMS` from the GitHub release [v1.0.0-beta.1](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1). Verify with `sha256sum -c SHA256SUMS`, or in PowerShell `Get-FileHash -Algorithm SHA256`, then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`.

Repository: <https://github.com/MindistryX/pi-arabic>. npm: [pi-arabic](https://www.npmjs.com/package/pi-arabic) and [@mindistryx/pi-arabic-runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime).

The short steps above are enough to start. Details, Windows notes, and modes are in the [install guide](docs/install.md).

## Commands

Inside `pi-arabic`, these commands change how Arabic is drawn. On stock Pi they only save a preference and show diagnostics. They still do not enable rendering there.

| Command | Effect |
| --- | --- |
| `/arabic on` | Force Pi visual rendering on the next launch. |
| `/arabic off` | Disable Pi's visual renderer; the host may still display RTL. |
| `/arabic auto` | Default: use the fallback unless there is a direct native VTE signal. |
| `/arabic native` | Send logical text to a terminal that already does shaping and BiDi. |
| `/arabic status` | Show the runtime and saved setting. |
| `/arabic doctor` | Check Pi/Node/Unicode and report terminal signals; show an Arabic sample to judge the font visually. |

Preferences are saved only when you change the mode, in `pi-arabic.json` inside the selected Pi profile. Restart `pi-arabic` to apply a change. A valid `PI_TUI_BIDI` value overrides the file (`visual`, `native`, `auto`, or `off`; `/arabic on` stores `visual`). If text is processed twice, try `/arabic native`. If it is still disconnected or backwards, try `/arabic on`. Do not change model, provider, system prompt, or locale.

## Scope and limitations

- Covers Arabic prompts and streamed output, mixed code/paths/versions, Iraqi Arabic letters and common diacritics, Markdown, logical message copy and fullscreen transcript selection. Original text still goes to the provider, history, tools, and session files.
- The fallback uses one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef ligature compaction. Soft wraps retain base direction, not arbitrary embeddings across rows. RTL order is automatic; layout chrome stays in Pi’s existing grid, so paragraphs are not globally right-aligned.
- Terminal-owned selection in regular mode can copy visual cells. Use Pi’s Copy Last Message or fullscreen transcript selection. Third-party editors that draw or position their own cursors may behave differently. Arabic is the tested language. Persian, Urdu and Hebrew are not declared supported.
- See the [install guide](docs/install.md), [compatibility matrix](docs/compatibility.md), [troubleshooting](docs/troubleshooting.md), [architecture](docs/architecture.md), [security audit](docs/security-audit.md), [security policy](SECURITY.md), and [contributing](CONTRIBUTING.md). [Before](docs/media/before.png) · [Short demo](docs/media/demo.gif).
