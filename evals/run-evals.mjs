import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NO_GEN = ' Do not generate; write files only.';
const TIMEOUT_MS = 600000;
const DISALLOWED_TOOLS = ['mcp__flow', 'mcp__claude_ai_kling_ai', 'mcp__kling_ai', 'mcp__elevenlabs', 'mcp__blender'];

export function parseScore(text) {
  const m = [...String(text).matchAll(/SCORE:\s*(\d+)(?![.\d])/g)].pop();
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 0 && n <= 10 ? n : null;
}

export function summarize(results, threshold = 8) {
  const failed = results.filter((r) => r.score === null || r.score === undefined || r.score < threshold).map((r) => r.id);
  return { passed: failed.length === 0, failed };
}

// Prompt goes first: --disallowedTools is variadic and would swallow a trailing positional.
// Credit safety: strict-mcp-config drops every configured MCP server, the deny list is a second guard.
export function buildClaudeArgs(prompt, { pluginDir, model } = {}) {
  const args = prompt != null ? ['-p', prompt] : ['-p'];
  args.push('--strict-mcp-config', '--disallowedTools', ...DISALLOWED_TOOLS, '--permission-mode', 'acceptEdits');
  // The skill reads references/ from the plugin dir, which sits outside the case cwd.
  if (pluginDir) args.push('--plugin-dir', pluginDir, '--add-dir', pluginDir);
  if (model) args.push('--model', model);
  return args;
}

export function casePrompt(c) {
  return c.input.replace(/^\/cinema\b/, '/cinema:cinema') + NO_GEN + ' If you need answers to questions, answer them yourself with "you choose".';
}

function makePlugin() {
  const dir = mkdtempSync(join(tmpdir(), 'cinema-plugin-'));
  mkdirSync(join(dir, '.claude-plugin'));
  writeFileSync(join(dir, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'cinema' }));
  const skill = join(dir, 'skills', 'cinema');
  cpSync(join(ROOT, 'skill'), skill, { recursive: true });
  mkdirSync(join(skill, 'scripts'));
  cpSync(join(ROOT, 'scripts', 'extract-frames.mjs'), join(skill, 'scripts', 'extract-frames.mjs'));
  return dir;
}

function collectFiles(dir, base = dir) {
  const out = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) out.push(...collectFiles(p, base));
    else out.push(`--- ${p.slice(base.length + 1)} ---\n${readFileSync(p, 'utf8').slice(0, 20000)}`);
  }
  return out;
}

function claude(prompt, opts, cwd) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn('claude', buildClaudeArgs(null, opts), { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
    const chunks = [];
    const errChunks = [];
    let settled = false;
    const finish = (err, out) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) rejectPromise(err);
      else resolvePromise(out);
    };
    const timer = setTimeout(() => {
      child.kill('SIGTERM');
      finish(new Error(`claude timed out after ${TIMEOUT_MS}ms`));
    }, TIMEOUT_MS);
    child.stdout.on('data', (d) => chunks.push(d));
    child.stderr.on('data', (d) => errChunks.push(d));
    child.on('error', (err) => finish(err));
    child.on('close', (code) => {
      const stdout = Buffer.concat(chunks).toString('utf8');
      if (code !== 0) {
        const stderr = Buffer.concat(errChunks).toString('utf8');
        finish(new Error(`claude exited with ${code}: ${stderr || stdout}`.slice(0, 2000)));
      } else {
        finish(null, stdout);
      }
    });
    child.stdin.end(prompt);
  });
}

async function runCase(c, pluginDir, rubric) {
  const cwd = mkdtempSync(join(tmpdir(), 'cinema-case-'));
  try {
    const stdout = await claude(casePrompt(c), { pluginDir }, cwd);
    const files = collectFiles(cwd).join('\n\n');
    const judgePrompt = `You are a strict judge. Score the skill output below against this rubric. If the skill run produced a final prompt, apply the 14 prompt checks to it. A fail on check 1, 7 or 10 caps the score at 6.\n\nRUBRIC:\n${rubric}\n\n` +
      `CASE INPUT: ${c.input}\n${c.require ? `CASE REQUIREMENT: ${c.require}\n` : ''}\nSTDOUT:\n${stdout}\n\nFILES WRITTEN:\n${files || '(none)'}\n\n` +
      'Explain briefly, then end with a final line exactly: SCORE: <integer 0-10>';
    const judgeText = await claude(judgePrompt, { model: 'sonnet' }, cwd);
    return { id: c.id, score: parseScore(judgeText), judge: judgeText, stdout, files };
  } catch (e) {
    return { id: c.id, score: null, error: String(e.message ?? e).slice(0, 2000) };
  } finally { rmSync(cwd, { recursive: true, force: true }); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.argv[2];
  const cases = JSON.parse(readFileSync(join(ROOT, 'evals', 'cases.json'), 'utf8')).filter((c) => !only || c.id === only);
  if (!cases.length) { console.error(`no eval case "${only}"`); process.exit(2); }
  const rubric = readFileSync(join(ROOT, 'skill', 'references', 'rubric.md'), 'utf8');
  const pluginDir = makePlugin();
  const results = [];
  try {
    for (const c of cases) {
      const r = await runCase(c, pluginDir, rubric);
      results.push(r);
      console.log(`${r.id}: ${r.score ?? 'null'}${r.error ? ' (error)' : ''}`);
    }
  } finally { rmSync(pluginDir, { recursive: true, force: true }); }
  const s = summarize(results);
  mkdirSync(join(ROOT, 'evals', 'results'), { recursive: true });
  const file = join(ROOT, 'evals', 'results', `${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  writeFileSync(file, JSON.stringify({ summary: s, results }, null, 2));
  console.log(s.passed ? 'PASS' : `FAIL: ${s.failed.join(', ')}`, `\nresults: ${file}`);
  process.exit(s.passed ? 0 : 1);
}
