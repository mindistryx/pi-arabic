# Pi Arabic runtime

This is the separate, version-pinned runtime for [Pi Arabic](https://github.com/MindistryX/pi-arabic), based on Pi 1.8.0. It does not install or replace a command named `pi`. Its command is `pi-arabic`. Requires Node.js 22.19 or newer. Use `/arabic status` or `/arabic doctor` in the TUI. The main Pi Arabic repository contains the source patch, compatibility matrix, and rollback instructions.

Ordinary Pi profiles and sessions are shared unless you supply `--agent-dir` to isolate them. The runtime does not use stock Pi self-update; install a newer Arabic runtime explicitly in another directory. To roll back, run `pi` as before. The only extra profile state is `pi-arabic.json`, created when you change mode.

`licenses/` contains upstream Pi, Unicode data and dependency notices. Security fixes from upstream must be separately ported and released.
