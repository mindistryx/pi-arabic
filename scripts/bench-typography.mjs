// Beta1 vs Beta2 typography benchmark.
//
// Times compiled layout modules (packages/tui/dist/bidi-layout.js and the
// sibling bidi-terminal.js). Those files ship in the package dist tree. The
// package barrel dist/index.js does not re-export them; this script says so.
//
//   node scripts/bench-typography.mjs
//   node scripts/bench-typography.mjs --beta1 <checkout-or-file> --beta2 <checkout-or-file>
//
// PI_ARABIC_BETA1_LAYOUT and PI_ARABIC_BETA2_LAYOUT override the paths.
// Missing modules exit with status 2 unless --allow-simulation is set.
// Simulation is a grapheme reverse. It is not either product.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const corpus = JSON.parse(readFileSync(new URL('../test/corpus-arabic.json', import.meta.url), 'utf8'));
const loops = {
	english: 2000,
	shortArabic: 400,
	longArabic: 80,
	mixed: 200,
	stream: 40,
	resize: 40,
	history: 20,
};

const argValue = (flag) => {
	const index = process.argv.indexOf(flag);
	return index >= 0 ? process.argv[index + 1] : undefined;
};
const hasFlag = (flag) => process.argv.includes(flag);

function resolveLayout(input) {
	if (!input) return undefined;
	const full = resolve(input);
	if (full.endsWith('bidi-layout.js') || full.endsWith('bidi-layout.ts')) return full;
	const compiled = resolve(full, 'packages/tui/dist/bidi-layout.js');
	if (existsSync(compiled)) return compiled;
	return full;
}

function defaultLayout(envName, sibling) {
	const fromEnv = process.env[envName];
	if (fromEnv) return resolveLayout(fromEnv);
	const candidate = resolve(repoRoot, sibling, 'packages/tui/dist/bidi-layout.js');
	return existsSync(candidate) ? candidate : undefined;
}

function texts(category) {
	return corpus.samples.filter((sample) => sample.category === category).map((sample) => sample.text);
}

const english =
	'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. This paragraph has no Arabic letters.';
const shortArabic = texts('greetings');
const longArabic = texts('paragraphs').join('\n\n');
const mixed = [...texts('mixed'), ...texts('paths'), ...texts('code')];
const streams = corpus.samples.filter((sample) => sample.category === 'stream-transition');
const resizes = corpus.samples.filter((sample) => sample.category === 'resize');
const historyLines = corpus.samples.map((sample) => sample.text);

function timeCall(fn, count) {
	for (let i = 0; i < 5; i++) fn();
	const cpuStart = process.cpuUsage();
	const start = performance.now();
	for (let i = 0; i < count; i++) fn();
	const cpu = process.cpuUsage(cpuStart);
	return {
		iterations: count,
		ms: performance.now() - start,
		cpuUserMs: cpu.user / 1000,
		cpuSystemMs: cpu.system / 1000,
		rssBytes: process.memoryUsage().rss,
	};
}

function workload(api) {
	const { layoutBidi, layoutTerminalRow, wrapBidiTextWithAnsi, BidiRowCache, needsBidi } = api;
	const scenarios = [];
	scenarios.push({
		name: 'english',
		note: needsBidi?.(english) ? 'needsBidi is true' : 'no Arabic letters; bidi terminal path is skipped by needsBidi',
		...timeCall(() => layoutBidi(english), loops.english),
	});
	scenarios.push({
		name: 'short-arabic',
		note: `${shortArabic.length} greeting strings per iteration`,
		...timeCall(() => {
			for (const text of shortArabic) layoutBidi(text);
		}, loops.shortArabic),
	});
	scenarios.push({
		name: 'long-arabic',
		note: `${longArabic.length} UTF-16 units, paragraphs joined`,
		...timeCall(() => layoutBidi(longArabic), loops.longArabic),
	});
	scenarios.push({
		name: 'mixed',
		note: `${mixed.length} mixed, path, and code strings per iteration`,
		...timeCall(() => {
			for (const text of mixed) layoutBidi(text);
		}, loops.mixed),
	});
	scenarios.push({
		name: 'streaming',
		note: BidiRowCache
			? 'growing steps; each extension is a new cache key'
			: 'layoutBidi only; this module did not export BidiRowCache',
		...timeCall(() => {
			const cache = BidiRowCache ? new BidiRowCache() : undefined;
			for (const sample of streams) {
				for (const step of sample.steps) {
					layoutBidi(step);
					cache?.render(step);
				}
			}
		}, loops.stream),
	});
	if (wrapBidiTextWithAnsi && layoutTerminalRow) {
		scenarios.push({
			name: 'resize',
			note: 'wrapBidiTextWithAnsi then layoutTerminalRow at each corpus width',
			...timeCall(() => {
				for (const sample of resizes) {
					for (const width of sample.widths) {
						for (const row of wrapBidiTextWithAnsi(sample.text, width)) layoutTerminalRow(row);
					}
				}
			}, loops.resize),
		});
	} else {
		scenarios.push({
			name: 'resize',
			skipped: true,
			note: 'wrap and terminal-row layout were not on this run',
		});
	}
	if (BidiRowCache) {
		scenarios.push({
			name: 'history-fill',
			note: 'new BidiRowCache each iteration, then one render per corpus line',
			...timeCall(() => {
				const cache = new BidiRowCache();
				for (const line of historyLines) cache.render(line);
			}, loops.history),
		});
		const warmCache = new BidiRowCache();
		for (const line of historyLines) warmCache.render(line);
		scenarios.push({
			name: 'history-hit',
			note: 'cache hits: same lines on a BidiRowCache filled before the timer',
			...timeCall(() => {
				for (const line of historyLines) warmCache.render(line);
			}, loops.history),
		});
	} else {
		scenarios.push({
			name: 'history-fill',
			note: 'no BidiRowCache; both history rows call layoutBidi and are not cache hits',
			...timeCall(() => {
				for (const line of historyLines) layoutBidi(line);
			}, loops.history),
		});
		scenarios.push({
			name: 'history-hit',
			note: 'no BidiRowCache; this pass is another layoutBidi walk, not a cache hit',
			...timeCall(() => {
				for (const line of historyLines) layoutBidi(line);
			}, loops.history),
		});
	}
	return scenarios;
}

function simulationApi() {
	const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
	const layoutBidi = (text) => {
		const parts = [...segmenter.segment(text)].map((part) => part.segment);
		const rtl = /[\u0600-\u06FF]/.test(text);
		const ordered = rtl ? parts.reverse() : parts;
		return { cells: ordered.map((logical) => ({ logical, visual: logical })), direction: rtl ? 'rtl' : 'ltr' };
	};
	return {
		layoutBidi,
		needsBidi: (text) => /[\u0600-\u06FF]/.test(text),
		layoutTerminalRow: undefined,
		wrapBidiTextWithAnsi: undefined,
		BidiRowCache: undefined,
	};
}

async function loadCompiled(modulePath) {
	const href = pathToFileURL(modulePath).href;
	const layout = await import(href);
	if (typeof layout.layoutBidi !== 'function') throw new Error(`${modulePath} does not export layoutBidi`);
	const terminalPath = resolve(dirname(modulePath), 'bidi-terminal.js');
	let terminal = {};
	if (existsSync(terminalPath) && modulePath.endsWith('.js')) {
		terminal = await import(pathToFileURL(terminalPath).href);
	}
	const indexPath = resolve(dirname(modulePath), 'index.js');
	const barrelReexportsLayout = existsSync(indexPath) && readFileSync(indexPath, 'utf8').includes('bidi-layout');
	const bytes = readFileSync(modulePath);
	return {
		api: {
			layoutBidi: layout.layoutBidi,
			needsBidi: layout.needsBidi,
			layoutTerminalRow: terminal.layoutTerminalRow,
			wrapBidiTextWithAnsi: terminal.wrapBidiTextWithAnsi,
			BidiRowCache: terminal.BidiRowCache,
		},
		meta: {
			kind: modulePath.endsWith('.js') ? 'compiled-module' : 'typescript-source',
			modulePath,
			sha256: createHash('sha256').update(bytes).digest('hex'),
			bytes: bytes.length,
			barrelReexportsLayout,
			layoutExports: Object.keys(layout).filter((key) => typeof layout[key] === 'function'),
			terminalExports: Object.keys(terminal).filter((key) => key !== 'default'),
		},
	};
}

async function runWorker() {
	const label = argValue('--label') ?? 'worker';
	if (hasFlag('--simulate')) {
		const result = {
			label,
			kind: 'simulation',
			product: 'none',
			note: 'Local grapheme reverse. Not Beta1, not Beta2, and not the Unicode Bidirectional Algorithm.',
			scenarios: workload(simulationApi()).map((scenario) => ({ ...scenario, kind: 'simulation' })),
		};
		process.stdout.write(`${JSON.stringify(result)}\n`);
		return;
	}
	const loaded = await loadCompiled(argValue('--module'));
	const result = {
		label,
		...loaded.meta,
		note: loaded.meta.barrelReexportsLayout
			? 'Compiled file is re-exported by dist/index.js.'
			: 'Compiled dist/bidi-layout.js. The package barrel dist/index.js does not re-export it.',
		scenarios: workload(loaded.api).map((scenario) => ({ ...scenario, kind: loaded.meta.kind })),
	};
	process.stdout.write(`${JSON.stringify(result)}\n`);
}

function runChild(args) {
	return new Promise((resolvePromise, reject) => {
		const child = spawn(process.execPath, [fileURLToPath(import.meta.url), ...args], {
			env: { ...process.env, PI_TUI_BIDI: 'visual' },
			stdio: ['ignore', 'pipe', 'pipe'],
		});
		let stdout = '';
		let stderr = '';
		child.stdout.setEncoding('utf8');
		child.stderr.setEncoding('utf8');
		child.stdout.on('data', (chunk) => {
			stdout += chunk;
		});
		child.stderr.on('data', (chunk) => {
			stderr += chunk;
		});
		child.on('error', reject);
		child.on('close', (code) => {
			if (code !== 0) {
				reject(new Error(`worker exit ${code}\n${stderr}\n${stdout}`));
				return;
			}
			const line = stdout.trim().split('\n').at(-1);
			resolvePromise(JSON.parse(line));
		});
	});
}

function printReport(results) {
	const compiled = results.filter((result) => result.kind === 'compiled-module' || result.kind === 'typescript-source');
	if (compiled.length >= 2 && compiled[0].sha256 === compiled[1].sha256) {
		console.log('Compiled layout files are byte-identical. A timing gap here is measurement noise, not a product difference.');
	}
	for (const result of results) {
		console.log(`\n${result.label}  kind=${result.kind}`);
		if (result.kind === 'simulation') console.log(result.note);
		else {
			console.log(result.note);
			console.log(`file ${result.modulePath}`);
			console.log(`sha256 ${result.sha256}  ${result.bytes} bytes`);
			console.log(`barrel re-exports layout: ${result.barrelReexportsLayout}`);
		}
	}
	console.log('\nscenario          impl      kind               ms      user ms   sys ms   RSS MiB  iterations');
	for (const result of results) {
		for (const scenario of result.scenarios) {
			if (scenario.skipped) {
				console.log(`${scenario.name.padEnd(16)}  ${result.label.padEnd(8)}  ${String(scenario.kind).padEnd(17)}  skipped  ${scenario.note}`);
				continue;
			}
			const rss = (scenario.rssBytes / (1024 * 1024)).toFixed(2);
			console.log(
				`${scenario.name.padEnd(16)}  ${result.label.padEnd(8)}  ${String(scenario.kind).padEnd(17)}  ${scenario.ms.toFixed(1).padStart(8)}  ${scenario.cpuUserMs.toFixed(1).padStart(8)}  ${scenario.cpuSystemMs.toFixed(1).padStart(7)}  ${rss.padStart(8)}  ${String(scenario.iterations).padStart(6)}`,
			);
		}
	}
	console.log('\nRSS is the worker process resident set after that scenario, not a per-call allocation.');
	console.log('history-hit is a cache hit only when kind is compiled-module and the note says cache hits.');
}

async function main() {
	if (hasFlag('--worker')) {
		await runWorker();
		return;
	}
	const targets = [
		['beta1', argValue('--beta1') ? resolveLayout(argValue('--beta1')) : defaultLayout('PI_ARABIC_BETA1_LAYOUT', '../pi-stable')],
		['beta2', argValue('--beta2') ? resolveLayout(argValue('--beta2')) : defaultLayout('PI_ARABIC_BETA2_LAYOUT', '../up-beta2')],
	];
	const missing = targets.filter(([, modulePath]) => !modulePath || !existsSync(modulePath));
	if (missing.length) {
		const names = missing.map(([label]) => label).join(', ');
		if (!hasFlag('--allow-simulation')) {
			console.error(`No compiled layout module for ${names}. Pass --beta1/--beta2, or --allow-simulation to time a labeled stand-in.`);
			process.exitCode = 2;
			return;
		}
		console.log('SIMULATION — a compiled layout module was missing. The following numbers are not Beta1 or Beta2.');
		printReport([await runChild(['--worker', '--simulate', '--label', 'simulation'])]);
		return;
	}
	const results = [];
	for (const [label, modulePath] of targets) {
		results.push(await runChild(['--worker', '--module', modulePath, '--label', label]));
	}
	printReport(results);
}

await main();
