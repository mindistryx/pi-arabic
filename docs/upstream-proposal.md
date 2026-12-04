# Discussion draft for Pi maintainers

This is a discussion draft, not a pull request, and it has not been opened upstream. We will open a pull request only after a Pi maintainer approves (`lgtm`), per Pi’s CONTRIBUTING.md.

Runtime base: Pi 1.8.0, commit `867444aa64f64a5dd69efe74a620530fa5fd37ea`. The downstream diff is `patches/pi-v1.8.0.patch`. Reproduce the rendering bugs on stock Pi with the synthetic lines below. Captures: [before](media/before.png), [after](media/after.png).

## Arabic and RTL rendering in stock Pi

Stock Pi emits Arabic in logical order and does not contextually shape letters. In Windows Terminal or xterm.js, `المسار هو /src/components/terminal.ts` shows disconnected letters in the wrong order.

Arrow keys follow logical order. Right at the end of `السَّلَامُ عَلَيْكُمْ` does not move the way a reader expects.

Soft-wrapped rows lose direction. While a reply streams, a letter that was drawn isolated is not reshaped when the next letter arrives.

## Fragmented UTF-8 input in StdinBuffer

`packages/tui/src/stdin-buffer.ts` handles raw bytes before they are one Unicode string:

- A single high byte is treated as a legacy Alt key (`ESC` plus that byte minus 128).
- An astral character is split into UTF-16 halves and parsed as two keys.
- After a bracketed paste, a partial UTF-8 sequence is not held for the following read.

Arabic and emoji are both affected. The patched test retains an incomplete UTF-8 key after a bracketed paste and another key.

## Fixes in the Pi Arabic runtime

The runtime is a side-by-side `pi-arabic` command. It does not replace `pi`.

Input: `StdinBuffer` runs raw bytes through a streaming UTF-8 `StringDecoder` before key parsing, takes one code point per printable key (including astral characters), and finishes a bracketed paste by parsing leftover text without treating it as fresh bytes. An incomplete UTF-8 sequence waits for the next chunk.

Rendering stays off the stored string. Providers, tools, history, search, and message copy still see logical text. After Markdown, ANSI, and wrap, a transient layout shapes Arabic to one cell per letter from Unicode 17 joining data (`arabic-shaping.ts`) and orders the line with bidi-js, Unicode 13 UAX #9 (`bidi-layout.ts`). Width, style, hyperlinks, and the cursor stay on those cells (`bidi-terminal.ts`). Soft-wrapped rows keep the paragraph’s first-strong direction. A bounded row cache recomputes shaping when streaming extends a word. Logical strings are not rewritten as presentation forms.

`/arabic on` selects that visual path (`visual`). `/arabic native` sends logical text when the terminal already shapes and orders Arabic. The mode applies on the next launch.

## Tests and evidence

- Unicode: a 10-vector subset of Unicode 13.0 `BidiCharacterTest` (`test/fixtures/BidiCharacterTest-13-subset.txt`) checks paragraph direction and logical-to-visual indexes through `layoutBidi`. A further case checks that Iraqi gaf plus a diacritic (`گَ` in `گَول v1.2.0`) changes the visual cell and keeps the original grapheme. This is a subset, not the full UCD file.
- Input: the patched `stdin-buffer` tests cover Arabic, emoji, and a partial UTF-8 key after a bracketed paste.
- xterm.js headless: main and alternate screens, including geometry, graphemes, style, hyperlinks, fallback width, RTL copy, resize, and incremental Markdown. See [compatibility.md](compatibility.md).
- Interactive: Windows Terminal 1.24 with Windows PowerShell, and Linux (Debian) in tmux, regular and fullscreen, narrow and wide layouts. A tmux pane capture is not graphical font verification.
- Not evidence for those hosts: the VS Code integrated terminal (startup was blocked), WSL, macOS, SSH, and graphical Linux terminals other than via tmux capture. Persian, Urdu, and Hebrew are not declared supported. Mixed Hebrew appears in the Unicode vectors only.

## Why an extension cannot do this

Pi’s public extension surface at v1.8.0 (`extensions.md`, `tui.md`) offers commands, editor factories, overlays, and custom message, entry, and tool renderers. It has no hook for:

- built-in assistant Markdown rendering
- either frame writer
- the logical source map used by selection and search
- stdin decoding

Wrapping only an editor does not fix assistant text and can displace another extension’s editor. Rewriting input, context, or saved messages would damage logical text. Monkey-patching classes, intercepting ANSI, or editing an installed Pi tree are not proposed.

## What should go upstream

1. First, the standalone `StdinBuffer` UTF-8 fix: `packages/tui/src/stdin-buffer.ts` and `packages/tui/test/stdin-buffer.test.ts`. It does not depend on Arabic rendering.
2. Plus the `ws` 8.23.1 security bump. Stock Pi 1.8.0’s install lock pins `ws` 8.21.0 (GHSA-37g9-w4hg-h9qr / CVE-2026-140009). The runtime overrides `ws` to 8.23.1 the same way upstream overrides protobufjs. Notes: [security-audit.md](security-audit.md). Stock 1.8.0 is still affected.
3. Then an opt-in line-layout / BiDi service, discussed as an RFC rather than landed with the input fix. It would return visual cells and a reversible logical map before cursor extraction, differencing, and overlay slicing. Paragraph direction belongs ahead of wrapping. Search and copy stay on logical text. Terminal-native shaping remains available, and anything that cannot compose with it stays opt-in. The runtime’s feature marker is not proposed as a public API.

We will open a pull request only after a Pi maintainer approves (`lgtm`), per Pi’s CONTRIBUTING.md. Please do not treat this file as that pull request.
