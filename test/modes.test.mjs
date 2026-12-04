import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { deployMode, readMode, saveMode } from '../src/mode.mjs';
import { runCommand } from '../src/command.mjs';

/** @param {import('node:test').TestContext} t */
async function profile(t) {
  const directory = await mkdtemp(join(tmpdir(), 'pi-arabic-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('mode is profile-local, defaults safely, and never touches Pi settings', async (t) => {
  const directory = await profile(t);
  assert.equal(await readMode(directory), 'auto');
  await writeFile(join(directory, 'settings.json'), '{"example":true}');
  await saveMode(directory, 'native');
  assert.equal(await readMode(directory), 'native');
  assert.equal(await readFile(join(directory, 'settings.json'), 'utf8'), '{"example":true}');
  await writeFile(join(directory, 'pi-arabic.json'), '{broken');
  assert.equal(await readMode(directory), 'auto');
});

test('host environment override wins, but invalid values cannot disable safe defaults', () => {
  assert.equal(deployMode('off', { PI_TUI_BIDI: 'visual' }), 'visual');
  assert.equal(deployMode('native', { PI_TUI_BIDI: 'invalid' }), 'native');
  assert.equal(deployMode('auto', {}), 'auto');
});

test('commands report unsupported stock Pi, do not write on diagnostics, and persist explicit changes', async (t) => {
  const directory = await profile(t);
  const host = { directory, version: '1.8.0', patched: false, env: {} };
  assert.match((await runCommand('status', host)).text, /stock Pi/i);
  assert.match((await runCommand('status', host)).text, /npm install -g @mindistryx\/pi-arabic-runtime@beta/);
  assert.match((await runCommand('doctor', host)).text, /cannot query.*font/i);
  await assert.rejects(readFile(join(directory, 'pi-arabic.json')), { code: 'ENOENT' });
  assert.match((await runCommand('on', host)).text, /then run pi-arabic/);
  assert.equal(await readMode(directory), 'visual');
  const patched = { ...host, patched: true, env: { PI_TUI_BIDI: 'visual', WT_SESSION: 'not-printed' } };
  assert.match((await runCommand('off', patched)).text, /restart/i);
  assert.equal(await readMode(directory), 'off');
  assert.match((await runCommand('nonsense', patched)).text, /Usage/);
  assert.doesNotMatch((await runCommand('status', patched)).text, /not-printed|npm install/);
});
