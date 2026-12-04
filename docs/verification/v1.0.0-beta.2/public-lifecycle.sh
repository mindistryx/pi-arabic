#!/usr/bin/env bash
# No real provider logins; registry installs in a disposable prefix.
set -euo pipefail
lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT
win=0; case $(uname -s) in MINGW*|MSYS*) win=1;; esac
native(){ if ((win)); then cygpath -aw "$1"; else printf '%s\n' "$1"; fi; }
p=@mindistryx/pi-arabic-runtime
export NPM_CONFIG_REGISTRY=https://registry.npmjs.org NPM_CONFIG_CACHE="$(native "$lab/cache")" NPM_CONFIG_PREFER_ONLINE=true NPM_CONFIG_USERCONFIG="$(native "$lab/empty.npmrc")" NPM_CONFIG_UPDATE_NOTIFIER=false
export PI_CODING_AGENT_DIR="$(native "$lab/profile")" PI_SKIP_VERSION_CHECK=1
mkdir -p "$lab/home" "$lab/profile/skills/public-check" "$lab/profile/extensions" "$lab/profile/sessions"
export HOME="$(native "$lab/home")"
printf '%s\n' '{"defaultProvider":"arabic-fixture","defaultModel":"local"}' > "$lab/profile/settings.json"
printf '%s\n' '{}' > "$lab/profile/auth.json"
printf '%s\n' '---' 'name: public-check' 'description: offline test skill' '---' 'Offline verification only.' > "$lab/profile/skills/public-check/SKILL.md"
printf '%s\n' 'export default function () {}' > "$lab/profile/extensions/public-check.ts"
printf '%s\n' '{"type":"session","version":3,"id":"preservation-fixture"}' > "$lab/profile/sessions/preservation.jsonl"
profile_hash(){ (cd "$lab/profile" && sha256sum settings.json auth.json skills/public-check/SKILL.md extensions/public-check.ts sessions/preservation.jsonl); }
before=$(profile_hash); step_install(){ npm install -g "$p@$1" --prefix "$(native "$lab/prefix")" --no-fund --no-audit >/dev/null; }
if ((win)); then cmd="$lab/prefix/pi-arabic.cmd"; else cmd="$lab/prefix/bin/pi-arabic"; fi
version(){ local path; path=$(npm root -g --prefix "$(native "$lab/prefix")"); node -e 'let v=require(process.argv[1]+"/@mindistryx/pi-arabic-runtime/package.json").version;if(v!==process.argv[2])process.exit(1);console.log("installed",v)' "$path" "$1"; test "$("$cmd" --version | tr -d '\r')" = 1.8.0; }
remove_runtime(){ npm uninstall -g "$p" --prefix "$(native "$lab/prefix")" >/dev/null; test ! -e "$cmd"; }
step_install beta; version 1.0.0-beta.2; echo 'fresh beta passed'; remove_runtime
step_install 1.0.0-beta.1; version 1.0.0-beta.1; step_install beta; version 1.0.0-beta.2; echo 'in-place Beta 1 -> Beta 2 passed'
step_install 1.0.0-beta.1; version 1.0.0-beta.1; remove_runtime; test "$before" = "$(profile_hash)"; echo 'rollback, uninstall and fixture file preservation passed'
