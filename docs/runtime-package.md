# Pi Arabic runtime

Arabic and RTL rendering for [Pi Coding Agent](https://github.com/MindistryX/pi-arabic). This package provides the `pi-arabic` command, pinned to Pi 1.8.0. Public beta `1.0.0-beta.1`. It does not install or replace a command named `pi`.

Installing only the `pi-arabic` extension on stock Pi does **not** enable Arabic rendering. This runtime does.

Requires Node.js 22.19 or newer (npm is included) and a terminal font with Arabic coverage.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

`pi-arabic` accepts the same arguments as `pi` and uses the same profile, providers, logins, models, settings, skills, extensions, and sessions. Separate profile: `pi-arabic --agent-dir ./arabic-test-profile`.

- Update: `npm install -g @mindistryx/pi-arabic-runtime@beta`
- Roll back to this beta: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`
- Use stock Pi at any time: run `pi`
- Uninstall: `npm uninstall -g @mindistryx/pi-arabic-runtime`

Optional: delete `pi-arabic.json` from the Pi profile (default `~/.pi/agent/`).

Pi’s self-update is blocked in `pi-arabic`. If the shell cannot find the command, reopen the terminal so the npm global bin directory is on `PATH`. Use `/arabic status` or `/arabic doctor`. A mode applies after you restart `pi-arabic`. `PI_TUI_BIDI` (`visual`, `native`, `auto`, `off`) overrides the saved mode.

`licenses/` contains `Apache-2.0.txt`, generated MIT notices for packages that publish no license file, `dependency-index.json`, and the upstream Pi and Unicode notices. Install steps and the security audit: [docs/install.md](https://github.com/MindistryX/pi-arabic/blob/main/docs/install.md), [docs/security-audit.md](https://github.com/MindistryX/pi-arabic/blob/main/docs/security-audit.md). Upstream security fixes need a new Pi Arabic release; they are not applied by Pi self-update.

Offline: download `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` and `SHA256SUMS` from [v1.0.0-beta.1](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1), verify (`sha256sum -c SHA256SUMS`, or PowerShell `Get-FileHash -Algorithm SHA256`), then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`.
