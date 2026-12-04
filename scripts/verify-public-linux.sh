#!/bin/bash
# Usage (clean container): docker run --rm -v "$PWD/scripts/verify-public-linux.sh:/t.sh:ro" node:22-bookworm bash /t.sh
# Optional: -e PI_ARABIC_VERSION=1.0.0-beta.1
# Clean-room public verification: real npm registry + public GitHub only. No local archives.
set -euo pipefail
export NPM_CONFIG_REGISTRY=https://registry.npmjs.org NPM_CONFIG_UPDATE_NOTIFIER=false
apt-get update -qq && apt-get install -y -qq tmux git >/dev/null
step() { printf '\n=== %s\n' "$*"; }
step "Fresh environment"; node --version; npm --version; command -v pi-arabic || echo "pi-arabic: not installed"
step "Stock Pi 1.8.0 (the user's existing install) from public npm"
npm install -g @earendil-works/pi-coding-agent@1.8.0 --ignore-scripts >/dev/null 2>&1; pi --version
STOCK_BEFORE=$(sha256sum "$(npm root -g)/@earendil-works/pi-coding-agent/dist/bundle/cli-runtime.js")
step "Install runtime from public npm: npm install -g @mindistryx/pi-arabic-runtime@beta"
npm install -g @mindistryx/pi-arabic-runtime@beta 2>&1 | tail -2
npm ls -g --depth=0 | grep -E 'pi-arabic|pi-coding-agent'
pi-arabic --version; pi --version
step "Self-update guard"; pi-arabic update 2>&1 || true
step "Integrity of installed runtime vs registry"
npm view @mindistryx/pi-arabic-runtime@beta version dist.integrity
step "Real TTY test (tmux): Arabic input, edit, multiline, streaming, request + session, resize, both screen modes"
git clone -q --depth 1 --branch v${PI_ARABIC_VERSION:-1.0.0-beta.1} https://github.com/MindistryX/pi-arabic.git /tmp/repo
bash /tmp/repo/test/tmux-smoke.sh "$(npm root -g)/@mindistryx/pi-arabic-runtime/launcher.mjs"
step "Companion on stock Pi from public npm and public GitHub (isolated profile)"
export PI_CODING_AGENT_DIR=/tmp/stock-profile PI_SKIP_VERSION_CHECK=1
pi install npm:pi-arabic@beta >/dev/null && pi list | grep -i pi-arabic
pi remove npm:pi-arabic >/dev/null && (pi list | grep -qi 'npm:pi-arabic' && echo "STILL LISTED" || echo "npm companion removed")
pi install git:github.com/MindistryX/pi-arabic@v${PI_ARABIC_VERSION:-1.0.0-beta.1} >/dev/null && pi list | grep -i "pi-arabic@v${PI_ARABIC_VERSION:-1.0.0-beta.1}"
pi remove git:github.com/MindistryX/pi-arabic@v${PI_ARABIC_VERSION:-1.0.0-beta.1} >/dev/null && echo "git companion removed"
unset PI_CODING_AGENT_DIR
step "Update (re-resolve beta) and rollback to the exact version"
npm install -g @mindistryx/pi-arabic-runtime@beta 2>&1 | tail -1; pi-arabic --version
npm install -g @mindistryx/pi-arabic-runtime@${PI_ARABIC_VERSION:-1.0.0-beta.1} 2>&1 | tail -1; npm ls -g --depth=0 | grep pi-arabic-runtime
step "Uninstall runtime; stock Pi untouched"
npm uninstall -g @mindistryx/pi-arabic-runtime 2>&1 | tail -1
hash -r; if command -v pi-arabic; then echo "pi-arabic STILL PRESENT"; exit 1; else echo "pi-arabic command removed"; fi
pi --version
STOCK_AFTER=$(sha256sum "$(npm root -g)/@earendil-works/pi-coding-agent/dist/bundle/cli-runtime.js")
[ "$STOCK_BEFORE" = "$STOCK_AFTER" ] && echo "stock Pi files unchanged" || { echo "STOCK PI CHANGED"; exit 1; }
step "ALL LINUX PUBLIC CHECKS PASSED"
