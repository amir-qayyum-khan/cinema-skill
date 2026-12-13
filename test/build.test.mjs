import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { buildReferences } from '../scripts/build-references.mjs';

const fx = (p) => fileURLToPath(new URL(`./fixtures/${p}`, import.meta.url));
const today = new Date('2026-12-13');
const HEADER = '<!-- GENERATED from catalogue/ - do not edit -->';

test('good fixture builds files with header and index', () => {
  const out = mkdtempSync(join(tmpdir(), 'cinema-build-'));
  try {
    writeFileSync(join(out, 'rubric.md'), 'hand written');
    const files = buildReferences(fx('catalogue-good'), out, { today });
    const index = readFileSync(join(out, 'index.md'), 'utf8');
    for (const f of files) {
      assert.ok(existsSync(f));
      assert.ok(readFileSync(f, 'utf8').startsWith(HEADER), f);
      if (basename(f) !== 'index.md') assert.ok(index.includes(basename(f)), `index lists ${f}`);
    }
    for (const n of ['atmosphere.md', 'lenses.md', 'conflicts.md', 'tool-general.md'])
      assert.ok(files.some((f) => basename(f) === n), n);
    assert.equal(readFileSync(join(out, 'rubric.md'), 'utf8'), 'hand written');
  } finally { rmSync(out, { recursive: true, force: true }); }
});

test('bad fixture throws', () => {
  const out = mkdtempSync(join(tmpdir(), 'cinema-build-'));
  try { assert.throws(() => buildReferences(fx('catalogue-bad/no-sources'), out, { today }), /sources/); }
  finally { rmSync(out, { recursive: true, force: true }); }
});

test('entry markdown includes intensity, ask, tool_notes, example; index lists hand-written files', () => {
  const out = mkdtempSync(join(tmpdir(), 'cinema-build-'));
  try {
    buildReferences(fx('catalogue-good'), out, { today });
    const md = readFileSync(join(out, 'atmosphere.md'), 'utf8');
    for (const s of ['l1: p1', 'l3: p3', 'How thick is the fog?', 'Thin / Thick', 'fog note for general', 'x']) assert.ok(md.includes(s), s);
    const index = readFileSync(join(out, 'index.md'), 'utf8');
    for (const n of ['rubric.md', 'questions.md', 'output.md']) assert.ok(index.includes(n), n);
  } finally { rmSync(out, { recursive: true, force: true }); }
});
