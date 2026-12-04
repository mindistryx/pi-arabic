import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export const configName = 'pi-arabic.json';
/** @typedef {'auto' | 'visual' | 'native' | 'off'} Mode */

/** @param {unknown} value @returns {value is Mode} */
export function isMode(value) {
  return value === 'auto' || value === 'visual' || value === 'native' || value === 'off';
}

/** @param {string} directory @returns {Promise<Mode>} */
export async function readMode(directory) {
  try {
    const candidate = JSON.parse(await readFile(join(directory, configName), 'utf8'))?.mode;
    return isMode(candidate) ? candidate : 'auto';
  } catch (error) {
    if (error instanceof SyntaxError || /** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') return 'auto';
    throw error;
  }
}

/** @param {string} directory @param {Mode} mode */
export async function saveMode(directory, mode) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const target = join(directory, configName);
  const temporary = `${target}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, `${JSON.stringify({ mode }, null, 2)}\n`, { flag: 'wx', mode: 0o600 });
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
}

/** @param {Mode} saved @param {NodeJS.ProcessEnv} env @returns {Mode} */
export function deployMode(saved, env) {
  return isMode(env.PI_TUI_BIDI) ? env.PI_TUI_BIDI : saved;
}

/** @param {NodeJS.ProcessEnv} env */
export function terminalSignals(env) {
  const transport = [env.SSH_CONNECTION && 'SSH', env.TMUX && 'tmux', env.STY && 'screen'].filter(Boolean).join(', ');
  const host = env.WT_SESSION ? 'Windows Terminal' : env.TERM_PROGRAM === 'vscode' ? 'VS Code'
    : env.VTE_VERSION ? 'VTE signal' : 'not detected';
  return { host, transport: transport || 'none reported' };
}
