import { deployMode, readMode, saveMode, terminalSignals } from './mode.mjs';

/** @typedef {{ directory: string, version: string, patched: boolean, env: NodeJS.ProcessEnv }} Host */
/** @type {ReadonlyMap<string, import('./mode.mjs').Mode>} */
const actions = new Map([['on', 'visual'], ['off', 'off'], ['auto', 'auto'], ['native', 'native']]);

/** @param {string} args @param {Host} host */
export async function runCommand(args, host) {
  const argument = args.trim().toLowerCase() || 'status';
  const action = actions.get(argument);
  if (action) {
    await saveMode(host.directory, action);
    const activation = host.patched ? 'Restart pi-arabic to apply it.' : 'Launch the side-by-side Pi Arabic runtime to apply it.';
    return { text: `Pi Arabic saved: ${action}. ${activation}${host.env.PI_TUI_BIDI ? ' A shell override takes precedence.' : ''}` };
  }
  if (argument !== 'status' && argument !== 'doctor') {
    return { text: 'Usage: /arabic on | off | auto | native | status | doctor', warning: true };
  }
  const saved = await readMode(host.directory);
  const runtime = host.patched ? 'Pi Arabic runtime' : 'stock Pi; diagnostic commands only';
  const mode = host.patched ? deployMode(saved, host.env) : 'not available';
  const next = host.env.PI_TUI_BIDI && host.patched ? `; running ${host.env.PI_TUI_BIDI === 'visual' ? 'visual' : host.env.PI_TUI_BIDI === 'native' ? 'native' : host.env.PI_TUI_BIDI === 'off' ? 'off' : 'auto'}` : '';
  const status = `Pi ${host.version} (${runtime})\nSaved mode: ${saved}; selected: ${mode}${next}`;
  if (argument === 'status') return { text: status };
  const { host: terminal, transport } = terminalSignals(host.env);
  const segmentation = [...new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment('گَ')].length === 1;
  return { text: `${status}\nNode ${process.versions.node}; Unicode ${process.versions.unicode}; Arabic grapheme probe: ${segmentation ? 'pass' : 'fail'}\nTerminal: ${terminal}; transport: ${transport}\nCannot query the terminal font or prove host BiDi from environment variables. Compare this sample: السَّلَامُ عَلَيْكُمْ — Python v1.2.0` };
}
