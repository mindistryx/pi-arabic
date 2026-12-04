import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const baseline = '867444aa64f64a5dd69efe74a620530fa5fd37ea';
const [checkout, destination = 'artifacts'] = process.argv.slice(2);
if (!checkout) throw new Error('Usage: node scripts/build-runtime.mjs <built, patched Pi source> [artifact-directory]');
const source = resolve(checkout);
const output = resolve(destination);
const host = (relative) => join(source, 'packages/coding-agent', relative);
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));
const format = (object) => `${JSON.stringify(object, null, 2)}\n`;
assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], { cwd: source, encoding: 'utf8' }).trim(), baseline, 'Unexpected Pi commit');
execFileSync('git', ['apply', '--check', '--reverse', join(root, 'patches/pi-v1.8.0.patch')], { cwd: source, stdio: 'inherit' });
const chunks = join(host('dist/bundle'), 'chunks');
assert.ok(readdirSync(chunks).some((file) => file.endsWith('.js') && readFileSync(join(chunks, file), 'utf8').includes('PI_ARABIC_TUI_API')), 'Build Pi after applying the patch');
const upstream = json(host('package.json'));
const metadata = json(join(root, 'package.json'));

const staging = mkdtempSync(join(tmpdir(), 'pi-arabic-runtime-'));
try {
  const dir = join(staging, 'pi');
  mkdirSync(dir);
  for (const path of ['README.md', 'CHANGELOG.md', 'docs', 'examples', 'schemas', 'dist/bundle', 'dist/modes/interactive/theme', 'dist/modes/interactive/assets', 'dist/core/export-html']) {
    cpSync(host(path), join(dir, path), { recursive: true });
  }
  const native = join(source, 'packages/tui/native');
  for (const platform of ['darwin', 'linux', 'win32']) {
    cpSync(join(native, platform, 'prebuilds'), join(dir, `dist/bundle/native/${platform}/prebuilds`), { recursive: true });
  }
  writeFileSync(join(dir, 'package.json'), format({ name: upstream.name, version: upstream.version, type: 'module' }));
  for (const path of ['LICENSE', 'THIRD-PARTY-NOTICES.md']) cpSync(join(root, path), join(staging, path));
  cpSync(join(root, 'docs/runtime-package.md'), join(staging, 'README.md'));
  cpSync(join(root, 'src'), join(staging, 'extension'), { recursive: true });
  for (const file of ['launcher.mjs', 'arguments.mjs']) cpSync(join(root, 'runtime', file), join(staging, file));
  collectNotices(source, staging);
  const dependencies = Object.fromEntries(['jiti', 'quickjs-wasi'].map((name) => [name, upstream.dependencies[name]]));
  writeFileSync(join(staging, 'package.json'), format({
    name: '@mindistryx/pi-arabic-runtime', version: metadata.version, type: 'module', author: metadata.author,
    description: 'Version-pinned Pi Coding Agent runtime with Arabic terminal rendering', license: 'MIT',
    repository: metadata.repository, engines: metadata.engines, bin: { 'pi-arabic': './launcher.mjs' }, dependencies,
    files: ['launcher.mjs', 'arguments.mjs', 'extension', 'pi', 'licenses', 'THIRD-PARTY-NOTICES.md'],
    optionalDependencies: { '@silvia-odwyer/photon-node': upstream.dependencies['@silvia-odwyer/photon-node'] },
    publishConfig: { access: 'public' },
  }));
  mkdirSync(output, { recursive: true });
  const args = ['pack', '.', '--ignore-scripts', '--json', '--pack-destination', output];
  if (!process.env.npm_execpath) throw new Error('Run this script with npm run build:runtime');
  const result = execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd: staging, encoding: 'utf8' });
  console.log(join(output, JSON.parse(result)[0].filename));
} finally {
  rmSync(staging, { recursive: true, force: true });
}

function collectNotices(source, staging) {
  const target = join(staging, 'licenses');
  mkdirSync(target);
  cpSync(join(source, 'LICENSE'), join(target, 'upstream-pi.MIT.txt'));
  cpSync(join(source, 'packages/tui/unicode-data-license.txt'), join(target, 'Unicode-3.0.txt'));
  for (const workspace of ['mcp', 'schema']) {
    cpSync(join(source, 'packages', workspace, 'THIRD_PARTY_NOTICES'), join(target, workspace), { recursive: true });
  }
  // The upstream package lock identifies the production dependency closure. Copy available
  // licenses from the matching workspace install, conservatively including unbundled packages.
  const lock = json(join(source, 'packages/coding-agent/install-lock/package-lock.json'));
  const index = [];
  for (const [path, entry] of Object.entries(lock.packages)) {
    if (!path || entry.link) continue;
    const name = path.split('node_modules/').at(-1);
    const location = [join(source, path), join(source, 'packages/coding-agent', path)].find((candidate) =>
      existsSync(join(candidate, 'package.json')) && json(join(candidate, 'package.json')).version === entry.version);
    if (!location) continue;
    const id = `${name.replace(/[^\w.-]/g, '_')}-${entry.version}`;
    const files = readdirSync(location, { withFileTypes: true }).filter((file) => file.isFile() && /^(licen[cs]e|copying|notice)(\.|$)/i.test(file.name));
    for (const file of files) cpSync(join(location, file.name), join(target, `${id}-${file.name}`));
    index.push({ name, version: entry.version, license: entry.license ?? json(join(location, 'package.json')).license ?? '', files: files.map((file) => `${id}-${file.name}`) });
  }
  writeFileSync(join(target, 'dependency-index.json'), format(index));
}
