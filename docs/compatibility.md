# Beta 2 compatibility

Runtime: patched Pi 1.8.0, Node 22.19+. Stock Pi plus the optional companion provides diagnostics, not rendering. A passing CI job is not a visual test of an OS terminal.

| Host | Verified scope |
|---|---|
| Windows Terminal 1.24.12741.0 / PowerShell | Real terminal input, grapheme editing, clipboard, streaming, wrapping, resize, logical provider/session text, reading view; regular and fullscreen. See [captures](verification/v1.0.0-beta.2/README.md). |
| VS Code 1.149.0 integrated terminal, Windows | Final archive, portable Microsoft build: regular and fullscreen visual smoke, exact logical input reaching offline provider. Not comprehensive keybinding, clipboard or extension compatibility. [Fullscreen](verification/v1.0.0-beta.2/vscode-fullscreen.png) · [regular](verification/v1.0.0-beta.2/vscode-regular.png). |
| Linux xterm and GTK VTE 0.70.6 | Real graphical PTYs under Xvfb in both screen modes, visual fallback in xterm and native shaping/BiDi in VTE. Minimal image lacks some emoji fonts. |
| Debian / tmux | Public runtime, input and edits, streamed cells, resize, logical request and session in both modes. A pane dump is not proof of font quality. |
| Headless xterm | Geometry, ordering, maps, styles and benchmark frame writes; not GPU paint. |
| macOS Terminal, interactive WSL, SSH | Not verified visually. For an outer terminal known to shape and reorder Arabic, try `PI_TUI_BIDI=native` in the Pi process. |
| Other RTL languages | Persian, Urdu and Hebrew are not advertised as supported. |

The visual backend aligns prose, not every Markdown block or arbitrary extension overlays. Regular terminal-owned selection may copy visual forms. Use Copy Last Message or Pi’s fullscreen transcript selection. Terminal settings and per-glyph fallback are not detectable with certainty. [Font evidence / four-way comparison](typography/report.md) · [Troubleshooting](troubleshooting.md).
