// เรนเดอร์ภาพนิ่งตัวอย่างหลายเฟรมในครั้งเดียว (ไว้ตรวจงาน) -> out/preview/f-XXXX.png
// ใช้: node scripts/preview.mjs [compositionId] [frame,frame,...] [scale]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv[2] ?? 'OunDoomsday';
const frames = (process.argv[3] ?? Array.from({length: 30}, (_, i) => i * 120 + 60).join(',')).split(',').map(Number);
const scale = Number(process.argv[4] ?? 0.4);
const outDir = join(root, 'out', 'preview');
mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({entryPoint: join(root, 'src', 'index.ts')});
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const composition = await selectComposition({serveUrl, id, browserExecutable});
for (const frame of frames) {
  const output = join(outDir, `f-${String(frame).padStart(4, '0')}.png`);
  await renderStill({composition, serveUrl, frame, output, scale, browserExecutable});
  console.log('✓', output);
}
