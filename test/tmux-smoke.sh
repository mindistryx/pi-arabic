#!/usr/bin/env bash
# Real tty / package smoke. Requires npm, Node 22.19+, tmux and an unpacked runtime install.
set -euo pipefail
launcher=$(realpath "${1:?Path to installed launcher.mjs}")
fixture=$(realpath "$(dirname "$0")/fixtures/offline-provider.ts")
root=$(mktemp -d)
trap 'tmux -S "$root/tmux.sock" kill-server 2>/dev/null || true; rm -rf "$root"' EXIT
export LANG=C.UTF-8 PI_TUI_BIDI=visual PI_OFFLINE=1
cd "$root"
for screen in fullscreen regular; do
  export PI_CODING_AGENT_DIR="$root/profile-$screen" ARABIC_PROMPT_LOG="$root/prompt-$screen" ARABIC_PROVIDER_LOG="$root/provider-$screen"
  tmux -S "$root/tmux.sock" new-session -d -s "$screen" -x 92 -y 48 \
    -e "PI_CODING_AGENT_DIR=$PI_CODING_AGENT_DIR" -e "ARABIC_PROMPT_LOG=$ARABIC_PROMPT_LOG" \
    -e "ARABIC_PROVIDER_LOG=$ARABIC_PROVIDER_LOG" -e "launcher=$launcher" -e "fixture=$fixture" -e "screen=$screen" \
    'exec node "$launcher" --offline --no-skills --no-tools --no-mcp --tui-mode "$screen" -e "$fixture" --provider arabic-fixture --model local'
  for attempt in {1..30}; do
    if tmux -S "$root/tmux.sock" capture-pane -pt "$screen" | grep -q 'arabic-fixture'; then break; fi
    sleep 1
  done
  tmux -S "$root/tmux.sock" send-keys -t "$screen" -l '/arabic status'
  tmux -S "$root/tmux.sock" send-keys -t "$screen" Enter
  sleep 1
  tmux -S "$root/tmux.sock" capture-pane -pt "$screen" | grep -Fq 'Pi 1.8.0 (Pi Arabic runtime)'
  tmux -S "$root/tmux.sock" send-keys -t "$screen" -l 'السَّلَامُ عَلَيْكُمْ'
  sleep .3
  tmux -S "$root/tmux.sock" send-keys -t "$screen" BSpace Right DC C-j
  sleep .3
  tmux -S "$root/tmux.sock" send-keys -t "$screen" -l 'المسار هو /src/components/terminal.ts'
  sleep .3
  tmux -S "$root/tmux.sock" send-keys -t "$screen" Enter
  for attempt in {1..25}; do
    test -s "$ARABIC_PROVIDER_LOG" && break
    sleep .4
  done
  sleep 4
  tmux -S "$root/tmux.sock" capture-pane -pt "$screen" > "$root/cells-$screen"
  if ! test -s "$ARABIC_PROMPT_LOG"; then
    printf 'No prompt captured for %s. Pane:\n' "$screen" >&2
    tail -22 "$root/cells-$screen" >&2
    exit 1
  fi
  node --input-type=module -e '
    import assert from "node:assert/strict";
    import { readFileSync } from "node:fs";
    const mode = process.argv[1];
    const expected = "السَّلَامُ عَلَيْ\nالمسار هو /src/components/terminal.ts";
    const contents = (value) => typeof value === "string" ? value : value.filter((part) => part.type === "text").map((part) => part.text).join("");
    assert.equal(readFileSync(`prompt-${mode}`, "utf8"), expected);
    assert.equal(contents(JSON.parse(readFileSync(`provider-${mode}`, "utf8"))), expected);
    const cells = readFileSync(`cells-${mode}`, "utf8");
    assert.match(cells, /[\uFB50-\uFDFF\uFE70-\uFEFC]/u);
    assert.match(cells, /\/src\/components\/terminal\.ts/u);
    assert.match(cells, /v1\.2\.0/u);
  ' "$screen"
  session=$(find "$PI_CODING_AGENT_DIR/sessions" -type f -name '*.jsonl' -print -quit)
  grep -Fq 'المسار هو /src/components/terminal.ts' "$session"
  tmux -S "$root/tmux.sock" resize-window -t "$screen" -x 48 -y 32
  sleep .5
  tmux -S "$root/tmux.sock" capture-pane -pt "$screen" | grep -Fq 'local'
  echo "Linux/tmux $screen: actual CLI, status, edited prompt, request, saved session, stream, and resize passed."
done
