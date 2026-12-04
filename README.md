# Pi Arabic

**Readable Arabic in Pi Coding Agent’s terminal, with the original Unicode preserved.** A free, MIT-licensed project by MindistryX. [اقرأ بالعربي](README.ar.md).

![Pi Arabic rendering a mixed Arabic reply in Windows Terminal](docs/media/after.png)

Pi Arabic has **two independent packages** because stock Pi does not expose a renderer or input-decoder hook:

| Package | What it does |
| --- | --- |
| `pi-arabic` | Normal Pi extension for `/arabic` preferences and diagnostics. It **cannot** turn on full RTL in stock Pi. |
| `@mindistryx/pi-arabic-runtime` | Fully patched, side-by-side CLI, pinned to upstream **Pi 1.8.0**. It includes `/arabic`; do not install the companion in this CLI just to get those commands. |

## Install the release candidate

Requires Node.js **22.19+** and npm. Download or build `mindistryx-pi-arabic-runtime-1.0.0.tgz`, verify its checksum, and run the following from the directory containing it. This works without editing Pi source or installing globally.

```sh
npm install --prefix ./pi-arabic-1.0.0 --ignore-scripts ./mindistryx-pi-arabic-runtime-1.0.0.tgz
node ./pi-arabic-1.0.0/node_modules/@mindistryx/pi-arabic-runtime/launcher.mjs
```

The launcher leaves the current working directory, normal Pi executable, models, settings, extensions, and sessions alone. It uses the same user profile by default; add `--agent-dir ./arabic-test-profile` for a separate profile. Do not keep the install directory inside a project you might delete. To roll back, close the runtime and run your normal `pi`. To uninstall, remove the *dedicated* runtime prefix or run `npm uninstall --prefix ./pi-arabic-1.0.0 @mindistryx/pi-arabic-runtime`. To upgrade, verify the next archive, install to a new prefix, and keep the old one until tested. Stock Pi's self-update is blocked in the runtime.

**Stock Pi companion:** extract the `pi-arabic-1.0.0.tgz` tarball and run `pi install ./package` from the directory containing the extracted `package/`, then `/arabic doctor`. Use `pi remove ./package` from the same directory to undo. This is only for users who want diagnostics in stock Pi. No public registry or repository has been published yet; public URLs are intentionally not presented as working install endpoints.

## Commands

| Command | Effect |
| --- | --- |
| `/arabic on` | Force Pi visual rendering on the next launch. |
| `/arabic off` | Disable Pi's visual renderer; the host may still display RTL. |
| `/arabic auto` | Default: use the fallback unless there is a direct native VTE signal. |
| `/arabic native` | Send logical text to a terminal that already does shaping and BiDi. |
| `/arabic status` | Show the runtime and saved setting. |
| `/arabic doctor` | Check Pi/Node/Unicode and report terminal signals; show an Arabic sample to judge the font visually. |

Preferences are saved only on request, in `pi-arabic.json` inside the selected Pi profile. Restart `pi-arabic` to apply a change; a valid `PI_TUI_BIDI` environment override wins. If text is processed twice, try `/arabic native`. If it is still disconnected or backwards, try `/arabic on`. Do not change model, provider, system prompt, or locale.

## Scope and limitations

- Covers Arabic prompts and streamed output, mixed code/paths/versions, Iraqi Arabic letters and common diacritics, Markdown, logical message copy and fullscreen transcript selection. Original text still goes to the provider, history, tools, and session files.
- The fallback uses one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef ligature compaction. Soft wraps retain base direction, not arbitrary embeddings across rows. RTL order is automatic; layout chrome stays in Pi’s existing grid, so paragraphs are not globally right-aligned.
- Terminal-owned selection in regular mode can copy visual cells. Use Pi’s Copy Last Message or fullscreen transcript selection. Third-party editors that draw or position their own cursors may behave differently. Arabic is the tested language. Persian, Urdu and Hebrew are not declared supported.
- See the [compatibility matrix](docs/compatibility.md), [architecture](docs/architecture.md), [troubleshooting](docs/troubleshooting.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md). [Before](docs/media/before.png) · [Short demo](docs/media/demo.gif).
