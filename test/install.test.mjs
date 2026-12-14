import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { installSkill } from '../install.mjs';

const home = () => mkdtempSync(join(tmpdir(), 'cinema-inst-'));

test('installs into all three clients', () => {
  const h = home();
  const { installed } = installSkill({ clients: ['claude', 'cursor', 'antigravity'], homeDir: h });
  assert.equal(installed.length, 3);
  assert.ok(existsSync(join(h, '.claude/skills/cinema/SKILL.md')));
  assert.ok(existsSync(join(h, '.cursor/skills/cinema/scripts/extract-frames.mjs')));
  assert.ok(existsSync(join(h, '.gemini/config/skills/cinema/references/index.md')));
});

test('re-install overwrites without error', () => {
  const h = home();
  installSkill({ clients: ['claude'], homeDir: h });
  assert.doesNotThrow(() => installSkill({ clients: ['claude'], homeDir: h }));
});

test('unknown client throws', () => {
  assert.throws(() => installSkill({ clients: ['vim'], homeDir: home() }), /unknown client/);
});

test('defaults to all clients', () => {
  const h = home();
  assert.equal(installSkill({ homeDir: h }).installed.length, 3);
});
