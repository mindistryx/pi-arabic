// Run after applying the verified patch to an upstream checkout with npm ci.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

const checkout = process.argv[2];
if (!checkout) throw new Error('Usage: node test/unicode-layout.mjs <patched Pi checkout>');
const { layoutBidi } = await import(pathToFileURL(resolve(checkout, 'packages/tui/src/bidi-layout.ts')).href);
const fixtures = readFileSync(new URL('./fixtures/BidiCharacterTest-13-subset.txt', import.meta.url), 'utf8');
let vectors = 0;
for (const line of fixtures.split(/\r?\n/).filter((line) => line && !line.startsWith('#'))) {
  const [codepoints, base, paragraph, , order] = line.split(';');
  test(`Unicode UAX #9 sample ${++vectors} (paragraph ${base})`, () => {
    const logical = String.fromCodePoint(...codepoints.split(' ').map((value) => parseInt(value, 16)));
    const visual = layoutBidi(logical, ['ltr', 'rtl', 'auto'][base]);
    assert.equal(visual.direction, paragraph === '1' ? 'rtl' : 'ltr');
    assert.deepEqual(visual.cells.map((cell) => cell.index), order.split(' ').map(Number));
  });
}
assert.equal(vectors, 10);

test('Iraqi gaf and a diacritic shape visually without altering the grapheme', () => {
  const logical = 'گَول v1.2.0';
  const { cells } = layoutBidi(logical);
  assert.equal(cells.find((cell) => cell.index === 0).visual, 'ﮔَ');
  assert.equal(cells.find((cell) => cell.index === 0).logical, 'گَ');
  assert.match(cells.map((cell) => cell.visual).join(''), /^v1\.2\.0 /);
});
