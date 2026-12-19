// Shape Morphing: แปลงรูปทรงหลายเหลี่ยม -> สุ่มตัวอย่างจุดเท่ากัน -> lerp ทีละจุด
export type Pt = [number, number];

const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** resample โพลิกอนปิดให้มี n จุดระยะห่างเท่ากัน */
export const resample = (poly: Pt[], n: number): Pt[] => {
  const pts = [...poly, poly[0]];
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = dist(pts[i], pts[i + 1]);
    segs.push(d);
    total += d;
  }
  const out: Pt[] = [];
  let seg = 0;
  let acc = 0;
  for (let k = 0; k < n; k++) {
    const target = (k / n) * total;
    while (seg < segs.length - 1 && acc + segs[seg] < target) {
      acc += segs[seg];
      seg++;
    }
    const t = segs[seg] === 0 ? 0 : (target - acc) / segs[seg];
    const a = pts[seg];
    const b = pts[seg + 1];
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
};

/** หมุนลำดับจุดของ b ให้เริ่มที่จุดที่ใกล้กับ a[0] ที่สุด เพื่อมอร์ฟไม่บิด */
const align = (a: Pt[], b: Pt[]): Pt[] => {
  let best = 0;
  let bestD = Infinity;
  for (let s = 0; s < b.length; s++) {
    let d = 0;
    for (let i = 0; i < a.length; i += Math.max(1, Math.floor(a.length / 16))) d += dist(a[i], b[(i + s) % b.length]);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return b.map((_, i) => b[(i + best) % b.length]);
};

export const morphPoints = (a: Pt[], b: Pt[], t: number, n = 160): Pt[] => {
  const A = resample(a, n);
  const B = align(A, resample(b, n));
  return A.map((p, i) => [p[0] + (B[i][0] - p[0]) * t, p[1] + (B[i][1] - p[1]) * t]);
};

export const toPath = (pts: Pt[]) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ') + ' Z';

export const morphPath = (a: Pt[], b: Pt[], t: number, n = 160) => toPath(morphPoints(a, b, t, n));

// ---------- รูปทรงสำเร็จรูป ----------
export const circlePts = (cx: number, cy: number, r: number, n = 64, ry = r): Pt[] =>
  Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * ry];
  });

export const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** ถังป๊อปคอร์น (สี่เหลี่ยมคางหมูปากกว้าง) */
export const bucketPts = (cx: number, cy: number, s = 1): Pt[] => [
  [cx - 110 * s, cy - 130 * s],
  [cx + 110 * s, cy - 130 * s],
  [cx + 80 * s, cy + 130 * s],
  [cx - 80 * s, cy + 130 * s],
];

/** หมวกเกราะเหล็กทรงโดม + ขอบล่าง */
export const helmetPts = (cx: number, cy: number, s = 1): Pt[] => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) {
    const a = Math.PI + (i / 40) * Math.PI;
    pts.push([cx + Math.cos(a) * 150 * s, cy + 40 * s + Math.sin(a) * 170 * s]);
  }
  pts.push([cx + 165 * s, cy + 70 * s], [cx + 120 * s, cy + 130 * s], [cx - 120 * s, cy + 130 * s], [cx - 165 * s, cy + 70 * s]);
  return pts;
};

/** ป้ายลูกศร */
export const arrowPts = (cx: number, cy: number, s = 1): Pt[] => [
  [cx - 200 * s, cy - 60 * s],
  [cx + 40 * s, cy - 60 * s],
  [cx + 40 * s, cy - 140 * s],
  [cx + 220 * s, cy],
  [cx + 40 * s, cy + 140 * s],
  [cx + 40 * s, cy + 60 * s],
  [cx - 200 * s, cy + 60 * s],
];

/** แผงควบคุมยานอวกาศทรงปีกกว้าง */
export const consolePts = (cx: number, cy: number, s = 1): Pt[] => [
  [cx - 470 * s, cy + 40 * s],
  [cx - 400 * s, cy - 150 * s],
  [cx - 160 * s, cy - 210 * s],
  [cx + 160 * s, cy - 210 * s],
  [cx + 400 * s, cy - 150 * s],
  [cx + 470 * s, cy + 40 * s],
  [cx + 380 * s, cy + 170 * s],
  [cx - 380 * s, cy + 170 * s],
];

/** ดาวแฉก */
export const starPts = (cx: number, cy: number, r1: number, r2: number, n = 5, rot = 0): Pt[] =>
  Array.from({length: n * 2}, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2 + rot;
    const r = i % 2 === 0 ? r1 : r2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
