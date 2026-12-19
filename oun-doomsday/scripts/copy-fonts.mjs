// คัดลอกไฟล์ฟอนต์ Kanit (ไทย + ละติน) จาก @fontsource/kanit มาไว้ใน public/fonts
// เพื่อให้เรนเดอร์ได้แบบออฟไลน์ ไม่ต้องพึ่ง Google Fonts ตอน render
import {copyFileSync, mkdirSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', '@fontsource', 'kanit', 'files');
const dst = join(root, 'public', 'fonts');
mkdirSync(dst, {recursive: true});
const weights = [400, 600, 800];
const subsets = ['thai', 'latin'];
for (const w of weights) {
  for (const s of subsets) {
    const name = `kanit-${s}-${w}-normal.woff2`;
    const from = join(src, name);
    if (!existsSync(from)) {
      console.error('ไม่พบไฟล์ฟอนต์:', from, '\nรัน npm install ก่อน');
      process.exit(1);
    }
    copyFileSync(from, join(dst, name));
    console.log('✓', name);
  }
}
