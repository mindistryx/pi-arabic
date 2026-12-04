# Architecture decision: companion + isolated runtime

**Beta 2 development:** retain the two packages and the reversible cell map. Runtime-only reading view is an alternative surface, not a third package or terminal protocol: an explicit command passes the current branch’s last assistant text to a static HTML writer. Direction is resolved by the browser per line; fenced code stays LTR. Markdown is displayed as text, never injected as markup. No browser dependency, server, automatic launch or real-time editing. See [font measurements and design trade-offs](typography/report.md).

**Status:** adopted for v1.0.0-beta.1, upstream Pi pinned to commit `867444aa64f64a5dd69efe74a620530fa5fd37ea` (`v1.8.0`).

Pi's public [`extensions.md`](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/docs/extensions.md) and [`tui.md`](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/docs/tui.md) expose commands, editor factories, custom overlays, custom message/entry renderers and tool renderer resolvers. They do **not** expose a supported way to transform built-in streaming assistant Markdown, both frame writers, the logical source map for selection/highlights, or the low-level stdin decoder. Wrapping only an editor cannot fix assistant rendering and can displace other extensions' editors. Rewriting `input`, `context`, provider events, or saved messages would corrupt logical text. Monkey-patching classes, intercepting ANSI stdout, or replacing files in installed Pi are rejected.

## Deployment boundary

`pi-arabic` is a stock-compatible extension for commands and an opt-in, profile-local preference. The isolated runtime adds the missing TUI behavior and supplies a versioned feature marker. Its launcher loads the command extension using `-e` and refuses self-update. The stock extension asks the user to launch the compatible runtime rather than pretending to enable rendering. A mode takes effect on restart to keep saved preferences, existing terminal scrollback, and renderer caches consistent within a process.

`patches/pi-v1.8.0.patch` is the canonical source for the reused rendering changes. `arabic-shaping.ts` selects one-cell forms from Unicode 17 joining data; `bidi-layout.ts` uses bidi-js (Unicode 13 UAX #9 data) and maps graphemes, columns, and logical offsets; `bidi-terminal.ts` carries width, style, hyperlinks and cursor metadata into ordinary Pi frames. `stdin-buffer.ts` reassembles UTF-8 before parsing key escape sequences. The core pipeline is logical text → Markdown/ANSI/wrap → transient visual cell layout → terminal diff. Copy and search use the logically ordered rows. The separate build uses upstream's Node bundle and version-matched assets, not a loader hook.

## Porting

Check the newest stable tag, review advisories, apply or adapt the patch in an isolated checkout, and run both suites and the terminal smoke tests. Compare upstream release data with current live data; use the tagged `pi-ai` npm provider data for offline verification. The build script rejects a different source commit, an unpatched checkout, or a bundle missing the feature marker. A version upgrade must deliberately update the guards, patch, compatibility matrix, and release docs. The input parser fix stands alone and is the smallest suitable upstream submission.

## Long-term upstream route

Prefer native Pi fixes over keeping this fork. An upstream RFC could add an opt-in text-layout service at the frame/line layer with a logical↔visual cell map consumed by the editor, transcript search and selection; a corresponding option on public editor components; and a host capability override. Keep control-sequence handling in core. Do not use third-party code to modify source text. The submission order and test repro are in [upstream-proposal.md](upstream-proposal.md).
