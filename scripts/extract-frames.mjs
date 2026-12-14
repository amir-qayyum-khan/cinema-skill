import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const run = promisify(execFile);
const NO_FFMPEG = 'ffmpeg is not installed (or not found). Install it (e.g. apt install ffmpeg, brew install ffmpeg) to audit clips.';

async function ff(bin, args) {
  try {
    return await run(bin, args, { maxBuffer: 1 << 24 });
  } catch (e) {
    if (e.code === 'ENOENT') throw new Error(NO_FFMPEG);
    return e; // ffmpeg exits non-zero when run with input only; stderr still holds the info
  }
}

export async function extractFrames(clipPath, outDir, { count = 8, ffmpegPath = 'ffmpeg' } = {}) {
  const clip = resolve(clipPath);
  if (!existsSync(clip)) throw new Error(`Clip not found: ${clip}`);
  const probe = await ff(ffmpegPath, ['-hide_banner', '-i', clip]);
  const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(probe.stderr ?? '');
  if (!m) throw new Error(`Could not read the clip duration of ${clip} (Duration: N/A or not a valid video file).`);
  const dur = +m[1] * 3600 + +m[2] * 60 + +m[3];
  mkdirSync(outDir, { recursive: true });
  for (const f of readdirSync(outDir)) if (/^frame-\d+\.jpg$/.test(f)) rmSync(join(outDir, f));
  const out = [];
  for (let i = 0; i < count; i++) {
    const file = join(outDir, `frame-${String(i + 1).padStart(2, '0')}.jpg`);
    const t = ((i + 0.5) * dur) / count; // centre of each slice, so the first/last frame are never black fades
    const r = await ff(ffmpegPath, ['-y', '-v', 'error', '-ss', t.toFixed(3), '-i', clip, '-frames:v', '1', '-q:v', '2', file]);
    if (r.code !== undefined || !existsSync(file)) throw new Error(`ffmpeg failed extracting frame ${i + 1} from ${clip}: ${r.stderr ?? ''}`.trim());
    out.push(file);
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [clip, outDir = 'cinema-out/frames'] = process.argv.slice(2);
  if (!clip) { console.error('usage: node scripts/extract-frames.mjs <clip> [outDir]'); process.exit(2); }
  try { console.log((await extractFrames(clip, outDir)).join('\n')); }
  catch (e) { console.error(e.message); process.exit(1); }
}
