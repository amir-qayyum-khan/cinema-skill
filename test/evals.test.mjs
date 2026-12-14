import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseScore, summarize, buildClaudeArgs, casePrompt } from '../evals/run-evals.mjs';

test('parseScore', () => {
  assert.equal(parseScore('blah\nSCORE: 9'), 9);
  assert.equal(parseScore('no score'), null);
  assert.equal(parseScore('SCORE: 11'), null);
  assert.equal(parseScore('SCORE: 8.5'), null);
  assert.equal(parseScore('SCORE: 9.0'), null);
});

test('summarize', () => {
  assert.deepEqual(summarize([{ id: 'a', score: 9 }, { id: 'b', score: 7 }]), { passed: false, failed: ['b'] });
  assert.deepEqual(summarize([{ id: 'a', score: null }]), { passed: false, failed: ['a'] });
  assert.equal(summarize([{ id: 'a', score: 8 }]).passed, true);
});

test('claude args block generation MCPs', () => {
  const expectedDenied = [
    'mcp__flow',
    'mcp__claude_ai_kling_ai',
    'mcp__kling_ai',
    'mcp__elevenlabs',
    'mcp__blender',
  ];
  for (const opts of [{ pluginDir: '/x' }, { model: 'sonnet' }]) {
    const a = buildClaudeArgs('hi', opts);
    assert.ok(a.includes('--strict-mcp-config'));
    const i = a.indexOf('--disallowedTools');
    assert.ok(i > a.indexOf('hi'), 'prompt must precede the variadic flag');
    assert.deepEqual(a.slice(i + 1, i + 1 + expectedDenied.length), expectedDenied);
  }
  const stdinArgs = buildClaudeArgs(null, { model: 'sonnet' });
  assert.equal(stdinArgs[0], '-p');
  assert.equal(stdinArgs.includes('hi'), false);
  assert.ok(stdinArgs.indexOf('--disallowedTools') > 0);
});

test('case prompt namespaces the command and forbids generation', () => {
  const p = casePrompt({ input: '/cinema kling "x"' });
  assert.match(p, /^\/cinema:cinema kling/);
  assert.match(p, /Do not generate; write files only\./);
});
