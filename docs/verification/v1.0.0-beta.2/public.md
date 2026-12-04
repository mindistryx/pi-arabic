# Public registry verification — 1.0.0-beta.2

After owner approval, the runtime was published first, then the stock-Pi companion. Both were staged from the existing [successful CI run](https://github.com/MindistryX/pi-arabic/actions/runs/47433870424), not rebuilt. Each stage was downloaded and compared byte-for-byte before approval. After publication both public tarballs again matched the CI files byte-for-byte. For both packages `beta` resolved to `1.0.0-beta.2`, `latest` remained `1.0.0-beta.1`, and the previous version remained public. The annotated release tag points at the CI source `fc997aa4e7cde89b6502c8e2f77f524d6c46251f`; post-build screenshots and updated documentation were merged into `main` separately.

| Public registry test | Windows | Linux (Node 22, Debian container) |
|---|---|---|
| Clean prefix/cache: install `@beta`, check package version and executable | Passed | Passed |
| Install exact Beta 1; update in the **same prefix** to `@beta`; assert Beta 2 manifest | Passed | Passed |
| Pin Beta 1 again, check version, uninstall and confirm executable gone | Passed | Passed |
| Preserve stock Pi | `pi --version` remained 1.6.1; checked stock file checksum | `pi --version` remained 1.8.0; original CLI runtime checksum unchanged |
| Companion installed from public `npm:pi-arabic@beta` on stock Pi, listed, checked manifest, removed | Passed | Passed |
| Real terminal, both fullscreen and regular | Typed diacritics, pasted, edited, streamed Arabic, resized, checked exact logical input and provider request, session and Windows clipboard, exported a reading file | tmux CLI: status, edit, stream, resize, exact logical request, saved session and visual cells. No desktop clipboard claim |

**Profile continuity:** Both systems preserved fixture settings, auth, extension, skill and session files through install/update/rollback/uninstall. On Linux, a **functional two-launch test** also created a Beta 1 conversation and resumed it on Beta 2. A profile-discovered provider extension verified that Pi resolved its synthetic credential from `auth.json`, the selected model/provider came from settings, an explicit `/skill:qa-marker` expanded to its content, and the earlier message reached the provider after upgrade. No real credentials or paid provider calls. This is not a certification of third-party extensions or external OAuth refresh flows. An initial QA assertion that expected the skill description in `context.systemPrompt` failed on Beta 1; the final cross-version test checks the observable skill invocation instead.

**Evidence:** [runtime lifecycle script](public-lifecycle.sh) · [Linux profile, PTY and companion script](public-linux-tty.sh) · [Windows driver and final-archive screenshots](README.md) · [condensed public-run logs](public-runs.txt) · [install/update instructions](../../install.md) · [same-font comparisons](../../typography/report.md). The historical prepublication verification is separate from these public-install runs.

The archives are immutable. Their packaged READMEs predate publication and may describe Beta 1 or the candidate; use the npm package version, this record and the current [repository README](../../../README.md) for release status.
