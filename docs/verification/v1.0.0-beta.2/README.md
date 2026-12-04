# Prepublication visual review · fc997aa

This is the historical candidate record. After owner approval the identical archives were published. See [public-registry verification](public.md) for the final results.

The release candidate is the artifact of [CI 47433870424](https://github.com/MindistryX/pi-arabic/actions/runs/47433870424) on **fc997aa4e7cde89b6502c8e2f77f524d6c46251f**. This evidence was recorded *after* downloading the two archives; it does not change them. See the [comparative screenshots, root causes and limitations](https://github.com/MindistryX/pi-arabic/blob/fc997aa/docs/typography/report.md) and [benchmarks](https://github.com/MindistryX/pi-arabic/blob/fc997aa/docs/typography/bench/README.md).

| Archive | Verified SHA-256 |
|---|---|
| `mindistryx-pi-arabic-runtime-1.0.0-beta.2.tgz` | `c5d0239e7ea3778646a28deb66a308711f5af6ffc3f81f089c1ec5dd1be1cc1b` |
| `pi-arabic-1.0.0-beta.2.tgz` | `dbe9fd0b127436366411c95470099103ad1bea02fa8ccf2e9b9cadac0a2b0ee0` |

- Installed the CI runtime archive into disposable Windows and Linux installations. The candidate reports package `1.0.0-beta.2`, underlying Pi `1.8.0`. Normal Windows `pi --version` stayed `1.6.1`. Both original Beta 1 archives still match their recorded SHA-256.
- Final Windows Terminal 1.24.12741.0 / PowerShell / DejaVu Sans Mono: [edited input](b2-rc-fullscreen-edited.png), [stream](b2-rc-fullscreen-streaming.png), [reply](b2-rc-fullscreen-reply.png), [narrow](b2-rc-fullscreen-narrow.png), [regular mode](b2-rc-regular-reply.png). In **both** modes, checked exact input, exact provider request, saved session, copy-last-message to the Windows clipboard and an actual `/arabic read` command. These are real pixels and logical checks, not a native speaker’s aesthetic approval.
- **VS Code follow-up:** the system installation was blocked by its updater. An independent **Microsoft VS Code 1.149.0 portable ZIP**, verified against the SHA-256 in Microsoft’s update API (`91bf0866248dbcfef83a948e41e5c35b9e3c22b2b94563ec5af8b8fa6fcb47db`), ran with a disposable data directory and without sign-in. Its actual integrated terminal ran the CI runtime with an offline provider, in [fullscreen](vscode-fullscreen.png) and [regular mode](vscode-regular.png), with Courier New requested. Verified `مرحبا، شلونك اليوم؟ Python v1.2.0` reaching Pi logically. This is a visual/input smoke, not complete VS Code selection, keyboard and clipboard certification.
- Final graphical Linux [xterm](xterm-fullscreen.png) / [regular](xterm-regular.png) in visual mode and [GTK VTE](vte-fullscreen.png) / [regular](vte-regular.png) in native mode, acting as real PTYs under Xvfb. Each received the offline reply. The no-emoji-font fallback in this minimal image is not evidence of missing logical characters.
- Production dependency audit of a fresh lock resolving the runtime archive: zero advisories reported, including zero high or critical. This does not audit the OS font engine or prove the absence of vulnerabilities in bundled code.
- No public registry entry for either Beta 2 package at verification time (both version endpoints returned HTTP 404). No release or publish action was run. At this stage personal visual approval was still required.
