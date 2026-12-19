// ระบบ Easing / Spring / Noise / Camera Shake แบบ deterministic (ทุกเฟรมเรนเดอร์ซ้ำได้ผลเดิม)
import {spring, SpringConfig} from 'remotion';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** ความคืบหน้า 0..1 ระหว่าง start..end (clamp) */
export const prog = (x: number, start: number, end: number) => clamp((x - start) / (end - start));
/** map x จากช่วง [a,b] ไป [c,d] พร้อม easing */
export const remap = (x: number, a: number, b: number, c: number, d: number, e: (t: number) => number = (t) => t) =>
  lerp(c, d, e(prog(x, a, b)));

export const ease = {
  linear: (t: number) => t,
  inQuad: (t: number) => t * t,
  outQuad: (t: number) => 1 - (1 - t) * (1 - t),
  inOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  inCubic: (t: number) => t * t * t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outQuart: (t: number) => 1 - Math.pow(1 - t, 4),
  inExpo: (t: number) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)),
  outExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutExpo: (t: number) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  outBack: (t: number, s = 1.70158) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  inBack: (t: number, s = 1.70158) => (s + 1) * t * t * t - s * t * t,
  outElastic: (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
  outBounce: (t: number) => {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  },
};

export const SPRING_POP: Partial<SpringConfig> = {damping: 11, stiffness: 190, mass: 0.7};
export const SPRING_SOFT: Partial<SpringConfig> = {damping: 18, stiffness: 90, mass: 1};
export const SPRING_HARD: Partial<SpringConfig> = {damping: 9, stiffness: 320, mass: 0.6};

/** spring ที่เริ่มหลัง delay เฟรม */
export const pop = (frame: number, delay = 0, config: Partial<SpringConfig> = SPRING_POP, fps = 60) =>
  spring({frame: frame - delay, fps, config});

// ---------- Noise ----------
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};
export const rnd = (seed: number, a = 0, b = 1) => lerp(a, b, hash(seed));
/** value noise 1D ผลลัพธ์ -1..1 แบบต่อเนื่อง */
export const noise1 = (t: number) => {
  const i = Math.floor(t);
  const f = t - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash(i), hash(i + 1), u) * 2 - 1;
};

export type Shake = {x: number; y: number; r: number};
/** Camera shake: intensity = พิกเซล, speed = ความถี่ */
export const shake = (frame: number, intensity: number, speed = 0.55, seed = 0): Shake => ({
  x: noise1(frame * speed + seed) * intensity,
  y: noise1(frame * speed + seed + 57.31) * intensity,
  r: noise1(frame * speed + seed + 113.7) * intensity * 0.04,
});

// ---------- Color ----------
const hexToRgb = (h: string) => {
  const s = h.replace('#', '');
  const v = s.length === 3 ? s.split('').map((c) => c + c).join('') : s;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
};
export const mix = (a: string, b: string, t: number) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(lerp(v, B[i], clamp(t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

/** ตัดสตริงเป็น grapheme (รองรับสระ/วรรณยุกต์ไทยไม่แตก) */
export const graphemes = (s: string): string[] => {
  const Seg = (Intl as unknown as {Segmenter?: new (l: string, o: {granularity: string}) => {segment: (s: string) => Iterable<{segment: string}>}}).Segmenter;
  if (Seg) {
    return Array.from(new Seg('th', {granularity: 'grapheme'}).segment(s), (x) => x.segment);
  }
  const out: string[] = [];
  for (const ch of Array.from(s)) {
    if (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch) && out.length) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
};

export const fmtNum = (n: number) => Math.round(n).toLocaleString('en-US');
