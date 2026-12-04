# Public release verification — 1.0.0-beta.1

Performed after publication, against the **real public npm registry and the public GitHub tag** only (no local archives, no mock registry), in fresh isolated environments on 2026-12-04.

Published artifacts are byte-identical to the archives built by [CI run 47401241455](https://github.com/MindistryX/pi-arabic/actions/runs/47401241455) from tag `v1.0.0-beta.1` (same npm `dist.integrity`; release `SHA256SUMS` matches).

## Windows 11 — Windows Terminal 1.24 + Windows PowerShell

Fresh npm prefix, fresh npm cache, fresh Pi profile; `npm install -g @mindistryx/pi-arabic-runtime@beta` from registry.npmjs.org.

| Check | Result |
| --- | --- |
| Install from public npm; `pi-arabic --version` | 1.0.0-beta.1 installed, Pi 1.8.0 |
| `/arabic status` | `Pi 1.8.0 (Pi Arabic runtime)` — [screenshot](windows-status.png) |
| Arabic typing with diacritics, clipboard paste, Backspace / Right / Delete, Ctrl+J newline, submit | Prompt captured by Pi's `input` event is byte-exact logical text — [typed](windows-typed.png), [edited](windows-edited.png) |
| Request sent to the model provider | Byte-exact logical text (offline fixture provider; no real model or credentials used) |
| Streaming Markdown reply: mixed Arabic/English, Iraqi letters, diacritics, numbers, paths, link, list, table, code | Rendered connected and right-to-left — [mid-stream](windows-streaming.png), [final](windows-reply.png) |
| Resize to a narrow window | [narrow](windows-narrow.png) |
| Copy Last Message → Windows clipboard | Original logical Arabic (no presentation forms) |
| Session persistence | Session `.jsonl` contains the logical prompt and reply; no Arabic presentation forms |
| Existing configuration | A copy of a real Pi `settings.json` (7 packages) loads under `pi-arabic list`; the file is not modified |
| Update `@beta`, roll back `@1.0.0-beta.1`, uninstall | All succeed; `pi-arabic` command removed on uninstall |
| Original Pi installation | `pi --version`, global npm package list, and stock Pi files unchanged |
| Companion on stock Pi | `pi install npm:pi-arabic@beta` and `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1` install, list, and remove cleanly (throwaway profile) |

## Linux — Debian (node:22-bookworm container), real tmux PTY

Script: [`scripts/verify-public-linux.sh`](../../../scripts/verify-public-linux.sh). Log: [linux-public-registry.log](linux-public-registry.log).

- Stock Pi 1.8.0 installed first; `npm install -g @mindistryx/pi-arabic-runtime@beta` adds `pi-arabic` beside it.
- tmux, fullscreen **and** regular modes: `/arabic status`, Arabic typing and editing, multiline submit; prompt, provider request, and saved session byte-exact; streamed reply rendered as shaped visual cells with paths and versions intact; resize.
- Companion from public npm and public GitHub tag: install, list, remove.
- Update, rollback, uninstall; stock Pi files byte-identical before and after.

Note: the first run printed a false "pi-arabic STILL PRESENT" because bash cached the command path; a follow-up clean run confirmed `/usr/local/bin/pi-arabic` is removed by `npm uninstall -g` (npm leaves an empty `@mindistryx` scope folder). The script now runs `hash -r` first.

## Not verified

VS Code integrated terminal, WSL, macOS, SSH, and graphical Linux terminals beyond the tmux PTY. Persian, Urdu, and Hebrew are not declared supported. See [compatibility.md](../../compatibility.md).
