// Kullanım: node examples/render.mjs examples/demo.html cikti.mp4 [--blur] [--fps=30]
// Sayfa window.frame(t) ve window.SURE (sn) tanımlamalı. Ses için ffmpeg ile sonradan mux edin.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';
const [, , html, out = 'cikti.mp4'] = process.argv;
const BLUR = process.argv.includes('--blur'), FPS = +(process.argv.find(a => a.startsWith('--fps=')) || '--fps=30').slice(6);
const b = await chromium.launch(), p = await b.newPage();
await p.goto('file://' + path.resolve(html)); await p.evaluate(() => document.fonts.ready);
const { w, h, sure } = await p.evaluate(() => ({ w: document.body.offsetWidth, h: document.body.offsetHeight, sure: window.SURE }));
await p.setViewportSize({ width: w, height: h });
const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(BLUR ? FPS * 3 : FPS), '-i', '-',
  ...(BLUR ? ['-vf', `tmix=frames=3,select='eq(mod(n\\,3)\\,2)',setpts=N/(${FPS}*TB)`, '-r', String(FPS)] : []),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const yaz = async t => { await p.evaluate(t => window.frame(t), t); const buf = await p.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); };
const n = Math.ceil(sure * FPS);
for (let i = 0; i < n; i++) { const t = i / FPS; if (BLUR) { await yaz(Math.max(0, t - 1 / (FPS * 8))); await yaz(t); await yaz(t + 1 / (FPS * 8)); } else await yaz(t); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('✔', out);
