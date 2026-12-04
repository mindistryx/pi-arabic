#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { createRequire, enableCompileCache } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { configName, deployMode, readMode } from './extension/mode.mjs';
import { planLaunch } from './arguments.mjs';

const args = process.argv.slice(2);
const cli = fileURLToPath(new URL('./pi/dist/bundle/cli-runtime.js', import.meta.url));
const metadata = createRequire(import.meta.url)('./pi/package.json');
if (metadata.version !== '1.8.0' || !existsSync(cli)) {
  console.error('Pi Arabic runtime is incomplete or not based on Pi 1.8.0. Reinstall its versioned archive.');
  process.exit(1);
}
// Self-update must not overwrite a pinned side-by-side build or touch the stock installation.
const { blocked, directory, addExtension } = planLaunch(args, process.env);
if (blocked) {
  console.error('Pi Arabic cannot self-update. Update it with: npm install -g @mindistryx/pi-arabic-runtime@beta');
  process.exit(2);
}
try {
  process.env.PI_TUI_BIDI = deployMode(await readMode(resolve(directory)), process.env);
} catch {
  console.error(`Pi Arabic could not read ${configName}; terminal rendering will use its default.`);
}
process.env.PI_SKIP_VERSION_CHECK ??= '1';
if (addExtension) {
  const extension = fileURLToPath(new URL('./extension/extension.mjs', import.meta.url));
  process.argv.splice(2, 0, '-e', extension);
}
process.argv[1] = cli;
enableCompileCache();
createRequire(import.meta.url)(cli);
