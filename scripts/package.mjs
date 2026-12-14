#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { stdio: 'inherit', ...opts });

if (run(process.execPath, [join(root, 'scripts', 'build-references.mjs')]).status !== 0) {
  console.error('build failed; not packaging');
  process.exit(1);
}
const stage = mkdtempSync(join(tmpdir(), 'cinema-pkg-'));
const layout = join(stage, 'cinema');
mkdirSync(join(layout, 'scripts'), { recursive: true });
cpSync(join(root, 'skill'), layout, { recursive: true });
cpSync(join(root, 'scripts', 'extract-frames.mjs'), join(layout, 'scripts', 'extract-frames.mjs'));
mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', 'cinema.zip');
rmSync(out, { force: true });
const z = run('zip', ['-rq', out, 'cinema'], { cwd: stage });
rmSync(stage, { recursive: true, force: true });
if (z.error?.code === 'ENOENT') { console.error('zip not found: install the system zip tool and re-run'); process.exit(1); }
if (z.status !== 0) process.exit(1);
console.log(`wrote ${out}`);
