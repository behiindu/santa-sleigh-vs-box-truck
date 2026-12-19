// เอฟเฟกต์แสงเงาและสภาพอากาศ — ทุกตัวเป็นฟังก์ชันของเฟรม (deterministic)
import React from 'react';
import {useUid} from '../lib/uid';
import {hash, lerp, rnd} from '../lib/anim';
import {W, H} from './ui';

/** ลำแสง God rays แผ่จากจุด (cx,cy) */
export const GodRays: React.FC<{
  cx: number;
  cy: number;
  f: number;
  color?: string;
  count?: number;
  length?: number;
  spread?: number; // องศา
  dir?: number; // ทิศกึ่งกลาง (องศา, 90 = ลง)
  width?: number;
  opacity?: number;
  speed?: number;
}> = ({cx, cy, f, color = '#ffd36b', count = 9, length = 2200, spread = 70, dir = 90, width = 9, opacity = 0.5, speed = 0.15}) => {
  const id = useUid('gr');
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r={length} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={1} />
          <stop offset="0.6" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({length: count}, (_, i) => {
        const base = dir - spread / 2 + (spread * (i + 0.5)) / count;
        const wob = Math.sin(f * 0.02 * speed * 10 + i * 1.7) * 2.5;
        const a = ((base + wob) * Math.PI) / 180;
        const w = (width * (0.6 + hash(i * 3.1) * 0.9) * Math.PI) / 180;
        const x1 = cx + Math.cos(a - w) * length;
        const y1 = cy + Math.sin(a - w) * length;
        const x2 = cx + Math.cos(a + w) * length;
        const y2 = cy + Math.sin(a + w) * length;
        const o = opacity * (0.55 + 0.45 * Math.sin(f * 0.05 + i * 2.3));
        return <path key={i} d={`M${cx},${cy} L${x1},${y1} L${x2},${y2} Z`} fill={`url(#${id})`} opacity={o} />;
      })}
    </g>
  );
};

/** ฝนเส้นทแยง + กระเซ็น */
export const Rain: React.FC<{f: number; count?: number; angle?: number; speed?: number; color?: string; len?: number; opacity?: number; splashY?: number}> = ({
  f,
  count = 110,
  angle = 18,
  speed = 46,
  color = '#cfe6ff',
  len = 90,
  opacity = 0.55,
  splashY,
}) => {
  const a = (angle * Math.PI) / 180;
  const dx = Math.sin(a);
  const dy = Math.cos(a);
  return (
    <g opacity={opacity}>
      {Array.from({length: count}, (_, i) => {
        const sp = speed * (0.75 + hash(i * 1.3) * 0.5);
        const travel = H + 400;
        const y0 = (hash(i * 7.7) * travel + f * sp) % travel;
        const x0 = hash(i * 3.3) * (W + 600) - 300 + y0 * dx;
        const y = y0 - 200;
        const l = len * (0.6 + hash(i * 9.1) * 0.8);
        return (
          <line key={i} x1={x0} y1={y} x2={x0 - dx * l} y2={y - dy * l} stroke={color} strokeWidth={2 + hash(i) * 3} strokeLinecap="round" />
        );
      })}
      {splashY !== undefined &&
        Array.from({length: 26}, (_, i) => {
          const period = 18 + Math.floor(hash(i * 2.2) * 14);
          const ph = ((f + i * 7) % period) / period;
          const x = hash(i * 5.5 + Math.floor((f + i * 7) / period)) * W;
          return (
            <ellipse key={`s${i}`} cx={x} cy={splashY + hash(i) * 120} rx={6 + ph * 34} ry={2 + ph * 7} fill="none" stroke={color} strokeWidth={3} opacity={1 - ph} />
          );
        })}
    </g>
  );
};

/** หมอกเป็นชั้น ๆ เลื่อนช้า */
export const Fog: React.FC<{f: number; color?: string; opacity?: number; y?: number; layers?: number; speed?: number}> = ({
  f,
  color = '#ffffff',
  opacity = 0.35,
  y = 1300,
  layers = 4,
  speed = 0.6,
}) => {
  const id = useUid('fog');
  return (
    <g>
      <defs>
        <filter id={id} x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="40" />
        </filter>
      </defs>
      {Array.from({length: layers}, (_, i) => {
        const off = ((f * speed * (1 + i * 0.4) + i * 400) % (W + 900)) - 450;
        return (
          <g key={i} filter={`url(#${id})`} opacity={opacity * (0.6 + i * 0.15)}>
            <ellipse cx={off} cy={y + i * 140 - 200} rx={520} ry={120} fill={color} />
            <ellipse cx={off - W - 300} cy={y + i * 140 - 200} rx={520} ry={120} fill={color} />
            <ellipse cx={off + 700} cy={y + i * 140 - 120} rx={420} ry={100} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

/** ละอองดาวกะพริบ */
export const Stars: React.FC<{f: number; count?: number; color?: string; area?: [number, number, number, number]; size?: number}> = ({
  f,
  count = 90,
  color = '#ffffff',
  area = [0, 0, W, H],
  size = 1,
}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const x = area[0] + hash(i * 1.17) * area[2];
      const y = area[1] + hash(i * 2.31) * area[3];
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(f * (0.03 + hash(i) * 0.08) + i));
      const r = (1.5 + hash(i * 4.4) * 4) * size;
      const big = hash(i * 8.8) > 0.88;
      return big ? (
        <g key={i} transform={`translate(${x},${y}) scale(${tw})`} opacity={tw}>
          <path d={`M0,${-r * 4} L${r * 0.8},0 L0,${r * 4} L${-r * 0.8},0 Z M${-r * 4},0 L0,${r * 0.8} L${r * 4},0 L0,${-r * 0.8} Z`} fill={color} />
        </g>
      ) : (
        <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={tw} />
      );
    })}
  </g>
);

/** ฝุ่น/ละอองแสงลอยในลำแสง */
export const Motes: React.FC<{f: number; count?: number; color?: string; area?: [number, number, number, number]; rise?: number}> = ({
  f,
  count = 50,
  color = '#fff3c4',
  area = [0, 0, W, H],
  rise = 0.6,
}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: count}, (_, i) => {
      const x = area[0] + ((hash(i * 1.9) * area[2] + Math.sin(f * 0.02 + i) * 30) % area[2]);
      const y = area[1] + ((((hash(i * 3.7) * area[3] - f * rise * (0.5 + hash(i))) % area[3]) + area[3]) % area[3]);
      const o = 0.3 + 0.7 * Math.abs(Math.sin(f * 0.04 + i * 1.3));
      return <circle key={i} cx={x} cy={y} r={2 + hash(i * 6.1) * 5} fill={color} opacity={o} />;
    })}
  </g>
);

/** ถ่านไฟลอยขึ้น */
export const Embers: React.FC<{f: number; count?: number; colors?: string[]}> = ({f, count = 70, colors = ['#ffb347', '#ff6a2b', '#ffe08a']}) => {
  const id = useUid('em');
  return (
    <g>
      <defs>
        <filter id={id} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {Array.from({length: count}, (_, i) => {
        const sp = 3 + hash(i * 2.9) * 6;
        const travel = H + 200;
        const y = H + 100 - ((hash(i * 4.1) * travel + f * sp) % travel);
        const x = hash(i * 1.4) * W + Math.sin(f * 0.04 + i) * 50;
        const r = 3 + hash(i * 7.3) * 7;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r * 2.4} fill={colors[i % colors.length]} opacity={0.35} filter={`url(#${id})`} />
            <circle cx={x} cy={y} r={r} fill={colors[(i + 1) % colors.length]} />
          </g>
        );
      })}
    </g>
  );
};

/** สปีดไลน์ (radial = พุ่งจากศูนย์กลาง, horizontal = วิ่งแนวนอน) */
export const SpeedLines: React.FC<{f: number; mode?: 'radial' | 'horizontal'; cx?: number; cy?: number; count?: number; color?: string; opacity?: number; dir?: number}> = ({
  f,
  mode = 'horizontal',
  cx = W / 2,
  cy = H / 2,
  count = 46,
  color = '#ffffff',
  opacity = 0.7,
  dir = -1,
}) => {
  if (mode === 'radial') {
    return (
      <g opacity={opacity}>
        {Array.from({length: count}, (_, i) => {
          const a = (i / count) * Math.PI * 2 + hash(i) * 0.1;
          const ph = (f * 0.06 + hash(i * 3)) % 1;
          const r1 = lerp(380, 1300, ph);
          const r2 = r1 + 260 + hash(i * 5) * 300;
          const w = 3 + hash(i * 2) * 10;
          return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={color} strokeWidth={w} strokeLinecap="round" />;
        })}
      </g>
    );
  }
  return (
    <g opacity={opacity}>
      {Array.from({length: count}, (_, i) => {
        const y = hash(i * 1.7) * H;
        const len = 200 + hash(i * 2.9) * 600;
        const sp = 40 + hash(i * 4.3) * 50;
        const span = W + len + 400;
        const x = dir < 0 ? W + 200 - ((hash(i * 9) * span + f * sp) % span) : ((hash(i * 9) * span + f * sp) % span) - len - 200;
        return <line key={i} x1={x} y1={y} x2={x + len} y2={y} stroke={color} strokeWidth={3 + hash(i * 6) * 9} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** สร้างเส้นสายฟ้าซิกแซกแบบสุ่มคงที่ (seed) */
export const boltPath = (x1: number, y1: number, x2: number, y2: number, seed: number, segs = 12, jag = 70) => {
  let d = `M${x1},${y1}`;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const off = (hash(seed * 13.7 + i * 3.1) * 2 - 1) * jag * Math.sin(t * Math.PI);
    d += ` L${x1 + dx * t + nx * off},${y1 + dy * t + ny * off}`;
  }
  return d + ` L${x2},${y2}`;
};

export const Lightning: React.FC<{x1: number; y1: number; x2: number; y2: number; seed: number; width?: number; color?: string; core?: string; opacity?: number; branches?: number; jag?: number}> = ({
  x1,
  y1,
  x2,
  y2,
  seed,
  width = 12,
  color = '#9dffcf',
  core = '#ffffff',
  opacity = 1,
  branches = 2,
  jag = 70,
}) => {
  const id = useUid('lt');
  const main = boltPath(x1, y1, x2, y2, seed, 12, jag);
  const br = Array.from({length: branches}, (_, i) => {
    const t = 0.3 + hash(seed + i * 5) * 0.4;
    const bx = lerp(x1, x2, t);
    const by = lerp(y1, y2, t);
    const ex = bx + (hash(seed + i * 9) * 2 - 1) * 320;
    const ey = by + hash(seed + i * 11) * 300;
    return boltPath(bx, by, ex, ey, seed + i * 17, 7, jag * 0.6);
  });
  return (
    <g opacity={opacity} style={{mixBlendMode: 'screen'}}>
      <defs>
        <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <path d={main} stroke={color} strokeWidth={width * 3.2} fill="none" filter={`url(#${id})`} strokeLinejoin="round" />
      {br.map((b, i) => (
        <path key={i} d={b} stroke={color} strokeWidth={width * 0.9} fill="none" strokeLinejoin="round" opacity={0.85} />
      ))}
      <path d={main} stroke={color} strokeWidth={width} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={main} stroke={core} strokeWidth={width * 0.4} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

/** ใบไม้ปลิวตามลม */
export const Leaves: React.FC<{f: number; count?: number; colors?: string[]; wind?: number}> = ({f, count = 34, colors = ['#7fae5a', '#c9a227', '#a3c26b', '#5e8c3a'], wind = 1}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const sp = (18 + hash(i * 3.3) * 22) * wind;
      const span = W + 400;
      const x = W + 200 - ((hash(i * 1.1) * span + f * sp) % span);
      const y = hash(i * 2.7) * H + Math.sin(f * 0.07 + i) * 90;
      const r = f * (4 + hash(i) * 8) + i * 40;
      const s = 0.6 + hash(i * 5.2) * 0.9;
      return (
        <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(${s},${s * Math.abs(Math.cos(f * 0.1 + i))})`}>
          <path d="M0,-26 Q22,0 0,26 Q-22,0 0,-26 Z" fill={colors[i % colors.length]} />
          <path d="M0,-24 L0,24" stroke="#00000033" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

/** กริดเรืองแสงแบบเปอร์สเปกทีฟ */
export const NeonGrid: React.FC<{f: number; color?: string; horizon?: number; opacity?: number; speed?: number}> = ({f, color = '#33ff88', horizon = 820, opacity = 0.6, speed = 2}) => {
  const lines: React.ReactNode[] = [];
  for (let i = -14; i <= 14; i++) {
    lines.push(<line key={`v${i}`} x1={W / 2 + i * 30} y1={horizon} x2={W / 2 + i * 260} y2={H + 200} stroke={color} strokeWidth={2.5} />);
  }
  for (let j = 0; j < 16; j++) {
    const t = ((j + (f * speed) / 60) % 16) / 16;
    const y = horizon + Math.pow(t, 2.2) * (H - horizon + 300);
    lines.push(<line key={`h${j}`} x1={-W} y1={y} x2={W * 2} y2={y} stroke={color} strokeWidth={1 + t * 4} opacity={t} />);
  }
  return <g opacity={opacity}>{lines}</g>;
};

/** สปอตไลต์ทรงกรวยจากด้านบน */
export const Spotlight: React.FC<{x: number; y: number; topY?: number; topW?: number; bottomW?: number; color?: string; opacity?: number}> = ({
  x,
  y,
  topY = -100,
  topW = 120,
  bottomW = 620,
  color = '#fff8dc',
  opacity = 0.45,
}) => {
  const id = useUid('sp');
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.05} />
          <stop offset="1" stopColor={color} stopOpacity={opacity} />
        </linearGradient>
      </defs>
      <path d={`M${x - topW / 2},${topY} L${x + topW / 2},${topY} L${x + bottomW / 2},${y} L${x - bottomW / 2},${y} Z`} fill={`url(#${id})`} />
      <ellipse cx={x} cy={y} rx={bottomW / 2} ry={bottomW / 9} fill={color} opacity={opacity * 0.8} />
    </g>
  );
};

/** เมฆนุ่ม ๆ */
export const Cloud: React.FC<{x: number; y: number; s?: number; color?: string; opacity?: number}> = ({x, y, s = 1, color = '#ffffff', opacity = 0.9}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={opacity}>
    <ellipse cx={0} cy={0} rx={150} ry={70} fill={color} />
    <circle cx={-70} cy={-30} r={70} fill={color} />
    <circle cx={30} cy={-60} r={90} fill={color} />
    <circle cx={110} cy={-20} r={60} fill={color} />
  </g>
);

/** วังวน/พายุหมุนจาง ๆ */
export const Vortex: React.FC<{f: number; cx?: number; cy?: number; color?: string; arms?: number; opacity?: number; speed?: number}> = ({
  f,
  cx = W / 2,
  cy = H / 2,
  color = '#c18cff',
  arms = 7,
  opacity = 0.35,
  speed = 1,
}) => (
  <g opacity={opacity} style={{mixBlendMode: 'screen'}}>
    {Array.from({length: arms}, (_, i) => {
      let d = '';
      for (let k = 0; k <= 60; k++) {
        const t = k / 60;
        const a = (i / arms) * Math.PI * 2 + t * 5 + f * 0.04 * speed;
        const r = 40 + t * 1100;
        d += `${k === 0 ? 'M' : 'L'}${cx + Math.cos(a) * r},${cy + Math.sin(a) * r * 0.9}`;
      }
      return <path key={i} d={d} stroke={color} strokeWidth={10 + i * 2} fill="none" strokeLinecap="round" opacity={0.6} />;
    })}
  </g>
);

/** ประกายระยิบ (sparkles) */
export const Sparkles: React.FC<{f: number; cx: number; cy: number; radius?: number; count?: number; color?: string; seed?: number}> = ({
  f,
  cx,
  cy,
  radius = 260,
  count = 14,
  color = '#fff6c2',
  seed = 0,
}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const a = hash(i * 2.1 + seed) * Math.PI * 2;
      const r = hash(i * 3.9 + seed) * radius;
      const ph = Math.abs(Math.sin(f * 0.09 + i * 1.7));
      const s = 6 + hash(i * 5.3) * 16;
      return (
        <g key={i} transform={`translate(${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}) scale(${ph}) rotate(${f * 2})`}>
          <path d={`M0,${-s * 2} L${s * 0.4},0 L0,${s * 2} L${-s * 0.4},0 Z M${-s * 2},0 L0,${s * 0.4} L${s * 2},0 L0,${-s * 0.4} Z`} fill={color} />
        </g>
      );
    })}
  </g>
);

/** ตัวอักษรเมทริกซ์ไหลลง */
export const MatrixRain: React.FC<{f: number; cols?: number; color?: string; opacity?: number}> = ({f, cols = 22, color = '#38ff7a', opacity = 0.35}) => {
  const glyphs = 'ดูมเดย์01アカサタナ10ฮู้ด999?!';
  return (
    <g opacity={opacity} fontFamily="monospace" fontSize={34} fontWeight={700}>
      {Array.from({length: cols}, (_, c) => {
        const x = (c + 0.5) * (W / cols);
        const sp = 8 + hash(c * 3.1) * 10;
        const head = ((hash(c * 1.9) * H + f * sp) % (H + 600)) - 300;
        return (
          <g key={c}>
            {Array.from({length: 14}, (_, k) => {
              const y = head - k * 40;
              const g = glyphs[Math.floor(hash(c * 31 + k * 7 + Math.floor(f / 6)) * glyphs.length)];
              return (
                <text key={k} x={x} y={y} fill={k === 0 ? '#e9ffe9' : color} opacity={1 - k / 14} textAnchor="middle">
                  {g}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** แสงสะท้อนกระจกพาดเฉียง */
export const GlassGlare: React.FC<{f: number; x: number; y: number; w: number; h: number; speed?: number; opacity?: number}> = ({f, x, y, w, h, speed = 14, opacity = 0.5}) => {
  const id = useUid('gg');
  const off = ((f * speed) % (w + 600)) - 300;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={y} width={w} height={h} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`} opacity={opacity}>
        <path d={`M${x + off},${y + h} L${x + off + 120},${y + h} L${x + off + 420},${y} L${x + off + 300},${y} Z`} fill="#fff" />
        <path d={`M${x + off + 170},${y + h} L${x + off + 200},${y + h} L${x + off + 500},${y} L${x + off + 470},${y} Z`} fill="#fff" />
      </g>
    </g>
  );
};

/** ออร่าวงแหวนกระเพื่อม */
export const AuraRings: React.FC<{f: number; cx: number; cy: number; color?: string; count?: number; maxR?: number; speed?: number}> = ({
  f,
  cx,
  cy,
  color = '#5dff9a',
  count = 5,
  maxR = 900,
  speed = 0.02,
}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: count}, (_, i) => {
      const t = (f * speed + i / count) % 1;
      return <circle key={i} cx={cx} cy={cy} r={80 + t * maxR} fill="none" stroke={color} strokeWidth={30 * (1 - t) + 2} opacity={(1 - t) * 0.6} />;
    })}
  </g>
);

/** เงาหน้าต่างเฉียง (แสงเย็นลอดบานเกล็ด) */
export const SlantShadows: React.FC<{f: number; color?: string; opacity?: number; angle?: number; count?: number}> = ({f, color = '#5a1f00', opacity = 0.28, angle = -32, count = 7}) => (
  <g opacity={opacity} transform={`rotate(${angle} ${W / 2} ${H / 2})`}>
    {Array.from({length: count}, (_, i) => (
      <rect key={i} x={-W + i * 420 + Math.sin(f * 0.01) * 20} y={-H} width={150} height={H * 3} fill={color} />
    ))}
  </g>
);

export const randomRange = rnd;
