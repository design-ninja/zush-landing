#!/usr/bin/env node
// Prepares the recordings in media/videos for the web. Requires ffmpeg.
//
//   pnpm media:encode [--force]
//
// 1. Recordings above the H.264 level iOS can decode are re-encoded in place.
//    x264 `veryslow` + `animation` keeps 16 reference frames, which at 1440p
//    means level 6.0; five reference frames bring it down to 5.0.
// 2. Recordings rendered by DemoVideo get a 720p copy in media/videos/mobile,
//    small enough to autoplay on phones. --force rebuilds existing copies.
//
// Run `pnpm media:upload` afterwards.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { h264Level, MAX_H264_LEVEL } from './lib/h264-level.mjs';

const videosRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../media/videos');
const force = process.argv.includes('--force');
const CONCURRENCY = 3;
// Every asset passed to DemoVideo; check-html-smoke.mjs fails if one lacks a copy.
const MOBILE_SOURCES =
  /^(?:(?:windows\/)?(?:folder-sorting-demo|video-rename-demo)-(?:light|dark)|demo-(?:light|dark)|windows\/zush-batch-rename(?:-dark)?)\.mp4$/;

const X264 = ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryslow', '-tune', 'animation'];
const DESKTOP = [...X264, '-refs', '5', '-crf', '24', '-maxrate', '1500k', '-bufsize', '3000k'];
const MOBILE = [
  '-vf', 'scale=1280:720:flags=lanczos',
  ...X264, '-refs', '4', '-crf', '27', '-maxrate', '900k', '-bufsize', '1800k',
];

function ffmpeg(input, options, output) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      'ffmpeg',
      ['-nostdin', '-y', '-v', 'error', '-i', input, ...options, '-movflags', '+faststart', '-an', output],
      { stdio: 'inherit' },
    );
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg failed on ${input}`))));
  });
}

async function encode(input, options, output) {
  const before = (await stat(input)).size;
  const temporary = `${output}.tmp.mp4`;
  await mkdir(path.dirname(output), { recursive: true });
  try {
    await ffmpeg(input, options, temporary);
    await rename(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }
  const after = await readFile(output);
  console.log(
    `${path.relative(videosRoot, output)}  ${(before / 1e6).toFixed(2)} -> ${(after.length / 1e6).toFixed(2)} MB, level ${h264Level(after) / 10}`,
  );
}

const recordings = (await readdir(videosRoot, { recursive: true }))
  .map((file) => file.split(path.sep).join('/'))
  .filter((file) => file.endsWith('.mp4') && !file.startsWith('mobile/'));

const queue = recordings.map((file) => async () => {
  const source = path.join(videosRoot, file);
  const mobile = path.join(videosRoot, 'mobile', file);
  // The phone copy comes first, from the original rather than the re-encode.
  if (MOBILE_SOURCES.test(file) && (force || !existsSync(mobile))) await encode(source, MOBILE, mobile);
  if (h264Level(await readFile(source)) > MAX_H264_LEVEL) await encode(source, DESKTOP, source);
});

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await job();
  }),
);
