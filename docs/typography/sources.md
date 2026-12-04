# Typography sources

Research note for pi-arabic. Written 2026-12-05 from public primary pages and from source files fetched at the revisions named below. No repository other than this file was modified. No installer, patcher, or upstream test suite was run. No release binary was downloaded or compared with source.

This is not a claim that any terminal build on a particular machine matches `main`. Product versions move independently of the commits cited here.

## How to read this note

**Direct evidence** is a sentence, signature, or diff that the cited page actually contains.

**Hypothesis** is an inference from that evidence. It is not a measurement of glyphs on a screen.

pi-arabic’s own renderer, as described in [architecture.md](../architecture.md) and [upstream-proposal.md](../upstream-proposal.md), is the local baseline. It keeps logical text, chooses one terminal cell per Arabic letter from Unicode 17 joining data, and orders a line with bidi-js. That path is not HarfBuzz, DirectWrite, or Windows Terminal.

## Source notes

### Windows Terminal issue 538

[microsoft/terminal#538](https://github.com/microsoft/terminal/issues/538) is open. It was opened 2019-05-07 and the issue page reported an update on 2026-08-28. Labels include `Issue-Feature`, `Help Wanted`, `Area-Rendering`, and `Product-Terminal`. The repository [microsoft/terminal](https://github.com/microsoft/terminal) is MIT-licensed. Its GitHub metadata in this session reported a push on 2026-12-04.

Direct evidence from maintainers:

- On 2023-05-03, [zadjii-msft](https://github.com/microsoft/terminal/issues/538#issuecomment-1533053699) wrote that terminal RTL is unsolved by the emulator alone and quoted Egmont Koblinger: the emulator and the application inside it share responsibility for BiDi. The comment does not include a URL for the essay it quotes. This note does not attribute that paragraph to a specific external document beyond that comment.
- On 2024-09-25, [Dustin Howett on issue 17904](https://github.com/microsoft/terminal/issues/17904#issuecomment-2375434180) wrote that issue 538 tracks actually supporting RTL, and that RTL support has not been officially declared for the old or the new renderer.
- On 2024-09-11 and again on 2024-09-26, [Leonard Hecker](https://github.com/microsoft/terminal/issues/17904#issuecomment-2376647485) wrote that Arabic left-to-right rendering in Atlas was intentional because `vim -A` and similar programs expect a terminal that does not support RTL.
- On 2025-05-07, in [issue 18873](https://github.com/microsoft/terminal/issues/18873), Dustin Howett pointed back to the 2023 comment above and wrote that fixing rendering for applications that write logical order broke applications that write in physical order. That issue was closed as a duplicate of 538. The version named in the report is Windows Terminal 1.21.2911.0. This note did not reproduce that build.
- A 2026-03-20 comment by Leonard Hecker on issue 538, as returned in search of that issue, says RTL analysis still has to be added to AtlasEngine and points at [`IDWriteTextAnalyzer::AnalyzeBidi`](https://learn.microsoft.com/en-us/windows/win32/api/dwrite/nf-dwrite-idwritetextanalyzer-analyzebidi) and [UAX #9](https://www.unicode.org/reports/tr9/). The comment invites a pull request and says the issue is not the team’s current top priority.

Two pull requests against `main` were still unmerged in this session:

- [PR 20377](https://github.com/microsoft/terminal/pull/20377), draft, `merged: false`, last updated 2026-06-30. Its body limits the change to rendering inside AtlasEngine and lists cursor, selection, copy, wrapping, and paragraph direction as out of scope.
- [PR 20410](https://github.com/microsoft/terminal/pull/20410), open, `merged: false`, `mergeable_state: dirty`, last updated 2026-07-13. Its body describes an experimental setting, DirectWrite BiDi levels, and selection mapping back to logical cells. It is not a release.

Those pull requests are proposals. They are not the Atlas engine described in the next section.

### Current Atlas engine

The last commit the GitHub commits API reported for `src/renderer/atlas/AtlasEngine.cpp` is [`fda72a070905570cd44e022658c7b9d1ee89322a`](https://github.com/microsoft/terminal/commit/fda72a070905570cd44e022658c7b9d1ee89322a) (Leonard Hecker, 2026-09-26). That commit message is about `Present` and frame latency, not about shaping. The line citations below were read from the raw file at that revision.

Direct evidence in that file:

- Complex runs go through `AnalyzeScript`, then `IDWriteTextAnalyzer::GetGlyphs`, then `GetGlyphPlacements`. Both shaping calls pass `isRightToLeft` as `0`. See [`AtlasEngine.cpp` lines 1046–1139](https://github.com/microsoft/terminal/blob/fda72a070905570cd44e022658c7b9d1ee89322a/src/renderer/atlas/AtlasEngine.cpp#L1046-L1139).
- Microsoft’s [`GetGlyphs` documentation](https://learn.microsoft.com/en-us/windows/win32/api/dwrite/nf-dwrite-idwritetextanalyzer-getglyphs) says `isRightToLeft` is a Boolean that is true for right-to-left text. The call site passes false.
- After placements, the engine sums glyph advances in a cluster and adds the difference to the last glyph so the cluster’s advance equals `(col2 - col1) * cellSize.x`. See [lines 1167–1173](https://github.com/microsoft/terminal/blob/fda72a070905570cd44e022658c7b9d1ee89322a/src/renderer/atlas/AtlasEngine.cpp#L1167-L1173). A ligature therefore still occupies the terminal columns of its source characters. The grid wins over the font’s advance widths.
- If font features are empty, `GetTextComplexity` can take a simple path that stores one glyph index per code unit and sets the advance from column width, without `GetGlyphs`. Text that DirectWrite reports as complex uses `_mapComplex`. See [lines 918–946](https://github.com/microsoft/terminal/blob/fda72a070905570cd44e022658c7b9d1ee89322a/src/renderer/atlas/AtlasEngine.cpp#L918-L946).
- Font choice uses `IDWriteFontFallback::MapCharacters` (or `fontFallback1` when font axes are present). If mapping yields no font face, the row gets a replacement glyph. See [lines 998–1016](https://github.com/microsoft/terminal/blob/fda72a070905570cd44e022658c7b9d1ee89322a/src/renderer/atlas/AtlasEngine.cpp#L998-L1016) and `_mapReplacementCharacter` below that.
- In the same revision, [`DWriteTextAnalysis.cpp`](https://github.com/microsoft/terminal/blob/fda72a070905570cd44e022658c7b9d1ee89322a/src/renderer/atlas/DWriteTextAnalysis.cpp) `GetParagraphReadingDirection` returns `DWRITE_READING_DIRECTION_LEFT_TO_RIGHT` (lines 86–88). `SetBidiLevel` returns `E_NOTIMPL` (lines 169–171). `AnalyzeBidi` does not appear in `AtlasEngine.cpp` at this revision.

Hypothesis, not a screenshot: passing `isRightToLeft` false while also forcing cluster width to the cell grid is why logical Arabic can be drawn in stored order, with joining that does not match a normal RTL OpenType run, and why a lam–alef ligature cannot collapse to one cell. HarfBuzz’s own buffer comment, read from [`hb-buffer.cc` on `main`](https://github.com/harfbuzz/harfbuzz/blob/main/src/hb-buffer.cc) on this date, says that reversing RTL text and then shaping left-to-right is not the same as shaping logical text with RTL direction. That sentence is about HarfBuzz, not a DirectWrite guarantee. Leonard Hecker’s 2024 comments are the maintainer statement that the missing RTL reorder is intentional.

This research did not paint a frame, so it does not claim a particular joining form for a particular font.

### AmirAliManzar/WindowsTerminal-RTL

[AmirAliManzar/WindowsTerminal-RTL](https://github.com/AmirAliManzar/WindowsTerminal-RTL) at commit [`429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/commit/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf). GitHub metadata: created 2026-10-02, last push 2026-10-12, `updated_at` 2026-12-04, license MIT, `fork: false`, repository size 522 KB, default branch `main`. The latest release found was [v0.0.14](https://github.com/AmirAliManzar/WindowsTerminal-RTL/releases/tag/v0.0.14) on 2026-10-12. One issue was open. This research did not verify that release assets are signed, reproducible, or byte-identical to this commit.

The repository is not a copy of Windows Terminal. The RTL change that is actually in git is:

- [`patch/windowsterminal-rtl.patch`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/blob/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf/patch/windowsterminal-rtl.patch) (blob `975e3477114d6f31c2a65abd12166bd3c1595fe4`)
- replacement copies under `patch/`, including `AtlasEngine.cpp`, `AtlasEngine.h`, `DWriteTextAnalysis.cpp`, `DWriteTextAnalysis.h`, and `common.h`
- [`REQUIRED_VERSION`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/blob/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf/REQUIRED_VERSION), whose contents are `1.25.2733.0`
- [`UPSTREAM_REF`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/blob/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf/UPSTREAM_REF), whose contents are `643609c3f9e022c9fb44366a43f5ebb8567f9722`

A request for that object on `microsoft/terminal` returned HTTP 422. This note therefore does not claim that hash is still an ancestor of `microsoft/terminal` `main`. The patch’s `index` line for `AtlasEngine.cpp` is blob `727f01012`. Independently, the later upstream revision `fda72a07` still has `isRightToLeft` 0 and `SetBidiLevel` returning `E_NOTIMPL`, which is the behavior the patch edits.

Direct evidence in the patch, which touches only Atlas renderer files:

- It calls `AnalyzeBidi` before `AnalyzeScript`. The patch comment says `AnalyzeScript` alone does not produce BiDi levels. That empirical sentence is the author’s; it was not re-run here.
- It stores `SetBidiLevel` results. Upstream at `fda72a07` returns `E_NOTIMPL` from that method.
- `BidiUnicodeWordOrder` is `true`. For an odd resolved level, `GetGlyphs` and `GetGlyphPlacements` are then called with `isRightToLeft` true. The patch then reverses clusters in the manner it describes as UAX #9 rule L2, and records `columnToVisual`.
- Cursor drawing uses that map when `hasBidi` is set. The patch comment says the application still addresses cells logically.
- Selection and search highlights live in color planes indexed by column. The patch permutes those planes into visual columns. The diff does not include the text buffer or the clipboard path.
- The patch’s own comment says each cluster’s advance was already forced to `(colEnd - colBeg) * cellSize.x`. It keeps the grid snap. It does not let a ligature change the number of terminal columns.
- `GetParagraphReadingDirection` is changed from a hard-coded left-to-right return to a scan named, in a comment, as UBA rules P2 and P3. The code that follows is a `wchar_t` range test, not a read of Unicode `Bidi_Class`, and it does not combine surrogate pairs. The comment and the implementation are both in the patch. Matching the full P2/P3 rules is not established by the ranges alone.
- A comment in the patch names upstream pull request 20156. A search in this session did not retrieve that pull request. The observation attributed to it stays the patch author’s claim.

The installer side is [`patcher/src/main.rs`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/blob/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf/patcher/src/main.rs) and [`scripts/patch-wt.ps1`](https://github.com/AmirAliManzar/WindowsTerminal-RTL/blob/429e82ca5e1a5e338c0ee1199ab5ff0083bfa5cf/scripts/patch-wt.ps1), both at the same commit. Direct evidence:

- The Rust wrapper requests elevation and writes the bundled script to a temp directory. It passes `-RequiredVersion` from `REQUIRED_VERSION`.
- The script’s comment says `C:\Program Files\WindowsApps` is owned by TrustedInstaller. The script takes ownership of target files and copies replacement DLLs over the installed package, after copying the old files to a backup. `-Revert` copies the backup back.
- Without `-LocalDir`, the script throws and tells the user to download a release and pass that folder. It does not, in this revision, download the DLLs itself. The Rust comment that describes `-LocalDir` as an alternative to downloading is broader than the script it embeds.
- The version check refuses a Store package whose version is not `1.25.2733.0` unless `-Force` is set. The script says the renderer has no stable ABI across versions. `-PackageDir` skips that check.

Maintenance caveat: last push 2026-10-12, version 0.0.14, one pinned terminal version, and a patch that has to be rebased whenever Atlas moves. Security caveat: applying it means trusting prebuilt DLLs and an elevated rewrite of a Store package. This note did not audit those binaries.

### Cascadia Code

[microsoft/cascadia-code](https://github.com/microsoft/cascadia-code). GitHub’s license field is `NOASSERTION`. The [LICENSE](https://github.com/microsoft/cascadia-code/blob/main/LICENSE) text is the SIL Open Font License 1.1, with reserved font name Cascadia Code. A modified font may not use that reserved name. The font may be bundled with software. It may not be sold by itself. Derivatives stay under OFL 1.1.

[Release v2106.17](https://github.com/microsoft/cascadia-code/releases/tag/v2106.17) (2021-07-13) says Arabic and Urdu were added, designed by Mohamad Dakak, and that Cascadia Code has additional Arabic ligatures while Cascadia Mono has a normal Arabic version. [PR 511](https://github.com/microsoft/cascadia-code/pull/511) is the merged change. The release points at `doc/Arabic_KeyFeatures.pdf`. This note did not open that PDF.

[Release v2407.24](https://github.com/microsoft/cascadia-code/releases/tag/v2407.24) (2024-11-27) is the latest release the GitHub releases page returned. Its note says hinting on some Arabic glyphs was fixed. The repository is not archived. Metadata reported `pushed_at` 2025-03-06 and `updated_at` 2026-12-04. The latest published release is still November 2024.

A font supplies glyphs and OpenType lookups. It does not run UAX #9, and it does not override Atlas passing `isRightToLeft` 0 or snapping cluster advances to cells. Cascadia Code’s extra Arabic ligatures are used only if the shaper applies those features. Cascadia Mono is the cut the project itself describes as the one without that ligature behavior.

### HarfBuzz

[HarfBuzz 15.2.0](https://github.com/harfbuzz/harfbuzz/releases/tag/15.2.0) was published 2026-11-19 by Behdad Esfahbod. The [COPYING](https://github.com/harfbuzz/harfbuzz/blob/15.2.0/COPYING) file at that tag is the “Old MIT” license: use, copy, modify, and distribute, keep the notice, no warranty, and no obligation to provide maintenance. The same file says some parts use different licenses and points at `COPYING` files in subdirectories. A fetch of `COPYING.unicode` at tag `15.2.0` returned 404, so this note does not describe a separate Unicode-data grant at that tag.

The [user manual](https://harfbuzz.github.io/what-harfbuzz-doesnt-do.html), fetched 2026-12-05, says HarfBuzz shapes one run on one line. It does not perform the bidirectional algorithm, line breaking, hyphenation, or justification. The caller segments mixed-direction text and sets direction per buffer. The manual names ICU and FriBidi as libraries that can do the reordering. The manual URL is not pinned to 15.2.0.

HarfBuzz is a C/C++ library. Putting it inside the Node process pi-arabic ships would be a native addon or a WASM build, plus a font, plus a separate BiDi step. This note has no benchmark of that cost.

### bidi-js

[lojjic/bidi-js](https://github.com/lojjic/bidi-js) 1.1.0 is commit [`f7826ac23bf365552bf2ac3dd51296e5f3e72970`](https://github.com/lojjic/bidi-js/commit/f7826ac23bf365552bf2ac3dd51296e5f3e72970) (2026-09-06, message `1.1.0`). The preceding commit message is `npm audit`. An earlier commit on the same day range adds hand-written TypeScript declarations. The next commit, `953d75cb`, is `npm pkg fix`. None of those messages say the Unicode data moved.

The README on `main`, fetched 2026-12-05, still says the library implements the Unicode Bidirectional Algorithm version 13.0.0 and claims conformance to UAX9-C1 by running the supplied conformance tests. [package.json at the 1.1.0 commit](https://github.com/lojjic/bidi-js/blob/f7826ac23bf365552bf2ac3dd51296e5f3e72970/package.json) is MIT and depends on `require-from-string` `^2.0.2`. The type-definition commit says the build wraps the module in a stringified IIFE. That is a packaging fact about the library, not a statement that it evaluates terminal input.

Current UAX #9 is Unicode 18.0.0, revision 52 (below). bidi-js 1.1.0’s own README still names Unicode 13.0.0. pi-arabic’s architecture note already records that vintage.

[Issue 9](https://github.com/lojjic/bidi-js/issues/9) is open. The maintainer’s 2024-07-22 comment says the implementation walks JavaScript string indices rather than Unicode code points, which breaks surrogate pairs. [PR 13](https://github.com/lojjic/bidi-js/pull/13) is open, unmerged, and last updated 2025-05-07. Its author describes it as an AI-assisted attempt and says they could not independently confirm the new tests. It is not a fix to depend on.

The library reorders. It does not shape glyphs.

### FriBidi

[GNU FriBidi](https://github.com/fribidi/fribidi) is a C implementation of the Unicode Bidirectional Algorithm. The README says it is LGPL 2.1 or any later version, and it mentions a separate commercial-license contact. [v1.0.17](https://github.com/fribidi/fribidi/releases/tag/v1.0.17) (2026-09-20) says the character database was updated to Unicode 18.0.0 and that several quadratic cases were removed. [v1.0.18](https://github.com/fribidi/fribidi/releases/tag/v1.0.18) (2026-10-29) is the latest release found. Its notes are security and conformance fixes, including an out-of-bounds write in `fribidi_remove_bidi_marks` and changes that can alter output for unusual input. Those notes do not say the Unicode 18 data from 1.0.17 was reverted.

[FriBidi’s Arabic API](https://github.com/fribidi/fribidi/blob/v1.0.18/lib/fribidi-arabic.h) **can** produce contextual presentation forms and mandatory ligatures. That is character-level shaping, not OpenType glyph placement or font-specific GPOS. Linking it into a proprietary or differently licensed Node binary is a license decision this note does not make. LGPL 2.1 is not a drop-in equivalent of the MIT license already used for bidi-js.

### W3C ALREQ

[Arabic & Persian Layout Requirements](https://www.w3.org/TR/alreq/) is a W3C Group Draft Note dated 02 October 2025. The status section says group draft notes are not endorsed by W3C or its Members, and that the document may be updated or obsoleted. It says it is inappropriate to cite it as anything other than work in progress. Its scope statement is Standard Arabic and Persian for the Web and ebooks, not terminal cells.

Useful requirements that the note does state:

- Arabic letters are stored semantically. Joining form is a rendering decision. Isolated, initial, medial, and final forms are the four positional shapes. ZWNJ (U+200C) and ZWJ (U+200D) are the controls for forcing a break or a join. Tatweel (U+0640) also causes joining and has a visible width. The note recommends ZWJ rather than tatweel when the only goal is joining control.
- Lam–alef is treated as a required ligature in almost all Arabic writing styles, including alef variants, and diacritics do not cancel it.
- More than one diacritic can follow one base, and all of them should stay attached to that base. Fonts may position them differently, including the relative order of kasra and shadda.
- Justification can use elongation and alternate joins, not only spaces. The note says applications need sophisticated algorithms for that, and that ligatures do not cover every joining context.

Those are layout requirements for a real shaper and a proportional line. A one-cell terminal grid can approximate joining and order. It cannot satisfy the justification and mark-position parts.

### UAX #9 and UAX #29

[UAX #9, revision 52](https://www.unicode.org/reports/tr9/tr9-52.html) is Unicode 18.0.0, dated 2026-09-01. The previous revision, [tr9-51](https://www.unicode.org/reports/tr9/tr9-51.html), is Unicode 17.0.0, dated 2025-08-13. The latest-version URL `https://www.unicode.org/reports/tr9/` resolved to revision 52 on this date.

Direct statements used here:

- Memory order is logical order. Display order is a separate step. UAX #9 points at UTR #36 for bidirectional security. This note did not review UTR #36.
- UAX9-C1 requires the basic display algorithm, including P1–P3, X1–X10, W1–W7, N0–N2, I1–I2, and L1–L4, unless a higher-level protocol applies. UAX9-C2 says the only such protocols are HL1–HL6.
- HL1 allows an explicit paragraph level. HL4 allows the algorithm to be applied to segments of structured text. HL5 allows artificial context around an extracted segment. A terminal row that was soft-wrapped out of a paragraph is the sort of fragment HL5 is about. Resolving each row alone is not equivalent to resolving paragraph embedding levels before wrapping. Beta 1 does carry a base-direction marker into some wrapped rows; that is not a full paragraph level map.

[UAX #29, revision 49](https://www.unicode.org/reports/tr29/tr29-49.html) is Unicode 18.0.0, dated 2026-09-01. It defines extended grapheme clusters as the default user-perceived characters for cursor movement, deletion, and selection. It also says grapheme-cluster boundaries are only an approximate guide to cursor placement, because a font may represent two clusters as one glyph. The note’s example is Arabic lam + alef. A terminal cell, a Unicode scalar value, an extended grapheme cluster, and a shaped glyph are four different units. Arrow keys that move by one of them will disagree with a caret drawn on another.

### Unicode presentation forms

The [Arabic script FAQ](https://www.unicode.org/faq/arabic.html) says presentation forms are encoded for compatibility only, are not recommended for regular Arabic text, and are not a guide for building fonts. Positional forms are chosen by contextual analysis at render time.

The [ligature and presentation-form FAQ](https://www.unicode.org/faq/ligature_digraph.html) says those characters exist because older data encoded them, and that using them in a data file is not recommended because it does not guarantee integrity or interoperability.

[Unicode 16, chapter 2](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/) uses Arabic positional forms as the example of compatibility characters that can cause problems in general interchange, because they bake in layout. [Unicode 15, chapter 9](https://www.unicode.org/versions/Unicode15.0.0/ch09.pdf) says the encoded forms in U+FB50..U+FDFF and U+FE70..U+FEFE should not be used in general interchange, and that letters from U+0600..U+06FF should be used instead. That PDF is two major versions behind UAX #9 revision 52. The FAQ and the Unicode 16 chapter agree with it on the interchange rule. This note did not re-check the Unicode 18 core specification PDF.

## Comparison

The five approaches, as they would apply to a Node terminal UI that already stores logical text:

| | A. Presentation forms | B. Fonts | C. Native host | D. Optional shaped backend | E. Separate frontend |
| --- | --- | --- | --- | --- | --- |
| What it is | Emit transient contextual characters only, as Beta 1 does; never store them | Install an Arabic monospace face and leave the text logical | Send logical text; the terminal shapes and orders | Shape and paint positioned glyphs on a graphical surface. ANSI alone cannot transmit the result | Draw in another program, or patch the terminal |
| Quality | Positional forms only, and only for letters that have a compatibility character. Misses font-specific marks, language forms, and most justification. A host that also shapes can reshape those characters. | Glyphs and lookups become available. Order and whether lookups run stay with the shaper. Cascadia Code’s extra Arabic ligatures need a shaper that applies them. | As good as that host. Current Atlas shapes with `isRightToLeft` 0 and snaps width to cells. Official RTL support is still issue 538. Some other terminals do reorder. | Can select real glyphs and a reversible order. Inside a cell grid, lam–alef still cannot shrink the line. Proportional justification stays out of reach. | A patched Atlas, as in WindowsTerminal-RTL, can reorder and request RTL placements while keeping cell advances. A GUI can leave the grid. Neither was measured here. |
| Feasibility for pi-arabic | Already shipped at the display boundary. Requires reversible offsets but no storage change. | User installs a font. No pi-arabic code required. Does not fix order on current Atlas. | Already the `/arabic native` mode. Correct only after the host is known to shape and reorder. | A real backend means HarfBuzz or DirectWrite, a font, and a BiDi pass, wired to the existing cell map. Larger than the current joining table. | pi-arabic would stop being the renderer, or users would replace Windows Terminal. Out of scope for the Node UI. |
| Portability | The characters exist everywhere. Their appearance depends on the font, and a second shaper may change them again. | The font file is portable. DirectWrite fallback is Windows-only. Linux and macOS use other stacks. | Depends on the outer terminal, SSH, and tmux. pi-arabic already documents that auto-detection is not a glyph probe. | HarfBuzz is portable C/C++. DirectWrite is Windows-only. bidi-js is portable and stale. FriBidi is portable and LGPL. | WindowsTerminal-RTL is Windows, one terminal version, Store or a portable build. It does not help Linux or macOS. |
| Performance | Cheap character substitution. | No extra CPU in the app. Fallback through DirectWrite is what Atlas itself comments on as slow. | The host pays the shaping cost. | Shaping every dirty row is the normal cost of a text stack. No number is claimed here. The current one-cell table is smaller than HarfBuzz. | A patched terminal shapes in-process, on the GPU path Atlas already uses. A second frontend is a separate product. |
| Cursor | Beta 1 maps one visual cell back to its logical cluster. A merged ligature would need additional caret rules. | Unchanged. The caret is still the host’s cell caret. | On current Atlas the caret stays in logical cells, which is what Hecker preserved for `vim -A`. A host that reorders needs a logical/visual map or the caret lands on the wrong cell. WindowsTerminal-RTL’s patch draws the caret through `columnToVisual` and does not show an input-handler change. | Needs the same map pi-arabic already keeps for its visual path. UAX #29 says a lam–alef ligature is two grapheme clusters and one glyph, so a cell cursor and a user-perceived cursor still differ. | The patch maps paint and highlight columns. It does not, in the files it changes, redefine arrow-key order inside the application. |
| Clipboard | Copying the screen copies compatibility characters. The Unicode FAQ says that does not guarantee round-trip integrity. Search then fails on the logical word. | Logical text stays logical if the buffer is logical. | Current Atlas does not rewrite the buffer as part of shaping. Copying the buffer should stay logical. Copying painted cells is a different path. This note did not trace the clipboard function. | Can keep the logical string for Pi’s copy command, which is what the runtime already does. Terminal-native selection can still copy painted cells. | The RTL patch permutes highlight planes and does not show a clipboard change. Treat screen-copy behavior as untested. |
| Install | None beyond the app. | The user installs a font and selects it. Cascadia ships with Windows Terminal, which does not by itself prove the face in use has Arabic. | None in the app. The user needs a host that actually does the work. | Native addon or WASM, plus a font, plus packaging. | Elevated rewrite of a Store install, or a separate portable terminal, pinned to version 1.25.2733.0 in the sources read here. |
| Maintenance | Every new letter and every ZWJ/ZWNJ case becomes a private table, drifting from Unicode. | Font releases are independent. Cascadia’s latest release is 2024-11-27. | Blocked on terminal authors. Issue 538 has been open since 2019. Unmerged PRs 20377 and 20410 are not a schedule. | Have to track Unicode, the shaper, and the cell map. bidi-js is one maintainer and still documents Unicode 13. | The patch has to be rebuilt for each Atlas change. Last push 2026-10-12. Upstream can change `SetBidiLevel` or cluster order and invalidate the reversal the patch comments on. |
| Security | External screen copies can contain compatibility characters; the application must keep logs and Pi copy operations logical. UAX #9 points at UTR #36 for BiDi spoofing. | A font is code that the text stack executes. This note did not audit Cascadia. | Trust stays with the terminal the user already runs. | A native shaper parses fonts. HarfBuzz 15.2.0’s notes include crash fixes for malformed fonts. Shipping that parser widens the attack surface versus a joining table. | The patcher elevates, takes ownership of Store files, and replaces DLLs. `-Force` allows a version mismatch the script itself says can break the install. Trust includes the prebuilt DLLs. |
| Licensing | Unicode data, if a table is derived from it, stays under the Unicode license. The characters themselves are not a library. | OFL 1.1 for Cascadia, reserved name Cascadia Code. Documents created with the font are not OFL. | Windows Terminal is MIT. Using it does not relicense pi-arabic. | HarfBuzz 15.2.0 is Old MIT, with per-directory exceptions. bidi-js is MIT plus `require-from-string`. FriBidi is LGPL-2.1-or-later. DirectWrite is an OS API, not a vendored library. | The fork’s repo is MIT. Its README says the binaries are modified Windows Terminal and remain under that license. Replacing Store files is a distribution question this note does not settle. |

## Recommendation

For this codebase, keep logical text in the session, the model, and Copy Last Message.

Use the host when the host is known to shape and reorder. That is `/arabic native`. On the Atlas revision cited above, sending logical text is necessary and not sufficient: the engine shapes complex runs, forces left-to-right shaping, snaps clusters to the grid, and does not implement `SetBidiLevel`. Issue 538 is still the tracker for official RTL, and the two BiDi pull requests were unmerged.

Keep an app-side visual fallback for hosts that do not reorder. The fallback that already exists, one cell per letter plus bidi-js, matches the grid constraint that Atlas itself enforces. This fallback already emits presentation forms *only in the visual stream*. Do not store them. Native terminal selection and Pi’s own logical copy are distinct.

Treat a font as a requirement for readable glyphs, not as an ordering fix. Cascadia Mono is the upstream font’s own non-ligature Arabic cut. Cascadia Code’s extra Arabic ligatures do nothing useful while the shaper is asked for left-to-right placements and then stretched back to cell widths.

Do not take WindowsTerminal-RTL as a dependency. It is a young, version-pinned, elevated patch of one Windows terminal, and its source change stops at the renderer. A separate graphical surface, including a local browser reading view, can consume real glyph placements without replacing Windows Terminal. In-process HarfBuzz alone cannot make an ANSI host draw those glyph IDs and offsets. If that work is ever done, the bounds are: shape from logical text, keep a reversible map, keep cell advances unless the UI stops being a terminal grid, update BiDi data past Unicode 13 before calling the result current UAX #9, and make an explicit license choice before linking FriBidi. HarfBuzz does not replace that BiDi step. This note is not that implementation.

## What this pass did not do

- It did not build Windows Terminal, WindowsTerminal-RTL, HarfBuzz, or FriBidi.
- It did not compare a release binary with the cited commits.
- It did not confirm `UPSTREAM_REF` `643609c3f9e022c9fb44366a43f5ebb8567f9722` on `microsoft/terminal`.
- It did not measure frame time, cursor hit-testing, or clipboard bytes.
- It did not read the Cascadia Arabic features PDF, UTR #36, or the Unicode 18 core-spec chapter for Arabic.
- It did not review pull request 20156, which the third-party patch names and which this search did not retrieve.
