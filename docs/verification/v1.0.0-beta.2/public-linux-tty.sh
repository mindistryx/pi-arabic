#!/bin/bash
set -euo pipefail
export NPM_CONFIG_REGISTRY=https://registry.npmjs.org PI_SKIP_VERSION_CHECK=1
apt-get update -qq && apt-get install -y -qq tmux >/dev/null
npm install -g @earendil-works/pi-coding-agent@1.8.0 @mindistryx/pi-arabic-runtime@1.0.0-beta.1 --ignore-scripts --no-audit >/dev/null
mkdir -p /tmp/qa-profile/{extensions,skills/qa-marker} /tmp/work; cd /tmp/work
export PI_CODING_AGENT_DIR=/tmp/qa-profile
printf '%s\n' '{"defaultProvider":"arabic-fixture","defaultModel":"local"}' > "$PI_CODING_AGENT_DIR/settings.json"
printf '%s\n' '{"arabic-fixture":{"type":"api_key","key":"offline-fixture-only"}}' > "$PI_CODING_AGENT_DIR/auth.json"
printf '%s\n' '---' 'name: qa-marker' 'description: unique-qa-skill-marker' '---' 'QA only.' > "$PI_CODING_AGENT_DIR/skills/qa-marker/SKILL.md"
node - <<'JS'
const fs=require('fs');let s=fs.readFileSync('/test/fixtures/offline-provider.ts','utf8').replace('apiKey: "fixture-not-a-secret", ','').replace('streamSimple(model, context) {',`streamSimple(model, context, options) {
 if(options?.apiKey!=='offline-fixture-only') throw Error('saved auth not resolved');
 if(!JSON.stringify(context.messages.at(-1).content).includes('QA only.')) throw Error('skill command did not expand');
 if(process.env.QA_RESUME&&!context.messages.some(m=>JSON.stringify(m.content).includes('first-qa-turn'))) throw Error('prior conversation missing');
 writeFileSync('/tmp/proof-'+(process.env.QA_RESUME?'second':'first'),'ok');`);fs.writeFileSync('/tmp/qa-profile/extensions/qa-provider.ts',s);
JS
pi-arabic --offline -p '/skill:qa-marker first-qa-turn' > /tmp/answer; test -f /tmp/proof-first; grep -Fq 'مرحبا' /tmp/answer
session=$(find "$PI_CODING_AGENT_DIR/sessions" -type f -name '*.jsonl' -print -quit); test -n "$session"; auth=$(sha256sum "$PI_CODING_AGENT_DIR/auth.json"); skill=$(sha256sum "$PI_CODING_AGENT_DIR/skills/qa-marker/SKILL.md"); settings=$(sha256sum "$PI_CODING_AGENT_DIR/settings.json")
npm install -g @mindistryx/pi-arabic-runtime@beta --no-audit >/dev/null
QA_RESUME=yes pi-arabic --offline --session "$session" -p '/skill:qa-marker second-qa-turn' > /tmp/answer; test -f /tmp/proof-second; grep -Fq 'second-qa-turn' "$session"; test "$auth" = "$(sha256sum "$PI_CODING_AGENT_DIR/auth.json")"; test "$skill" = "$(sha256sum "$PI_CODING_AGENT_DIR/skills/qa-marker/SKILL.md")"; test "$settings" = "$(sha256sum "$PI_CODING_AGENT_DIR/settings.json")"; echo 'In-place upgrade: settings selected provider/model, extension loaded, skill discovered, synthetic auth resolved, and Beta 1 session resumed on Beta 2.'
unset PI_CODING_AGENT_DIR
bash /test/tmux-smoke.sh "$(npm root -g)/@mindistryx/pi-arabic-runtime/launcher.mjs"
export PI_CODING_AGENT_DIR=/tmp/companion
pi install npm:pi-arabic@beta; pi list | grep -F npm:pi-arabic
manifest=$(find "$PI_CODING_AGENT_DIR" -path '*/node_modules/pi-arabic/package.json' -print -quit); if [[ -z "$manifest" ]]; then manifest="$(npm root -g)/pi-arabic/package.json"; fi
node -e 'if(require(process.argv[1]).version!=="1.0.0-beta.2")process.exit(1);console.log("companion manifest 1.0.0-beta.2")' "$manifest"
pi remove npm:pi-arabic; if pi list | grep -F 'npm:pi-arabic'; then exit 1; fi; echo 'Companion removed. LINUX_COMPLETE'
