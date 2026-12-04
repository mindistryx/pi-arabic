#!/usr/bin/env bash
set -euo pipefail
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
npm run check
./test.sh
