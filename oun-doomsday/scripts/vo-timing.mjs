// สร้างไทม์ไลน์ 30 ซีนให้ตรงกับเสียงพากย์ (public/voiceover.wav)
// หลักการ: หาช่วงเงียบ (เว้นวรรคระหว่างประโยค) ด้วย ffmpeg silencedetect
// แล้ววางจุดตัดซีนทั้ง 29 จุดไว้ที่ "กลางช่วงเงียบ" ที่ใกล้กับจุดแบ่งเท่า ๆ กันมากที่สุด
// ผลลัพธ์: src/vo-timing.json  -> {fps, totalFrames, durations[30], cuts[]}
// ถ้าอยากจัดเอง แก้ตัวเลข durations ในไฟล์ json ได้โดยตรง (หน่วย = เฟรม @60fps)
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const wav = process.argv[2] ?? join(root, 'public', 'voiceover.wav');
const FPS = 60;
const SCENES = 30;
const MIN_SCENE_SEC = 2.0;

const probe = execFileSync('ffprobe', [
  '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav,
]).toString().trim();
const total = parseFloat(probe);

let log = '';
try {
  execFileSync('ffmpeg', ['-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-35dB:d=0.35', '-f', 'null', '-'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
} catch (e) {
  log = String(e.stderr ?? '');
}
if (!log) {
  log = execFileSync('sh', ['-c', `ffmpeg -hide_banner -i "${wav}" -af silencedetect=noise=-35dB:d=0.35 -f null - 2>&1`]).toString();
}

const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
const gaps = starts.slice(0, ends.length).map((s, i) => ({s, e: ends[i], mid: (s + ends[i]) / 2}));

const cuts = [];
let prev = 0;
for (let k = 1; k < SCENES; k++) {
  const target = (total * k) / SCENES;
  const remaining = SCENES - k;
  const candidates = gaps.filter(
    (g) => g.mid > prev + MIN_SCENE_SEC && g.mid < total - remaining * MIN_SCENE_SEC && !cuts.includes(g.mid),
  );
  let best = target;
  if (candidates.length) {
    best = candidates.reduce((a, b) => (Math.abs(b.mid - target) < Math.abs(a.mid - target) ? b : a)).mid;
    if (Math.abs(best - target) > total / SCENES) best = Math.max(target, prev + MIN_SCENE_SEC);
  }
  cuts.push(best);
  prev = best;
}

const totalFrames = Math.ceil(total * FPS) + FPS; // +1 วิ ให้ภาพค้างหลังเสียงจบ
const frameCuts = cuts.map((c) => Math.round(c * FPS));
const bounds = [0, ...frameCuts, totalFrames];
const durations = bounds.slice(1).map((b, i) => b - bounds[i]);

writeFileSync(
  join(root, 'src', 'vo-timing.json'),
  JSON.stringify({fps: FPS, audioSeconds: total, totalFrames, cutsSeconds: cuts.map((c) => +c.toFixed(3)), durations}, null, 2) + '\n',
);
console.log(`เสียงยาว ${total.toFixed(2)} วิ -> ${totalFrames} เฟรม`);
durations.forEach((d, i) => console.log(`ซีน ${String(i + 1).padStart(2, '0')}: ${(bounds[i] / FPS).toFixed(2)}s - ${(bounds[i + 1] / FPS).toFixed(2)}s (${d} เฟรม)`));
