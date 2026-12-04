# Layout QA fixtures

These files exercise Arabic layout. They do not change the renderer. Nothing here is a user session, a secret, or a Unicode conformance claim except the vendored UCD file used by `unicode-layout.mjs`.

## Authored corpus

`corpus-arabic.json` is a synthetic set of more than 100 distinct Arabic and mixed strings. Categories cover greetings, Iraqi letters (گ چ پ ڤ), shadda, lam-alef variants (لا لأ لإ لآ), paths, emoji, paragraphs, code spans, tables, explicit isolates, ZWJ/ZWNJ, stream steps, and resize widths.

`stream-transition` samples carry `steps`. The last step is the full `text`. Earlier steps are ordered states: most grow by prefix, and one corrects a word (`سلام` then `السلام…`) so a streaming shaper can be checked when the last letter changes.

`resize` samples carry `widths` in terminal columns.

```sh
node --test test/corpus-arabic.test.mjs
node scripts/bench-typography.mjs
```

The corpus is not input to the UAX #9 comparison. Adding a sample means a new `id`, a new `text`, and a category from the list above.

## Unicode 13 bidirectional character test

`bidi-js` 1.1.0 documents an implementation of the Unicode Bidirectional Algorithm **13.0.0**. The harness uses that version’s full character test, offline:

| | |
| --- | --- |
| File | `fixtures/BidiCharacterTest-13.0.0.txt` |
| Source | https://www.unicode.org/Public/13.0.0/ucd/BidiCharacterTest.txt |
| License | Unicode License v3 (`../licenses/Unicode-3.0.txt`) |
| SHA-256 | `b0939c352a162034a58e89c792cdcfa5bb4db5d9fe506e36201d5a78744cf714` |
| Size | 6,878,748 bytes |

`fixtures/BidiCharacterTest-13.0.0.sha256` repeats that digest. `unicode-layout.mjs` hashes the fixture before comparing results and does not download it. CI already runs the script after the patch is applied; it does not need network access to Unicode.

The UCD header says the file checks the algorithm through rule L2. It does not score mirroring (L4) or combining-mark display (L3). Expected visual indexes are the file’s field 4, restricted to grapheme starts because the renderer stores one cell per grapheme. Characters the file marks `x` (rule X9) are omitted from that comparison. The stored logical string must still equal the input.

Three UCD lines (`ت1/2`, all paragraph directions) exposed an actual Beta 1 bug: its path heuristic isolated the denominator as a path. Beta 2 leaves the numeric separator with the fraction. The full comparison has **no excluded vectors**.

Contextual forms (Iraqi gaf plus fatha, lam and alef as two cells, shadda) are application joining data, not UAX #9 results.

`fixtures/BidiCharacterTest-13-subset.txt` is the older 10-line excerpt kept so existing docs still point at a file. The conformance run uses the full 13.0.0 file.

```sh
node test/unicode-layout.mjs <patched-pi-checkout>
```

The checkout must already contain `packages/tui/src/bidi-layout.ts` and its dependencies (`npm ci` in that tree). This repository’s `npm test` does not launch that script.

## Benchmark

`scripts/bench-typography.mjs` times compiled `dist/bidi-layout.js` modules (and `dist/bidi-terminal.js` beside them) for English, short Arabic, long Arabic, mixed text, streaming steps, resize widths, and a history pass through the row cache. It reports wall time, CPU user/system, and process RSS.

```sh
node scripts/bench-typography.mjs
node scripts/bench-typography.mjs --beta1 <checkout-or-bidi-layout.js> --beta2 <checkout-or-bidi-layout.js>
```

Environment overrides: `PI_ARABIC_BETA1_LAYOUT`, `PI_ARABIC_BETA2_LAYOUT`.

The package barrel `dist/index.js` does not re-export these files. The harness says so. It sets `PI_TUI_BIDI=visual` in the worker. RSS is the worker process after each scenario, not a per-call allocation.

If a compiled module cannot be loaded, the default is to stop. `--allow-simulation` times a local grapheme reverse instead and labels every row `simulation`. Those numbers are not Beta1 or Beta2.
