import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { writeReply } from '../src/reader.mjs';

test('reading view writes only visible text from the last assistant reply, inert and in logical order', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'arabic-read-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const entries = [
    { type: 'message', message: { role: 'assistant', content: [{ type: 'text', text: 'previous' }] } },
    { type: 'message', message: { role: 'assistant', content: [
      { type: 'thinking', thinking: 'private' }, { type: 'text', text: 'السَّلَامُ <img src=x>\n```ts\n  let x = "مرحبا";\n```' },
      { type: 'toolCall', arguments: { secret: 'hidden' } },
    ] } },
    { type: 'message', message: { role: 'toolResult', content: [{ type: 'text', text: 'tool-output' }] } },
  ];
  const path = join(dir, 'read.html');
  await writeReply(path, entries);
  const html = await readFile(path, 'utf8');
  assert.match(html, /dir="auto">السَّلَامُ &lt;img src=x&gt;/u);
  assert.match(html, /dir="ltr">  let x = "مرحبا";/u);
  assert.match(html, /default-src 'none'/);
  assert.doesNotMatch(html, /<img|previous|private|hidden|tool-output|<script/i);
  await assert.rejects(writeReply(path, entries), { code: 'EEXIST' });
  await assert.rejects(writeReply(join(dir, 'empty.html'), []), /no assistant reply/i);
});
