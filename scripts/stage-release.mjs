#!/usr/bin/env node
// Stage (never directly publish) a verified release archive with npm's staged publishing, exactly once.
// Usage: node scripts/stage-release.mjs <archive.tgz> <sha256> [dist-tag]
// Requires npm >= 11.21 (`npm stage`). Approval (2FA proof-of-presence) happens afterwards on npmjs.com.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [archive, expectedSha256, tag = 'beta'] = process.argv.slice(2);
if (!archive || !expectedSha256) throw new Error('Usage: node scripts/stage-release.mjs <archive.tgz> <sha256> [dist-tag]');
const bytes = readFileSync(archive);
const sha256 = createHash('sha256').update(bytes).digest('hex');
if (sha256 !== expectedSha256) fail('CHECKSUM_MISMATCH', `${archive} is ${sha256}, expected ${expectedSha256}`);
const integrity = `sha512-${createHash('sha512').update(bytes).digest('base64')}`;
const manifest = JSON.parse(spawnSync('tar', ['-xOzf', archive, 'package/package.json'], { encoding: 'utf8' }).stdout);
const spec = `${manifest.name}@${manifest.version}`;

// 1. Already published? Verify integrity and stop: a version can never be published twice.
const published = npm(['view', spec, 'dist.integrity', '--json']);
if (published.status !== 0 && !/E404/.test(published.stdout + published.stderr)) {
  fail('REGISTRY_ERROR', `Cannot check whether ${spec} exists:\n${published.stderr.trim()}`);
}
if (published.status === 0 && published.stdout.trim()) {
  const remote = JSON.parse(published.stdout);
  if (remote === integrity) done('ALREADY_PUBLISHED', `${spec} is public and matches the archive.`);
  fail('PUBLISHED_DIFFERENT', `${spec} is public with ${remote}, archive has ${integrity}. Do not republish.`);
}
// 2. Already staged? Never stage or publish over it (that is npm's E409); approve the existing stage.
const staged = npm(['stage', 'list', manifest.name, '--json']);
if (staged.status !== 0) fail('REGISTRY_ERROR', `Cannot list stages for ${manifest.name}:\n${staged.stderr.trim()}`);
const stages = JSON.parse(staged.stdout || '[]');
const existing = stages.filter((stage) => JSON.stringify(stage).includes(`"${manifest.version}"`));
if (existing.length > 0) done('ALREADY_STAGED', `Approve the existing stage on npmjs.com:\n${JSON.stringify(existing, null, 2)}`);
// 3. Stage exactly once.
// An absolute path: npm reads `dir/file.tgz` as GitHub shorthand `owner/repo`.
const result = npm(['stage', 'publish', resolve(archive), '--tag', tag, '--access', 'public']);
const output = `${result.stdout}\n${result.stderr}`;
if (result.status === 0) done('STAGED', `${spec} staged with tag ${tag}. Approve it on npmjs.com with your passkey.\n${result.stdout.trim()}`);
// The registry cache can lag a just-approved stage, so E409 "previously published" is reported, not retried.
if (/E409/.test(output) && /previously published/i.test(output)) fail('E409_ALREADY_PUBLISHED', `${spec} was already published (possibly a stage approved moments ago). Verify with a fresh registry read; do not retry.`);
if (/E409|previously staged|Cannot publish over/i.test(output)) fail('E409_STAGED_CONFLICT', 'A stage for this version already exists. Run `npm stage list` and approve it on npmjs.com; do not retry.');
if (/EOTP|one-time password/i.test(output)) fail('AUTH_REQUIRED', 'npm requested 2FA. Run in an interactive terminal with --auth-type=web.');
if (/done\?authId/.test(output) && /E404|404 Not Found/.test(output)) fail('APPROVAL_EXPIRED', 'The web approval expired or was cancelled.');
if (/E404|E401|ENEEDAUTH/.test(output)) fail('AUTH_OR_SCOPE', 'Not logged in, or no permission for this package/scope. Run `npm login --auth-type=web` and check `npm org ls`.');
fail('UNKNOWN', output.replace(/(auth\/cli\/|authId=)[\w-]+/g, '$1<id>').trim());

function npm(args) {
  // Arguments are fixed npm words, a package spec, and a local archive path; refuse anything a shell could reinterpret.
  const command = ['exec', '--yes', '--package', 'npm@11.21.3', '--', 'npm', ...args];
  if (command.some((part) => !/^[\w@./:\\=-]+$/.test(part))) throw new Error(`Unsafe argument: ${command.join(' ')}`);
  return spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', command, { encoding: 'utf8', shell: process.platform === 'win32' });
}
function done(code, message) { console.log(`${code}: ${message}`); process.exit(0); }
function fail(code, message) { console.error(`${code}: ${message}`); process.exit(1); }
