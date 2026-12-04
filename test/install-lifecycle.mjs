// Validate the real Pi package manager against a local tarball and an ephemeral npm registry.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [piCli, tarball, repo] = process.argv.slice(2).map((path) => resolve(path));
if (!piCli || !tarball || !repo) throw new Error('Usage: node test/install-lifecycle.mjs <stock Pi CLI> <extension.tgz> <local package>');
const version = JSON.parse(await readFile(join(repo, 'package.json'), 'utf8')).version;
const base = await mkdtemp(join(tmpdir(), 'pi-arabic-install-'));
const profile = join(base, 'agent');
const archive = await readFile(tarball);
const selection = (version, baseUrl) => ({ name: 'pi-arabic', version, dist: {
  tarball: `${baseUrl}/release.tgz`, integrity: `sha512-${createHash('sha512').update(archive).digest('base64')}`,
} });
const server = createServer((request, response) => {
  if (request.url === '/release.tgz') return response.end(archive);
  if (request.url !== '/pi-arabic') { response.statusCode = 404; return response.end(); }
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  response.setHeader('Content-Type', 'application/json');
  return response.end(JSON.stringify({ name: 'pi-arabic', 'dist-tags': { beta: version, latest: version }, versions: { [version]: selection(version, baseUrl) } }));
});
try {
  await mkdir(profile);
  const npmrc = join(base, 'npmrc');
  const globalNpmrc = join(base, 'global-npmrc');
  await writeFile(npmrc, '');
  await writeFile(globalNpmrc, '');
  await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
  const gitSource = join(base, 'git-fixture');
  await mkdir(gitSource);
  for (const entry of ['package.json', 'package-lock.json', 'src']) await cp(join(repo, entry), join(gitSource, entry), { recursive: true });
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Pi Arabic QA', '-c', 'user.email=qa@example.invalid', '-c', 'core.hooksPath=/dev/null', ...args], { cwd: gitSource, stdio: 'ignore' });
  git('init');
  git('add', 'package.json', 'package-lock.json', 'src');
  git('commit', '-m', 'Build package install fixture');
  git('tag', `v${version}`);
  const env = { ...process.env, HOME: base, USERPROFILE: base, PI_CODING_AGENT_DIR: profile, PI_SKIP_VERSION_CHECK: '1',
    GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: `url.${pathToFileURL(gitSource).href}.insteadOf`, GIT_CONFIG_VALUE_0: 'https://github.com/MindistryX/pi-arabic',
    NPM_CONFIG_USERCONFIG: npmrc, NPM_CONFIG_GLOBALCONFIG: globalNpmrc, NPM_CONFIG_CACHE: join(base, 'cache'),
    NPM_CONFIG_REGISTRY: `http://127.0.0.1:${server.address().port}`, NPM_CONFIG_AUDIT: 'false', NPM_CONFIG_FUND: 'false' };
  const run = (...args) => new Promise((done, reject) => {
    const child = spawn(process.execPath, [piCli, ...args], { cwd: base, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '', stderr = '';
    child.stdout.on('data', (part) => { stdout += part; });
    child.stderr.on('data', (part) => { stderr += part; });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? done(stdout) : reject(new Error(`${args.join(' ')}: ${code}\n${stdout}\n${stderr}`)));
  });
  await run('install', repo);
  assert.match(await run('list'), /pi-arabic/);
  await run('remove', repo);
  await run('install', 'npm:pi-arabic');
  assert.match(await run('list'), /npm:pi-arabic/);
  await run('update', '--extensions');
  await run('remove', 'npm:pi-arabic');
  assert.doesNotMatch(await run('list'), /npm:pi-arabic/);
  const gitReference = `git:github.com/MindistryX/pi-arabic@v${version}`;
  await run('install', gitReference);
  assert.match(await run('list'), /git:github\.com\/MindistryX\/pi-arabic@v1\.0\.0/i);
  await run('remove', gitReference);
  const settings = JSON.parse(await readFile(join(profile, 'settings.json'), 'utf8'));
  assert.deepEqual(settings.packages ?? [], []);
  console.log('Pi local, loopback npm, and tagged Git fixture install/list/remove passed; npm reconciliation passed.');
} finally {
  server.closeAllConnections();
  await new Promise((done) => server.close(done));
  await rm(base, { recursive: true, force: true });
}
