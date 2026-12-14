import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { extractFrames } from '../scripts/extract-frames.mjs';

const hasFfmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

test('extracts 8 jpgs from a clip with spaces in its path', { skip: !hasFfmpeg && 'ffmpeg not installed' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'cinema-frames-'));
  try {
    const clip = join(dir, 'clip with space.mp4');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'testsrc=duration=4:size=320x240:rate=10', '-pix_fmt', 'yuv420p', clip]);
    const frames = await extractFrames(clip, join(dir, 'out dir'));
    assert.equal(frames.length, 8);
    for (const f of frames) { assert.match(f, /\.jpg$/); assert.ok(existsSync(f)); }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('missing file rejects with not found', async () => {
  await assert.rejects(extractFrames('/nonexistent/clip.mp4', tmpdir()), /not found/);
});

test('missing ffmpeg rejects with install message', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'cinema-frames-'));
  try {
    const clip = join(dir, 'c.mp4');
    execFileSync('node', ['-e', `require('fs').writeFileSync(process.argv[1],'x')`, clip]);
    await assert.rejects(extractFrames(clip, dir, { ffmpegPath: '/nonexistent/ffmpeg' }), /ffmpeg is not installed/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
