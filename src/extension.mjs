import { getAgentDir, VERSION } from '@earendil-works/pi-coding-agent';
import * as tui from '@earendil-works/pi-tui';
import { runCommand } from './command.mjs';

/** @param {import('@earendil-works/pi-coding-agent').ExtensionAPI} pi */
export default function piArabic(pi) {
  pi.registerCommand('arabic', {
    description: 'Arabic terminal rendering preferences and diagnostics',
    handler: async (args, ctx) => {
      if (ctx.mode !== 'tui') return;
      try {
        const patched = VERSION === '1.8.0' && Reflect.get(tui, 'PI_ARABIC_TUI_API') === 1;
        const result = await runCommand(args, { directory: getAgentDir(), version: VERSION, patched, env: process.env });
        ctx.ui.notify(result.text, result.warning ? 'warning' : 'info');
      } catch {
        ctx.ui.notify('Pi Arabic could not read or change its profile configuration. Check the profile permissions.', 'error');
      }
    },
  });
}
