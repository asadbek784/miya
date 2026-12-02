// render-nova-pay.mjs — nova-pay-promo.html → haqiqiy MP4 (1920x1080, 60fps, 30.0s, AAC stereo)
// Usul: sahifa timeline'ini har kadrda tl.time(t) bilan aniq vaqtga o'tkazib PNG olinadi,
// audio esa sahifadagi OfflineAudioContext buferidan (48kHz) olinadi. Ikkalasi ffmpeg'ga uzatiladi.
//
// Ishlatish (env o'zgaruvchilar ixtiyoriy, default — shu mashina):
//   PW_CORE   = playwright-core papkasi (npm i playwright-core)
//   CHROME    = chrome.exe yo'li (ms-playwright chromium)
//   FFMPEG    = ffmpeg.exe yo'li
//   OUT       = chiqish MP4 yo'li
//   node tools/render-nova-pay.mjs

import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..');

const PW_CORE = process.env.PW_CORE || 'C:/Users/AliCom/AppData/Local/Temp/novapay-tools/node_modules/playwright-core';
const CHROME = process.env.CHROME || `${os.homedir()}/AppData/Local/ms-playwright/chromium-1228/chrome-win64/chrome.exe`;
const FFMPEG = process.env.FFMPEG || 'D:/TEYNEX/VideoStudio/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe';
const HTML = resolve(repo, 'nova-pay-promo.html');
const OUT = resolve(process.env.OUT || join(repo, 'renders', 'nova-pay-promo-1920x1080-60fps.mp4'));

const W = 1920, H = 1080, FPS = 60, DUR = 30, SR = 48000;
const FRAMES = FPS * DUR; // 1800

const { chromium } = require(PW_CORE);
const tmp = join(os.tmpdir(), 'novapay-render');
await mkdir(tmp, { recursive: true });
await mkdir(dirname(OUT), { recursive: true });
const audioRaw = join(tmp, 'audio-s16le-48k-stereo.raw');

const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', e => log('PAGE ERROR', e.message));
  page.on('console', m => { if (m.type() === 'error') log('CONSOLE', m.text()); });

  await page.goto(pathToFileURL(HTML).href, { waitUntil: 'load', timeout: 60000 });
  // audio buferi OfflineAudioContext'da render bo'ladi (bir necha soniya); rAF emas, interval bilan kutamiz
  await page.waitForFunction(() => !!(window.__audio && window.__audio.ready && window.__tl), null, { timeout: 180000, polling: 500 });
  await page.evaluate(() => document.fonts.ready);
  // Record mode: boshqaruv paneli kadrga tushmasin
  await page.addStyleTag({ content: '#controls,#ctrl-hotspot{display:none!important} html,body{cursor:none!important}' });

  const dur = await page.evaluate(() => window.__tl.duration());
  if (Math.abs(dur - DUR) > 1e-6) throw new Error(`timeline duration ${dur} != ${DUR}`);
  log('timeline duration =', dur);

  // ---- audio: OfflineAudioContext buferi → s16le interleaved ----
  const info = await page.evaluate(() => {
    const b = window.__audio.buf;
    const L = b.getChannelData(0), R = b.numberOfChannels > 1 ? b.getChannelData(1) : L;
    const out = new Int16Array(L.length * 2);
    for (let i = 0; i < L.length; i++) {
      out[2 * i]     = Math.max(-1, Math.min(1, L[i])) * 32767;
      out[2 * i + 1] = Math.max(-1, Math.min(1, R[i])) * 32767;
    }
    let bin = ''; const u8 = new Uint8Array(out.buffer); const CH = 0x8000;
    for (let i = 0; i < u8.length; i += CH) bin += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return { sr: b.sampleRate, len: L.length, ch: b.numberOfChannels, b64: btoa(bin) };
  });
  if (info.sr !== SR) throw new Error(`audio sampleRate ${info.sr} != ${SR}`);
  await writeFile(audioRaw, Buffer.from(info.b64, 'base64'));
  log(`audio: ${info.len} samples @${info.sr}Hz, ${info.ch}ch → ${audioRaw}`);

  // ---- ffmpeg: PNG kadrlar (stdin) + audio (fayl) → MP4 ----
  const ff = spawn(FFMPEG, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', audioRaw,
    '-map', '0:v:0', '-map', '1:a:0',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p',
    '-r', String(FPS), '-g', String(FPS * 2),
    '-c:a', 'aac', '-b:a', '192k', '-ar', String(SR), '-ac', '2',
    '-t', String(DUR), '-movflags', '+faststart',
    OUT,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffExit = once(ff, 'close');

  // ---- kadrlar: har biri aniq t = i/60 s ----
  const t0 = Date.now();
  for (let i = 0; i < FRAMES; i++) {
    await page.evaluate(t => { window.__tl.time(t); }, i / FPS);
    const png = await page.screenshot({ type: 'jpeg', quality: 100, animations: 'allow', caret: 'hide' });
    if (!ff.stdin.write(png)) await once(ff.stdin, 'drain');
    if (i % 300 === 0) log(`frame ${i}/${FRAMES} t=${(i / FPS).toFixed(3)}s`);
  }
  ff.stdin.end();
  const [code] = await ffExit;
  if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
  log(`done in ${((Date.now() - t0) / 1000).toFixed(0)}s → ${OUT}`);
} finally {
  await browser.close();
  await rm(audioRaw, { force: true });
}
if (!existsSync(OUT)) throw new Error('output missing');
