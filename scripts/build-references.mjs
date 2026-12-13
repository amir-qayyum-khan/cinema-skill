import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadCatalogue, validateCatalogue } from './lib/catalogue.mjs';

const HEADER = '<!-- GENERATED from catalogue/ - do not edit -->';
const TARGETS = ['kling', 'flow', 'runway', 'general'];
const short = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const link = (s) => `[${short(s.url)}](${s.url})`;

function renderEntry(e) {
  const L = [`## ${e.name} (${e.id})`, `- Definition: ${e.definition}`, `- Effect: ${e.effect}`, `- Use when: ${e.when_to_use}`, `- Phrasing: ${e.phrasing}`];
  for (const [t, n] of Object.entries(e.tool_notes ?? {})) L.push(`- ${t}: ${n}`);
  if (e.mistakes?.length) L.push(`- Mistakes: ${e.mistakes.join(' | ')}`);
  if (e.intensity) L.push('- Intensity:', ...e.intensity.map((i) => `  - ${i.level}: ${i.phrasing}`));
  if (e.ask) L.push(`- Ask: ${e.ask.question} Options: ${e.ask.options.join(' / ')}`);
  L.push(`- Example: ${e.example_prompt}`, `- Sources: ${e.sources.map(link).join(', ')}`);
  return L.join('\n');
}

const list = (v) => (Array.isArray(v) ? v.join('; ') : typeof v === 'object' ? Object.entries(v).map(([k, x]) => `${k}: ${x}`).join('; ') : String(v));

function renderTool(name, t, entries) {
  const L = [`# Target: ${name}`, ''];
  for (const [k, label] of [['order', 'Prompt order'], ['max_words', 'Max words'], ['negative_prompt', 'Negative prompt'], ['durations', 'Durations'], ['aspects', 'Aspects'], ['special_controls', 'Special controls'], ['models', 'Models']])
    if (t[k] !== undefined) L.push(`- ${label}: ${list(t[k])}`);
  if (t.notes?.length) L.push('', '## Notes', ...t.notes.map((n) => `- ${n}`));
  L.push('', '## Sources (facts verified on the date shown)', ...t.sources.map((s) => `- ${s.title}: ${s.url} (verified_on ${s.verified_on})`));
  const tn = entries.filter((e) => e.tool_notes?.[name]);
  if (tn.length) L.push('', `## Catalogue entries with ${name}-specific notes`, ...tn.map((e) => `- ${e.name} (${e.id}): ${e.tool_notes[name]}`));
  return L.join('\n');
}

export function buildReferences(catDir, outDir) {
  const cat = loadCatalogue(catDir);
  const errs = validateCatalogue(cat, { minTotal: 0 });
  if (errs.length) throw new Error(`Catalogue invalid, not building:\n${errs.join('\n')}`);
  mkdirSync(outDir, { recursive: true });
  const written = [];
  const index = [];
  const put = (name, body, desc) => {
    const p = join(outDir, name);
    writeFileSync(p, `${HEADER}\n\n${body}\n`);
    written.push(p);
    index.push(`- ${name}: ${desc}`);
  };
  const cats = [...new Set(cat.entries.map((e) => e._file))];
  for (const c of cats) {
    const es = cat.entries.filter((e) => e._file === c);
    put(`${c}.md`, `# ${c} (${es.length} entries)\n\n${es.map(renderEntry).join('\n\n')}`, `${es.length} ${c} entries; read when choosing or auditing ${c}.`);
  }
  for (const t of TARGETS) if (cat.tools[t]) put(`tool-${t}.md`, renderTool(t, cat.tools[t], cat.entries), `${t} prompt format, limits and ${t}-specific notes; read when the target is ${t}.`);
  const names = (id) => cat.byId.get(id)?.name ?? id;
  put('conflicts.md', `# Conflicting choices\n\n${cat.conflicts.map((c) => `- ${names(c.a)} (${c.a}) vs ${names(c.b)} (${c.b}): ${c.reason} Fix: ${c.fix}`).join('\n')}`, 'pairs of choices that contradict; read before finalising a prompt.');
  const body = `# Reference index\n\n${index.join('\n')}`;
  const p = join(outDir, 'index.md');
  writeFileSync(p, `${HEADER}\n\n${body}\n- index.md: this file.\n`);
  written.push(p);
  return written;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  try { console.log(buildReferences(join(root, 'catalogue'), join(root, 'skill', 'references')).join('\n')); }
  catch (e) { console.error(e.message); process.exit(1); }
}
