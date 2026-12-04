// Unicode 13 matches the pinned bidi-js data, NOT the joining table or Node ICU.
// The official character vectors cover ordering through L2, not glyph typography.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

const checkout = process.argv[2];
if (!checkout) throw new Error('Usage: node test/unicode-layout.mjs <patched Pi checkout>');
const { layoutBidi, copyBidiCells } = await import(pathToFileURL(resolve(checkout, 'packages/tui/src/bidi-layout.ts')).href);
const fixtures = new URL('./fixtures/BidiCharacterTest-13.0.0.txt', import.meta.url);
const corpus = JSON.parse(readFileSync(new URL('./corpus-arabic.json', import.meta.url), 'utf8')).samples;

test('all Unicode 13 BidiCharacterTest paragraph directions and grapheme-start orders', () => {
  const bytes = readFileSync(fixtures);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'b0939c352a162034a58e89c792cdcfa5bb4db5d9fe506e36201d5a78744cf714');
  const segmenter = new Intl.Segmenter('ar', { granularity: 'grapheme' });
  let checked = 0;
  for (const line of bytes.toString('utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [hex, base, paragraph, levelField, order] = line.split(';');
    const points = hex.split(' ').map(cp => String.fromCodePoint(parseInt(cp, 16)));
    const logical = points.join('');
    const starts = new Set(Array.from(segmenter.segment(logical), g => g.index));
    const levels = levelField.split(' ');
    const removed = new Set();
    let offset = 0;
    const offsets = points.map((p, i) => { const start = offset; offset += p.length; if (levels[i] === 'x') removed.add(start); return start; });
    const expected = order.trim().split(/\s+/).filter(Boolean).map(i => offsets[Number(i)]).filter(i => starts.has(i));
    const visual = layoutBidi(logical, ['ltr', 'rtl', 'auto'][Number(base)]);
    assert.equal(visual.direction, paragraph === '1' ? 'rtl' : 'ltr', line);
    assert.deepEqual(visual.cells.map(c => c.index).filter(i => !removed.has(i)), expected, line);
    assert.equal(copyBidiCells(visual.cells, 0, visual.width), logical, line);
    checked++;
  }
  assert.equal(checked, 91699);
});

test('authored corpus: every complete line round-trips, including controls, marks and technical tokens', () => {
  for (const sample of corpus) {
    for (const logical of sample.text.split('\n')) {
      const visual = layoutBidi(logical);
      assert.equal(copyBidiCells(visual.cells, 0, visual.width), logical, sample.id);
    }
  }
});

test('application shaping and technical tokens are additional to UAX #9', () => {
  const gaf = layoutBidi('گَول v1.2.0');
  assert.equal(gaf.cells.find(c => c.index === 0).visual, 'ﮔَ');
  assert.match(gaf.cells.map(c => c.visual).join(''), /^v1\.2\.0 /);
  assert.deepEqual(layoutBidi('لا').cells.map(c => c.visual), ['\uFE8E', '\uFEDF']);
  assert.equal(layoutBidi('للّه').cells.find(c => c.logical.includes('\u0651')).visual, '\uFEE0\u0651');
});
