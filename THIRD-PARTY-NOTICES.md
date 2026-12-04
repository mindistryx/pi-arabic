# Third-party notices

The npm `pi-arabic` extension has no independent runtime dependencies. It uses host-provided Pi APIs. The separate runtime is built from the exact upstream Pi 1.8.0 tag (MIT), independently of this extension. See `licenses/upstream-pi.MIT.txt` in the runtime archive and `licenses/upstream-pi.MIT.txt` in this source repository for its original copyright and license.

The renderer uses lojjic's `bidi-js` 1.1.0 (MIT) and its transitive `require-from-string` 2.0.2 (MIT); license texts accompany the runtime. The contextual shaping table is derived from the Unicode Character Database 17.0.0, Unicode License v3. See `licenses/Unicode-3.0.txt`. The BiDi conformance excerpt is also Unicode data and carries the same license.

The runtime carries upstream vendored TypeBox and Model Context Protocol notices, plus `licenses/dependency-index.json` and corresponding notices from its production build closure. jiti, quickjs-wasi, and optional photon-node are installed as ordinary packages with their own notices. Screenshots and GIF show Pi's interface with synthetic, offline fixture data; they include no user session content.
