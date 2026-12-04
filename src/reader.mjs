import { writeFile } from 'node:fs/promises';

// Explicit, local read-only alternative for hosts without Arabic glyph positioning.
// This is deliberately NOT a Markdown/HTML interpreter. Nothing in model output
// can load a font, follow a link, execute script, or become an HTML attribute.
/** @param {string} value */
function escape(value) { return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }

/** @param {string} text */
function render(text) {
  let fence = '';
  const rows = text.split(/\r\n|\n|\r/).map(line => {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    const code = Boolean(fence || marker);
    if (!fence && marker) fence = marker[1];
    else if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = '';
    return `<div${code ? ' class="code" dir="ltr"' : ' dir="auto"'}>${escape(line)}</div>`;
  });
  return `<!doctype html><html lang="ar"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pi Arabic · Reading view</title><style>body{margin:2rem auto;padding:0 1rem;max-width:70ch;font:1.25rem/1.9 system-ui,sans-serif}div{white-space:pre-wrap;overflow-wrap:anywhere;min-height:1lh;text-align:start}.code{font-family:monospace;white-space:pre;overflow-x:auto}</style><main>${rows.join('\n')}</main></html>`;
}

/** @param {string} path @param {ReadonlyArray<import('@earendil-works/pi-coding-agent').SessionEntry>} entries */
export async function writeReply(path, entries) {
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i];
    if (entry.type !== 'message' || entry.message.role !== 'assistant') continue;
    const reply = entry.message.content.filter(block => block.type === 'text').map(block => block.text).join('');
    if (!reply) break;
    await writeFile(path, render(reply), { flag: 'wx', mode: 0o600, encoding: 'utf8' });
    return;
  }
  throw new Error('No assistant reply with visible text.');
}
