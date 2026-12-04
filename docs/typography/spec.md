## Problem Statement

An Arabic speaker can submit a correct prompt but still struggle to read its echo or the reply. A session round-trip passing does not establish that letters connect, marks land on the right bases, or lines start at the correct edge. Beta 1’s Windows Terminal evidence shows why a visual release gate is necessary.

## Solution

Keep logical Unicode throughout Pi; improve the transient display and diagnose what the host can actually draw. Compare stock Pi 1.8.0, Beta 1, the candidate and an independently shaped reference at matched sizes. Offer an honest fallback when the terminal cannot produce the reference typography. Do not publish on the strength of codepoint tests.

## User Stories

1. As an Arabic reader, I want a greeting to begin on the right, so that I find the start of the paragraph immediately.
2. As a bilingual reader, I want English prose left aligned, so that an Arabic message does not change the next English message.
3. As a reader, I want wrapped lines to inherit paragraph direction, so that a continuation starting with a number does not flip.
4. As a streaming user, I want alignment to settle at the first strong character, so that tokens do not make the response jump edges.
5. As a typist, I want arrows, backspace, delete and selection to match the cursor, so that editing visually ordered cells is safe.
6. As an Iraqi speaker, I want گ چ پ ژ to join where appropriate, so that my words remain recognizable.
7. As a reader of vocalized Arabic, I want shadda and vowels kept on the intended base, so that pronunciation is not lost.
8. As a reader, I want lam–alef variants where the host can support them safely, so that words look natural without hidden spaces or dropped letters.
9. As a multilingual typist, I want join controls, emoji and combining clusters respected, so that editing does not split a grapheme.
10. As a programmer, I want paths, numbers, parentheses, math and URLs to remain legible in Arabic prose, so that I can follow instructions.
11. As a programmer, I want fenced code and indentation preserved, so that a displayed example still means the same thing.
12. As a Markdown reader, I want links, quotes, lists and table borders to survive reordering, so that their structure is apparent.
13. As a clipboard user, I want Pi’s copy and selection commands to return logical Unicode, so that pasted messages match what I wrote.
14. As a returning user, I want models, extensions, authentication and sessions left alone, so that trying a candidate does not disrupt my Pi installation.
15. As a native-BiDi terminal user, I want Pi not to reorder text twice, so that the host can shape the original letters.
16. As a terminal user, I want the doctor to separate measured signals from unknown fonts and fallback, so that recommendations are actionable.
17. As a reviewer, I want controlled font and renderer comparisons, so that I can distinguish missing coverage from a Pi defect.
18. As a maintainer, I want benchmarks for streaming, resizing, history and English-only input, so that a visual improvement cannot hide a performance regression.
19. As a tester, I want both screen modes and actual terminal captures, so that approval reflects the product rather than a simulated screen.
20. As the owner, I want both CI-built archives held for my personal approval, so that no unreviewed typography reaches npm.

## Implementation Decisions

- Retain the two-package architecture and pinned upstream. Changes are side-by-side, never a patch to the installed global Pi. No font installation or change to active user settings.
- Distinguish Unicode ordering, grapheme segmentation, joining, cell allocation, font selection and positioned glyph painting. Investigate each separately; do not substitute normalization for shaping.
- Alignment is paragraph layout, not reversal. Keep structural Markdown regions and UI chrome separate from flowing prose; represent layout-only padding distinctly from user text.
- Compare cell-safe contextual forms, verified fonts, native terminal mode, a positioned-glyph backend, and a dedicated frontend on quality, cursor/clipboard, feasibility, portability, cost, speed, licensing and attack surface. No new runtime dependency without evidence. ANSI carries characters and attributes, not arbitrary glyph positions.
- Collect measured font coverage, advances and shaping behavior for specific files. Do not infer active fallback from a settings value. Treat transport and native-mode detection as hints.

## Testing Decisions

- Primary seam: actual CLI with deterministic offline streaming provider in a disposable profile. Pair screenshots with exact input, provider payload, copy and session checks. Reuse existing Windows driver and tmux harness. Tests assert visible or externally observable behavior, not internal branch counts.
- Diagnostic seams: use the existing layout API for Unicode conformance and cell/caret boundaries; inspect the font file and compare the same run through a real shaping engine. Source inspections alone do not establish the cause of pixels.
- At least 100 distinct samples across Arabic, mixed technical material, marks, isolates, emoji, wrapping, Markdown and resizes. Use applicable official conformance vectors with provenance. No softening previous tests.
- Compare four states under recorded host, font, size, dimensions, screen mode and sample. Review individual joins, clipping, glyph substitutions, marks, baseline, cell widths and alignment; obtain native-speaker review. No global image-difference threshold for readability.
- Test available Windows Terminal/PowerShell, VS Code, Linux native/non-native hosts, tmux, WSL and macOS. A shell or tmux session is not itself proof of the outer renderer. Mark unavailable combinations explicitly.
- Benchmark both builds on identical workloads; report wall-time distributions, CPU, memory, redraws and dropped input separately from layout microbenchmarks. Run Arabic, full TUI and applicable upstream suites with isolated credentials.

## Out of Scope

Modifying published artifacts, publishing without personal visual approval, replacing stock Pi, changing user profiles/fonts, claiming visual support for untested hosts, or representing a graphical reference as a working terminal backend.

## Further Notes

Candidate version: `1.0.0-beta.2` for both packages. Deliver English/Arabic user docs, compatibility and font advice, security/licensing analysis, changelog, release notes, comparative screenshots, results, CI archives and SHA256 checksums. Acceptance requires a measurable improvement over Beta 1, byte-exact logical round trips, no meaningful functional/performance regressions, and a clear distinction between application fixes, verified host limits and open hypotheses.
