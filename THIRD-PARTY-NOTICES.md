# Third-party notices

The npm `pi-arabic` extension has no independent runtime dependencies. It uses host-provided Pi APIs. The separate runtime is built from the exact upstream Pi 1.8.0 tag (MIT), independently of this extension. See `licenses/upstream-pi.MIT.txt` in the runtime archive and `licenses/upstream-pi.MIT.txt` in this source repository for its original copyright and license.

The runtime `licenses/` directory is collected at build time from Pi’s pinned production closure:

- `Apache-2.0.txt` — the full Apache-2.0 license text, for packages that declare Apache-2.0 and publish no license file.
- Generated MIT notices (`*-LICENSE.generated.txt`) — for other packages that publish no license file. Each notice is attributed to the package author and says the published package had no license file.
- Pi’s own packages that publish no license file map to `upstream-pi.MIT.txt`.
- `dependency-index.json` — name, version, declared license, and notice filenames for that closure.
- License and notice files copied from dependencies that do publish them, plus upstream vendored TypeBox and Model Context Protocol notices.

The renderer uses lojjic's `bidi-js` 1.1.0 (MIT) and its transitive `require-from-string` 2.0.2 (MIT); license texts accompany the runtime. The contextual shaping table is derived from the Unicode Character Database 17.0.0, Unicode License v3. See `licenses/Unicode-3.0.txt`. The BiDi conformance excerpt is also Unicode data and carries the same license.

jiti, quickjs-wasi, and optional photon-node are installed as ordinary packages with their own notices. The runtime also pins `ws` to 8.23.1 with an npm `overrides` entry in `patches/pi-v1.8.0.patch` (the same overrides mechanism upstream uses for protobufjs). Stock Pi 1.8.0 resolved `ws` 8.21.0. See [docs/security-audit.md](docs/security-audit.md).

Screenshots and GIF show Pi's interface with synthetic, offline fixture data; they include no user session content.
