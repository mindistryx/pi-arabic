# Contributing

Test synthetic Arabic mixed with ASCII, emoji, numbers, code, and hyperlinks. Never add real prompts or terminal captures showing personal filenames, notifications, keys, or session identifiers. Review displayed cells separately from stored text. Do not replace the logical string with presentation forms, even to fix a visual test.

```sh
npm ci --ignore-scripts
npm run check
npm test
```

For renderer work, clone the exact Pi `v1.8.0` tag into a separate directory, apply `patches/pi-v1.8.0.patch`, and use `scripts/upstream-linux.sh <checkout>` (Bash, Node 22, npm). The script hydrates the matching `pi-ai` release catalog, builds, runs `npm run check`, and runs the TUI suite where all Arabic changes live. Set `PI_ARABIC_FULL_SUITE=1` to also run the complete upstream isolated runner (`./test.sh`). Do not point it at a user npm installation.

The script exits before that work unless `fd --help` mentions `--no-require-git` (install `fd-find` and symlink `fdfind` to `fd`; an older distro `fd` is not enough), `rg` is on `PATH`, and `cargo --version` is 1.85 or newer. That cargo release is the minimum for the Rust edition 2024 env daemon, which the script builds after `build:offline`. The MCP and env process-cleanup tests also need `ps` (Debian/Ubuntu package `procps`). After the script finishes, run:

```sh
node test/unicode-layout.mjs ../pi-1.8.0
npm run build:runtime -- ../pi-1.8.0
npm pack --ignore-scripts --pack-destination artifacts
```

For a port, regenerate the patch including new files and lockfile changes, preserve upstream notices, and verify a clean `git apply --check` against the named tag. Keep the generated Arabic tables reproducible with the pinned UCD versions and the generator in the patch. Avoid introducing terminal-dependent assumptions into Unicode mapping.

Release work requires a maintainer’s approval and fresh matrix evidence. Do not implement publication as an automatic CI workflow.
