import { deployMode, readMode, saveMode, terminalSignals } from './mode.mjs';

/** @typedef {{ directory: string, version: string, patched: boolean, env: NodeJS.ProcessEnv }} Host */
/** @type {ReadonlyMap<string, import('./mode.mjs').Mode>} */
const actions = new Map([['on', 'visual'], ['off', 'off'], ['auto', 'auto'], ['native', 'native']]);
// Stock Pi has no rendering hook, so the companion can only point users to the runtime.
const runtimeHint = 'Arabic rendering needs the Pi Arabic runtime: npm install -g @mindistryx/pi-arabic-runtime@beta, then run pi-arabic.';

/** @param {string} args @param {Host} host */
export async function runCommand(args, host) {
  const argument = args.trim().toLowerCase() || 'status';
  const action = actions.get(argument);
  if (action) {
    await saveMode(host.directory, action);
    const activation = host.patched ? 'Restart pi-arabic to apply it.' : runtimeHint;
    return { text: `Pi Arabic saved: ${action}. ${activation}${host.env.PI_TUI_BIDI ? ' A shell override takes precedence.' : ''}` };
  }
  if (argument !== 'status' && argument !== 'doctor') {
    return { text: 'Usage: /arabic on | off | auto | native | status | doctor | read NAME.html (runtime)', warning: true };
  }
  const saved = await readMode(host.directory);
  const runtime = host.patched ? 'Pi Arabic runtime' : 'stock Pi; diagnostic commands only';
  const mode = host.patched ? deployMode(saved, host.env) : 'not available';
  const next = host.env.PI_TUI_BIDI && host.patched ? `; running ${host.env.PI_TUI_BIDI === 'visual' ? 'visual' : host.env.PI_TUI_BIDI === 'native' ? 'native' : host.env.PI_TUI_BIDI === 'off' ? 'off' : 'auto'}` : '';
  const status = `Pi ${host.version} (${runtime})\nSaved mode: ${saved}; selected: ${mode}${next}`;
  if (argument === 'status') return { text: host.patched ? status : `${status}\n${runtimeHint}` };
  const { host: terminal, transport } = terminalSignals(host.env);
  const segmentation = [...new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment('گَ')].length === 1;
  const hint = host.patched ? '' : `\n${runtimeHint}`;
  return { text: `${status}${hint}\nNode ${process.versions.node}; Unicode ${process.versions.unicode}; Arabic grapheme probe: ${segmentation ? 'pass' : 'fail'}\nTerminal: ${terminal}; transport: ${transport}\nActive font and per-glyph fallback: unknown. Cannot query the terminal font or prove host BiDi from environment variables.\nCompare these separately: joined ببب | nonjoining دب | ligatures لا لأ لإ لآ | marks سَّ | mixed گپ v1.2.0. Check the face, size and zoom in your terminal profile. A font can cover ل but lack the presentation form ﻟ.\nOn Windows Terminal, compare Courier New and Cascadia Mono in a disposable profile. On a verified native-BiDi host compare native mode without tmux. No font or terminal settings were changed.${host.patched ? '\nFor positioned glyphs outside the terminal, /arabic read NAME.html saves only the visible last reply.' : ''}` };
}
