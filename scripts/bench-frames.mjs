// Run once per build, each in a fresh process: node scripts/bench-frames.mjs <checkout>
// Same TUI + xterm PTY emulator as upstream tests. This is NOT a GPU/OS latency measurement.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const base = process.argv[2];
if (!base) throw new Error('Pass a built Pi checkout');
const load = file => import(pathToFileURL(resolve(base, 'packages/tui', file)).href);
const { VirtualTerminal } = await load('test/virtual-terminal.ts');
const { Text, Input } = await load('dist/index.js');
const { TuiMainScreen } = await load('dist/tui-main-screen.js');
process.env.PI_TUI_BIDI = 'visual';
const mixed = 'السَّلَامُ عَلَيْكُمْ — افتح /src/main.ts ثم نفّذ npm test 🧪. ';
for (const [scenario, content, historySize, resize] of [
  ['English', 'Read src/main.ts and run npm test. ', 0, false], ['short Arabic', 'مرحبا! ', 0, false],
  ['long Arabic', 'السلام عليكم ورحمة الله. '.repeat(48), 0, false], ['mixed stream', mixed, 0, false],
  ['large history', mixed, 600, false], ['resizing', mixed, 0, true],
]) {
  const terminal = new VirtualTerminal(80, 24);
  let writes = 0, bytes = 0;
  const write = terminal.write.bind(terminal);
  terminal.write = data => { writes++; bytes += Buffer.byteLength(data); write(data); };
  const screen = new TuiMainScreen(terminal), text = new Text('', 0, 0), input = new Input();
  for (let h = 0; h < historySize; h++) screen.addChild(new Text(`${h}. ${mixed}`, 0, 0));
  screen.addChild(text); screen.addChild(input); screen.setFocus(input); screen.start();
  const key = scenario === 'English' ? 'a' : 'ب';
  try {
    const frame = async i => {
      if (resize) terminal.resize([40, 80, 120][i % 3], 24);
      text.setText(content + (' ' + key).repeat(i % 23));
      terminal.sendInput(key); screen.renderNow(); await terminal.flush();
    };
    for (let i = 0; i < 20; i++) await frame(i);
    writes = bytes = 0;
    const cpu = process.cpuUsage(), before = performance.now(), times = [];
    for (let i = 0; i < 100; i++) { const start = performance.now(); await frame(i); times.push(performance.now() - start); }
    const elapsed = performance.now() - before, used = process.cpuUsage(cpu);
    assert.equal(input.getValue(), key.repeat(120), `${scenario}: lost or altered input`);
    times.sort((a, b) => a - b);
    console.log(JSON.stringify({scenario, frames:100, writes, bytes, lostKeys:0, wallMs:elapsed, p50Ms:times[49], p95Ms:times[94], cpuMs:(used.user+used.system)/1000, rssMiB:process.memoryUsage().rss/1048576}));
  } finally { screen.stop(); }
}
