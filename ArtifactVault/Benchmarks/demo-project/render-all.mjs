import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const cli = path.join(here, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
const ids = [
  'demo01-productreveal',
  'demo02-logoreveal',
  'demo03-kinetictype',
  'demo04-liquidtransition',
  'demo05-smartphoneshowcase',
  'demo06-saaspromo',
  'demo07-particlelogo',
  'demo08-premiumtechad',
  'demo09-apppromo',
];

for (const id of ids) {
  const out = path.join(here, 'output', `${id}.mp4`).replace(/\\/g, '/');
  console.log(`\n=== RENDER ${id} ===`);
  try {
    execFileSync(
      process.execPath,
      [
        cli,
        'render',
        'src/index.ts',
        id,
        out,
        '--codec=h264',
        '--crf=16',
        '--pixel-format=yuv420p',
        '--frames=0-89',
      ],
      { cwd: here, stdio: 'inherit' }
    );
    console.log(`OK ${id}`);
  } catch (e) {
    console.error(`FAILED ${id}:`, e.message);
    process.exitCode = 1;
  }
}
