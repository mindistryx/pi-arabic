# Pi Arabic 1.0.0-beta.2 · candidate notes

**Not published.** Both `pi-arabic` and `@mindistryx/pi-arabic-runtime` use the candidate version; Pi itself remains 1.8.0. The `beta` npm tag still describes the published release, not this build. Check CI `pi-arabic-candidate` for the two `.tgz` files and `SHA256SUMS`.

Review [stock vs Beta 1 vs Beta 2 and the shaped reference](typography/report.md) before deciding. In particular: try a marked greeting in the existing terminal profile, compare a new Courier New/DejaVu Sans Mono profile, check a long wrapped reply and edit it at the right edge. Approve or reject the **terminal result** separately from the local graphical reading view. A better browser screenshot does not prove the terminal is fixed.

- Auto right alignment for RTL flowing prose/editor on the visual backend; left/right overrides via `PI_TUI_ALIGN`.
- Context-preserving marked standalone letters, correctly ordered numeric fractions and diagnostics about missing presentation-form coverage.
- Optional `/arabic read reply.html` for local browser typography of the last visible reply, without exporting the session. See [security](../SECURITY.md).
- For trial only, verify checksums and install the downloaded **runtime** archive into a disposable npm prefix. Launch that prefix’s `pi-arabic` with a fresh `--agent-dir`, not the global `pi`. The companion on stock Pi remains diagnostic-only. Removing the disposable prefix/profile does not remove the global Pi install.

Limitations: the visual editor does not collapse two source graphemes into one lam–alef glyph, per-glyph fallback is unknown, native mode delegates alignment, nested Markdown structures keep their grid, and native-speaker visual approval is outstanding. No npm publish, tag, release or upstream PR is part of this verification.
