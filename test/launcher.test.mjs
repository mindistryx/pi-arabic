import assert from 'node:assert/strict';
import { test } from 'node:test';
import { planLaunch } from '../runtime/arguments.mjs';

test('a preceding agent-dir cannot bypass the self-update guard', () => {
  assert.equal(planLaunch(['--agent-dir', 'test-profile', 'update'], {}).blocked, true);
  assert.equal(planLaunch(['--agent-dir', 'test-profile', 'update', '--all'], {}).blocked, true);
  assert.equal(planLaunch(['update', '--extensions'], {}).blocked, false);
});

test('bootstrap follows Pi agent-dir precedence and ignores flags after --', () => {
  const plan = planLaunch(['--agent-dir', 'one', '--agent-dir', 'two', '--', '--agent-dir', 'literal'], { PI_CODING_AGENT_DIR: 'env' });
  assert.equal(plan.directory, 'two');
  assert.equal(plan.addExtension, true);
  assert.equal(planLaunch(['--agent-dir', 'one', 'list'], {}).addExtension, false);
});
