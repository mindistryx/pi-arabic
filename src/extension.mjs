import { getAgentDir, VERSION } from '@earendil-works/pi-coding-agent';
import * as tui from '@earendil-works/pi-tui';
import { runCommand } from './command.mjs';
import { join } from 'node:path';
import { writeReply } from './reader.mjs';

/** @param {import('@earendil-works/pi-coding-agent').ExtensionAPI} pi */
export default function piArabic(pi) {
  pi.registerCommand('arabic', {
    description: 'Arabic terminal rendering preferences and diagnostics',
    handler: async (args, ctx) => {
      if (ctx.mode !== 'tui') return;
      try {
        const patched = VERSION === '1.8.0' && Reflect.get(tui, 'PI_ARABIC_TUI_API') === 1;
        if (/^read(?:\s|$)/i.test(args.trim())) {
          if (!patched) return ctx.ui.notify('Reading view requires the Pi Arabic runtime.', 'warning');
          const file = /^read\s+([a-z0-9_-]{1,64}\.html)$/i.exec(args.trim())?.[1];
          if (!file || /^(?:con|aux|prn|nul|(?:com|lpt)\d)\./i.test(file)) {
            return ctx.ui.notify('Usage: /arabic read NAME.html — saves the visible last reply to a NEW local file in the working directory. Open it yourself and delete when finished.', 'warning');
          }
          try { await writeReply(join(ctx.cwd, file), ctx.sessionManager.getBranch()); }
          catch { return ctx.ui.notify('No reading view written. Check for a visible reply, a new filename, and write permission.', 'warning'); }
          return ctx.ui.notify(`Saved ${file} in the working directory. Open it locally; delete it when finished.`, 'info');
        }
        const result = await runCommand(args, { directory: getAgentDir(), version: VERSION, patched, env: process.env });
        ctx.ui.notify(result.text, result.warning ? 'warning' : 'info');
      } catch {
        ctx.ui.notify('Pi Arabic could not read or change its profile configuration. Check the profile permissions.', 'error');
      }
    },
  });
}
