// สร้างไฟล์ซับไตเติล + คิวชีตไทม์โค้ด สำหรับซิงค์เสียงพากย์
// ผลลัพธ์:
//   out/subtitles-60s.srt         (เวอร์ชัน 60 วิ ซีนละ 2 วิ)
//   out/subtitles-voiceover.srt   (เวอร์ชันซิงค์เสียงพากย์ ตาม src/vo-timing.json)
//   out/cue-sheet.md              (ตารางไทม์โค้ดทุกซีน ทั้งสองเวอร์ชัน)
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const scenes = JSON.parse(readFileSync(join(root, 'src', 'scenes-data.json'), 'utf8'));
const vo = JSON.parse(readFileSync(join(root, 'src', 'vo-timing.json'), 'utf8'));
const FPS = 60;
mkdirSync(join(root, 'out'), {recursive: true});

const srtTime = (frame) => {
  const ms = Math.round((frame / FPS) * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`;
};
const tc = (frame) => {
  const s = Math.floor(frame / FPS);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}.${String(frame % FPS).padStart(2, '0')}f`;
};

const build = (durations) => {
  let acc = 0;
  return scenes.map((sc, i) => {
    const start = acc;
    acc += durations[i];
    return {...sc, start, end: acc};
  });
};

const writeSrt = (name, rows) => {
  const body = rows
    .map((r, i) => `${i + 1}\n${srtTime(r.start)} --> ${srtTime(r.end - 1)}\n${r.caption}\n`)
    .join('\n');
  writeFileSync(join(root, 'out', name), body);
  console.log('✓ out/' + name);
};

const a = build(scenes.map(() => 120));
const b = build(vo.durations);
writeSrt('subtitles-60s.srt', a);
writeSrt('subtitles-voiceover.srt', b);

let md = '# คิวชีต "เมื่ออ้วนดูดูมเดย์จบ"\n\n';
md += '| ซีน | 60s (เริ่ม–จบ) | เฟรม 60s | Voiceover (เริ่ม–จบ) | เฟรม VO | ภาพ | โทน/สภาพอากาศ | ซับ/บทไกด์ |\n|---|---|---|---|---|---|---|---|\n';
a.forEach((r, i) => {
  md += `| ${String(r.id).padStart(2, '0')} | ${tc(r.start)}–${tc(r.end)} | ${r.start}–${r.end - 1} | ${tc(b[i].start)}–${tc(b[i].end)} | ${b[i].start}–${b[i].end - 1} | ${r.title} | ${r.mood} | ${r.caption} |\n`;
});
writeFileSync(join(root, 'out', 'cue-sheet.md'), md);
console.log('✓ out/cue-sheet.md');
