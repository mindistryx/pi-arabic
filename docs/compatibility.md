# Compatibility

For the unreleased Beta 2 branch, see [tested hosts, face versions and visual limitations](typography/report.md). The historical release matrix below is for Beta 1; a passing CI job on an OS is not a visual test of its terminal.

Only the exact **Pi 1.8.0** downstream build is released for full rendering. The companion was tested against stock 1.8.0; on stock it only shows diagnostics and saves an explicit preference. The runtime requires Node 22.19+, tested with Node 25 on Windows and Node 26 on Linux. No package lifecycle scripts are needed.

| Host or behavior | Evidence |
| --- | --- |
| Windows Terminal 1.24, Windows PowerShell | Real installed runtime; typed Arabic, edited by grapheme, pasted, submitted multiline, streamed, resized, and copied logical Arabic. Mixed Markdown, links, tables, code and Iraqi glyphs were visually checked. |
| Linux Debian, tmux | Installed archive in a real tmux PTY, regular and fullscreen: text, cursor edits, resize, streamed visual cells, and the provider request and saved session checked. A pane capture is not graphical font verification. |
| xterm.js (headless) | Main and alternate screen geometry, graphemes, style, hyperlinks, fallback width, RTL copy, resize, incremental Markdown. |
| VS Code integrated terminal | Not verified visually: isolated VS Code startup was blocked by its updater in the available Windows environment. xterm.js coverage is a proxy only. |
| WSL | Untested on a user distribution; Docker's Linux PTY is not WSL interactive validation. |
| macOS / SSH / graphical Linux | Untested. For an outer terminal with native shaping/BiDi under SSH or tmux, set `PI_TUI_BIDI=native` in the Pi process environment. Auto-detection is heuristic, not a glyph probe. |
| Other RTL languages | Persian, Urdu and Hebrew are not advertised as supported. Mixed Hebrew appears in Unicode test vectors only. |
| Extensibility | Official package manager and deterministic provider exercised; no settings migration, editor replacement, or provider changes in the extension. Third-party themes/editors/skills are not individually certified. |

## Visual checks

1. Open both screen modes. Paste `السَّلَامُ عَلَيْكُمْ` and use Backspace, Right, Delete, then `Ctrl+J`. Continue with `المسار هو /src/components/terminal.ts`.
2. Stream a reply with `گول لي شنو المشكلة وشلون نحلها؟`, `v1.2.0`, emoji, a hyperlink, table, and fenced code. Narrow the terminal and check that there is no lost text. Native terminal selection may copy presentation glyphs, so compare Pi's Copy Last Message instead.
3. Compare `/arabic off` after restarting to `/arabic on` after restarting. If the host already does full BiDi and shaping, `/arabic native` must not double-reorder. Do not infer this from a font name.

The visual fallback is not full OpenType shaping and cannot provide arbitrary paragraph embeddings across soft-wrapped rows, global right alignment, or a dual-affinity cursor. Fullscreen transcript selection maps back to original graphemes; terminal-native selection and arbitrary extension overlays carry no portable logical copy guarantee.
