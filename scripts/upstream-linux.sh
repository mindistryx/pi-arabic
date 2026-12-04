#!/usr/bin/env bash
set -euo pipefail

# Match upstream Pi CI before npm work. Bookworm's fd and cargo fail these checks.
if ! command -v fd >/dev/null 2>&1; then
  printf '%s\n' "error: fd is missing. Install fd-find and symlink fdfind to fd. fd --help must mention --no-require-git." >&2
  exit 1
fi
fd_help=$(fd --help 2>&1 || true)
if [[ "$fd_help" != *"--no-require-git"* ]]; then
  printf '%s\n' "error: fd --help does not mention --no-require-git. Install fd-find and symlink fdfind to fd; an older distro fd is not enough." >&2
  exit 1
fi
if ! command -v rg >/dev/null 2>&1; then
  printf '%s\n' "error: rg is missing. Install ripgrep." >&2
  exit 1
fi
if ! command -v cargo >/dev/null 2>&1; then
  printf '%s\n' "error: cargo is missing. The env daemon is Rust edition 2024 and needs cargo 1.85 or newer." >&2
  exit 1
fi
if ! cargo_line=$(cargo --version 2>&1); then
  printf '%s\n' "error: cargo --version failed. The env daemon is Rust edition 2024 and needs cargo 1.85 or newer." >&2
  exit 1
fi
cargo_version=$(printf '%s\n' "$cargo_line" | sed -n 's/^cargo \([0-9][0-9]*\.[0-9][0-9]*\(\.[0-9][0-9]*\)*\).*/\1/p')
if [[ -z "$cargo_version" ]]; then
  printf '%s\n' "error: could not parse a cargo version from: ${cargo_line}. Need cargo 1.85 or newer (Rust edition 2024)." >&2
  exit 1
fi
if ! awk -v v="$cargo_version" 'BEGIN {
  n = split(v, a, ".")
  split("1.85.0", b, ".")
  for (i = 1; i <= 3; i++) {
    ai = (i <= n ? a[i] + 0 : 0)
    bi = b[i] + 0
    if (ai > bi) exit 0
    if (ai < bi) exit 1
  }
  exit 0
}'; then
  printf '%s\n' "error: cargo ${cargo_version} is older than 1.85. The env daemon is Rust edition 2024 and needs cargo 1.85 or newer." >&2
  exit 1
fi

checkout=${1:?Path to patched Pi checkout}
cd "$checkout"
export PI_NO_LOCAL_LLM=1
npm ci --ignore-scripts
pin=$(node -p 'require("./packages/ai/package.json").version')
catalog=$(mktemp -d)
trap 'rm -rf -- "$catalog"' EXIT
archive=$(npm pack "@earendil-works/pi-ai@$pin" --ignore-scripts --pack-destination "$catalog" --silent)
tar -xf "$catalog/$archive" -C "$catalog" package/dist/providers/data
mkdir -p packages/ai/src/providers/data
cp -R "$catalog/package/dist/providers/data/." packages/ai/src/providers/data/
npm run build:offline
npm run build:daemon --workspace packages/env
npm run check
# Every Arabic change lives in packages/tui. Pi's own CI splits the full suite across parallel jobs;
# set PI_ARABIC_FULL_SUITE=1 to run upstream's complete isolated runner (./test.sh) as well.
if [ "${PI_ARABIC_FULL_SUITE:-0}" = 1 ]; then
  ./test.sh
else
  env -i PATH="$PATH" HOME="$(mktemp -d)" LANG=C TZ=UTC PI_NO_LOCAL_LLM=1 CI="${CI-}"     npm run test --workspace packages/tui
fi
