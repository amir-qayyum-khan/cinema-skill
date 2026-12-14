#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = { claude: ['.claude', 'skills'], cursor: ['.cursor', 'skills'], antigravity: ['.gemini', 'config', 'skills'] };

export function installSkill({ clients = Object.keys(SKILLS_DIR), homeDir = homedir(), srcDir = ROOT } = {}) {
  for (const c of clients) if (!SKILLS_DIR[c]) throw new Error(`unknown client "${c}". Supported: ${Object.keys(SKILLS_DIR).join(', ')}`);
  const installed = [];
  for (const c of clients) {
    const dest = join(homeDir, ...SKILLS_DIR[c], 'cinema');
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(join(dest, 'scripts'), { recursive: true });
    cpSync(join(srcDir, 'skill'), dest, { recursive: true });
    cpSync(join(srcDir, 'scripts', 'extract-frames.mjs'), join(dest, 'scripts', 'extract-frames.mjs'));
    installed.push(dest);
  }
  const warnings = [];
  if (spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).error) warnings.push('ffmpeg not found: clip audit will ask for screenshots');
  return { installed, warnings };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const clients = args.flatMap((a, i) => (a === '--clients' ? [] : a.startsWith('--clients=') ? a.slice(10).split(',') : args[i - 1] === '--clients' ? a.split(',') : [a])).map((s) => s.trim()).filter(Boolean);
  try {
    const { installed, warnings } = installSkill(clients.length ? { clients } : {});
    installed.forEach((d) => console.log(`installed ${d}`));
    warnings.forEach((w) => console.warn(`warning: ${w}`));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
