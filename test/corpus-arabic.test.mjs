import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const corpus = JSON.parse(readFileSync(new URL('./corpus-arabic.json', import.meta.url), 'utf8'));
const required = [
	'greetings',
	'iraqi-letters',
	'shadda',
	'lam-alef',
	'paths',
	'emoji',
	'paragraphs',
	'code',
	'table',
	'isolates',
	'zwj-zwnj',
	'stream-transition',
	'resize',
];

test('authored corpus has 100 or more distinct Arabic samples in the required categories', () => {
	assert.equal(corpus.name, 'pi-arabic authored corpus');
	assert.ok(Array.isArray(corpus.samples));
	assert.ok(corpus.samples.length >= 100);
	const ids = corpus.samples.map((sample) => sample.id);
	const texts = corpus.samples.map((sample) => sample.text);
	assert.equal(new Set(ids).size, ids.length);
	assert.equal(new Set(texts).size, texts.length);
	for (const sample of corpus.samples) {
		assert.match(sample.id, /^[a-z0-9-]+$/);
		assert.equal(typeof sample.category, 'string');
		assert.equal(typeof sample.text, 'string');
		assert.match(sample.text, /\p{Script=Arabic}/u);
		assert.equal(sample.text.includes('\0'), false);
	}
	const categories = new Set(corpus.samples.map((sample) => sample.category));
	for (const category of required) assert.ok(categories.has(category), category);
	const of = (category) => corpus.samples.filter((sample) => sample.category === category).map((sample) => sample.text).join('\n');
	assert.match(of('iraqi-letters'), /[گچپڤ]/u);
	assert.match(of('shadda'), /\u0651/u);
	for (const form of ['لا', 'لأ', 'لإ', 'لآ']) assert.ok(of('lam-alef').includes(form), form);
	assert.match(of('paths'), /[/\\]/);
	assert.match(of('emoji'), /\p{Extended_Pictographic}/u);
	assert.ok(corpus.samples.filter((sample) => sample.category === 'paragraphs').every((sample) => sample.text.includes('\n')));
	assert.match(of('code'), /`[^`]+`/);
	assert.match(of('table'), /[|│]/u);
	assert.match(of('isolates'), /[\u2066\u2067\u2068\u2069]/u);
	assert.match(of('zwj-zwnj'), /\u200D/u);
	assert.match(of('zwj-zwnj'), /\u200C/u);
	for (const sample of corpus.samples.filter((item) => item.category === 'stream-transition')) {
		assert.ok(sample.steps.length >= 2);
		assert.equal(sample.steps.at(-1), sample.text);
		assert.ok(sample.steps.every((step) => typeof step === 'string' && step.length > 0));
	}
	for (const sample of corpus.samples.filter((item) => item.category === 'resize')) {
		assert.ok(sample.widths.length >= 2);
		assert.ok(sample.widths.every((width) => Number.isInteger(width) && width >= 4));
	}
});
