import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const SPECIAL = new Set(['conflicts', 'tools']);
const DAY = 86400000;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TEXT = ['name', 'definition', 'effect', 'when_to_use', 'phrasing', 'example_prompt'];

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

export function loadCatalogue(dir) {
  const entries = [];
  let conflicts = [];
  let tools = {};
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.json')).sort()) {
    const name = basename(f, '.json');
    const data = readJson(join(dir, f));
    if (name === 'conflicts') conflicts = data;
    else if (name === 'tools') tools = data;
    else for (const e of data) entries.push({ ...e, _file: name });
  }
  const byId = new Map();
  for (const e of entries) if (!byId.has(e.id)) byId.set(e.id, e);
  return { entries, byId, conflicts, tools };
}

function checkSources(label, sources, errs, today, maxAgeDays) {
  if (!Array.isArray(sources) || sources.length < 1) {
    errs.push(`${label}: sources missing (need >= 1)`);
    return;
  }
  for (const s of sources) {
    if (!s || typeof s.url !== 'string' || !/^https?:\/\//.test(s.url) || !s.title) {
      errs.push(`${label}: source needs url and title`);
      continue;
    }
    const t = DATE.test(s.verified_on ?? '') ? Date.parse(s.verified_on) : NaN;
    if (Number.isNaN(t)) errs.push(`${label}: source verified_on must be YYYY-MM-DD (${s.url})`);
    else if (t > today + DAY) errs.push(`${label}: verified_on in the future (${s.url})`);
    else if ((today - t) / DAY > maxAgeDays) errs.push(`${label}: stale source ${s.url} verified_on ${s.verified_on}`);
  }
}

export function validateCatalogue(cat, { minTotal = 0, maxAgeDays = 365, today = new Date() } = {}) {
  const errs = [];
  const now = today.getTime();
  const seen = new Set();
  for (const e of cat.entries) {
    const label = e.id ?? '(no id)';
    if (typeof e.id !== 'string' || !KEBAB.test(e.id)) errs.push(`${label}: id must be kebab-case`);
    else if (seen.has(e.id)) errs.push(`${label}: duplicate id`);
    else seen.add(e.id);
    if (e.category !== e._file) errs.push(`${label}: category "${e.category}" must equal file name "${e._file}"`);
    for (const k of TEXT) if (typeof e[k] !== 'string' || !e[k].trim()) errs.push(`${label}: ${k} missing`);
    if (!Array.isArray(e.mistakes)) errs.push(`${label}: mistakes must be an array`);
    if (e.category === 'atmosphere' || e.intensity !== undefined) {
      const ok = Array.isArray(e.intensity) && e.intensity.length >= 3 && e.intensity.every((i) => i?.level && i?.phrasing);
      if (!ok) errs.push(`${label}: intensity needs >= 3 levels with level and phrasing`);
    }
    if (e.ask !== undefined) {
      const o = e.ask?.options;
      if (!e.ask?.question || !Array.isArray(o) || o.length < 2 || o.length > 4) errs.push(`${label}: ask needs question and 2-4 options`);
    }
    checkSources(label, e.sources, errs, now, maxAgeDays);
  }
  for (const c of cat.conflicts) {
    for (const k of ['a', 'b']) if (!cat.byId.has(c[k])) errs.push(`conflict ${c.a}/${c.b}: unknown id "${c[k]}"`);
    if (!c.reason || !c.fix) errs.push(`conflict ${c.a}/${c.b}: reason and fix required`);
  }
  for (const [name, t] of Object.entries(cat.tools)) checkSources(`tools.${name}`, t.sources, errs, now, maxAgeDays);
  if (cat.entries.length < minTotal) errs.push(`total entries ${cat.entries.length} < required ${minTotal}`);
  return errs;
}
