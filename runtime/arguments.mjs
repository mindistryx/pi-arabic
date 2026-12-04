import { homedir } from 'node:os';
import { join } from 'node:path';

const packageCommands = new Set(['install', 'remove', 'uninstall', 'list', 'config', 'update']);
const safeUpdate = new Set(['--extensions', '--models', '--help', '-h']);

/** Mirror the pinned Pi bootstrap: remove --agent-dir pairs before dispatch and stop at --. */
export function planLaunch(args, env) {
  const beforeLiteral = [];
  let directory = env.PI_CODING_AGENT_DIR || join(homedir(), '.pi', 'agent');
  for (let index = 0; index < args.length && args[index] !== '--'; index++) {
    if (args[index] === '--agent-dir') directory = args[++index] || directory;
    else beforeLiteral.push(args[index]);
  }
  const command = beforeLiteral[0];
  const blocked = command === 'update' && (beforeLiteral.length !== 2 || !safeUpdate.has(beforeLiteral[1]));
  const addExtension = !packageCommands.has(command) && !beforeLiteral.includes('--no-extensions') && !beforeLiteral.includes('-ne');
  if (directory === '~' || /^~[/\\]/.test(directory)) directory = join(homedir(), directory.slice(2));
  return { blocked, directory, addExtension };
}
