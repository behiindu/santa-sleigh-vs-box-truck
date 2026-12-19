// พร็อพเวกเตอร์ทั้งหมดของเรื่อง (วาดด้วย SVG ทั้งหมด ไม่มีภาพบิตแมป)
import React from 'react';
import {useUid} from '../lib/uid';
import {FONT} from '../lib/fonts';
import {hash, lerp, clamp} from '../lib/anim';
import {W, H} from './ui';

type G = {x?: number; y?: number; s?: number; rot?: number};
const tf = ({x = 0, y = 0, s = 1, rot = 0}: G) => `translate(${x},${y}) rotate(${rot}) scale(${s})`;

// ---------------- ถังป๊อปคอร์น (เปล่า) ----------------
export const PopcornBucket: React.FC<G & {empty?: boolean}> = ({empty = true, ...g}) => {
  const id = useUid('pb');
  return (
    <g transform={tf(g)}>
      <defs>
        <clipPath id={id}>
          <path d="M-110,-130 L110,-130 L80,130 L-80,130 Z" />
        </clipPath>
      </defs>
      {!empty && [...Array(9)].map((_, i) => <circle key={i} cx={-90 + i * 22} cy={-140 - (i % 3) * 14} r={26} fill="#fff4cf" stroke="#e8c66a" strokeWidth={3} />)}
      <path d="M-110,-130 L110,-130 L80,130 L-80,130 Z" fill="#fff" />
      <g clipPath={`url(#${id})`}>
        {[-3, -1, 1, 3].map((k) => (
          <path key={k} d={`M${k * 30 - 15},-140 L${k * 30 + 15},-140 L${k * 22 + 11},140 L${k * 22 - 11},140 Z`} fill="#e63946" />
        ))}
        <rect x={-120} y={-30} width={240} height={70} fill="#ffd23f" />
      </g>
      <text x={0} y={6} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#7a1020">
        POP
      </text>
      <path d="M-110,-130 L110,-130 L80,130 L-80,130 Z" fill="none" stroke="#7a1020" strokeWidth={7} strokeLinejoin="round" />
      {/* ปากถังว่าง ๆ */}
      <ellipse cx={0} cy={-130} rx={110} ry={20} fill="#5a0d18" stroke="#7a1020" strokeWidth={6} />
      {empty && (
        <>
          <circle cx={-30} cy={-128} r={6} fill="#fff4cf" />
          <circle cx={22} cy={-126} r={4} fill="#fff4cf" />
        </>
      )}
    </g>
  );
};

// ---------------- ประตูโรงหนัง (เปิดได้ 0..1) ----------------
/** ประตูคู่ฉากหน้า: open=0 ปิดเต็มจอ, open=1 เปิดสุด */
export const CinemaDoors: React.FC<{open: number}> = ({open}) => {
  const id = useUid('cd');
  const o = clamp(open);
  const panel = (side: -1 | 1) => {
    const sx = lerp(1, 0.12, o); // หมุนเปิดแบบเปอร์สเปกทีฟ
    const pivotX = side < 0 ? 0 : W;
    return (
      <g transform={`translate(${pivotX},0) scale(${sx},1) translate(${-pivotX},0)`}>
        <g transform={side > 0 ? `translate(${W},0) scale(-1,1)` : ''}>
          <rect x={0} y={0} width={W / 2} height={H} fill={`url(#${id}door)`} />
          {/* บุผ้านวม (ลายหมุด) */}
          {Array.from({length: 5}, (_, r) =>
            Array.from({length: 3}, (_, c) => <circle key={`${r}-${c}`} cx={100 + c * 150} cy={260 + r * 320} r={10} fill="#ffcf6b" opacity={0.85} />),
          )}
          {Array.from({length: 4}, (_, r) =>
            Array.from({length: 2}, (_, c) => (
              <path key={`d${r}-${c}`} d={`M${100 + c * 150},${260 + r * 320} L${175 + c * 150},${420 + r * 320} L${250 + c * 150},${260 + r * 320}`} stroke="#4a0712" strokeWidth={4} fill="none" opacity={0.6} />
            )),
          )}
          {/* หน้าต่างกลม */}
          <circle cx={W / 4 + 20} cy={560} r={84} fill="#ffe7a3" stroke="#d4a017" strokeWidth={16} />
          <circle cx={W / 4 + 20} cy={560} r={84} fill="#fff" opacity={0.25} />
          {/* มือจับทองเหลือง */}
          <rect x={W / 2 - 70} y={900} width={30} height={260} rx={14} fill="#f5c542" stroke="#9a6b05" strokeWidth={5} />
          <rect x={W / 2 - 18} y={0} width={18} height={H} fill="#2a0308" />
        </g>
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`${id}door`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e0b16" />
          <stop offset="0.7" stopColor="#8e1626" />
          <stop offset="1" stopColor="#b52235" />
        </linearGradient>
      </defs>
      {panel(-1)}
      {panel(1)}
    </g>
  );
};

/** ห้องโถงหลังประตู (ฉากโรงหนัง) */
export const CinemaLobby: React.FC<{f: number}> = ({f}) => (
  <g>
    {/* ผนังลายผ้าม่าน */}
    {Array.from({length: 12}, (_, i) => (
      <path key={i} d={`M${i * 95 - 20},0 Q${i * 95 + 27},${960} ${i * 95 - 20},1380 L${i * 95 + 75},1380 Q${i * 95 + 30},960 ${i * 95 + 75},0 Z`} fill="#16245a" opacity={0.6} />
    ))}
    {/* ป้าย NOW SHOWING */}
    <g transform="translate(540,300)">
      <rect x={-330} y={-90} width={660} height={180} rx={24} fill="#0a1238" stroke="#f5c542" strokeWidth={8} />
      {Array.from({length: 22}, (_, i) => (
        <circle key={i} cx={-310 + i * 29.5} cy={-74} r={7} fill={Math.floor(f / 8 + i) % 2 ? '#ffe08a' : '#7a5a10'} />
      ))}
      {Array.from({length: 22}, (_, i) => (
        <circle key={`b${i}`} cx={-310 + i * 29.5} cy={74} r={7} fill={Math.floor(f / 8 + i + 1) % 2 ? '#ffe08a' : '#7a5a10'} />
      ))}
      <text x={0} y={6} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={86} fill="#ffe08a" letterSpacing={6}>
        DOOMSDAY
      </text>
    </g>
    {/* พรมแดง */}
    <path d="M300,1920 L420,1380 L660,1380 L780,1920 Z" fill="#7a0f1f" opacity={0.9} />
    <path d="M330,1920 L440,1380 M750,1920 L640,1380" stroke="#f5c542" strokeWidth={6} />
  </g>
);

// ---------------- ประตูเลื่อนอัตโนมัติห้าง ----------------
export const MallDoors: React.FC<{open: number; f: number}> = ({open, f}) => {
  const id = useUid('md');
  const o = clamp(open);
  const gap = o * 330;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d7f0ff" stopOpacity={0.9} />
          <stop offset="1" stopColor="#9cc9e6" stopOpacity={0.75} />
        </linearGradient>
      </defs>
      {/* กรอบ */}
      <rect x={150} y={360} width={780} height={1120} fill="#c9d6e2" stroke="#8aa0b4" strokeWidth={10} />
      <rect x={180} y={410} width={720} height={1070} fill="#fdfcf7" />
      {/* ข้างใน: ร้านค้า */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={210 + i * 230} y={620} width={200} height={260} rx={12} fill={['#ffd6e0', '#d6f5e3', '#fff1c2'][i]} />
          <rect x={210 + i * 230} y={600} width={200} height={40} rx={10} fill={['#ff6b8b', '#2fbf71', '#f5b700'][i]} />
        </g>
      ))}
      {/* บานกระจก */}
      <g transform={`translate(${-gap},0)`}>
        <rect x={180} y={410} width={360} height={1070} fill={`url(#${id}glass)`} stroke="#7d93a6" strokeWidth={8} />
        <rect x={500} y={880} width={18} height={180} rx={8} fill="#7d93a6" />
      </g>
      <g transform={`translate(${gap},0)`}>
        <rect x={540} y={410} width={360} height={1070} fill={`url(#${id}glass)`} stroke="#7d93a6" strokeWidth={8} />
        <rect x={562} y={880} width={18} height={180} rx={8} fill="#7d93a6" />
      </g>
      <GlassGlareLocal f={f} />
      {/* ป้ายห้าง */}
      <rect x={260} y={250} width={560} height={110} rx={20} fill="#ffffff" stroke="#ff5d8f" strokeWidth={8} />
      <text x={540} y={308} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={64} fill="#ff5d8f">
        ห้างใหญ่ MEGA
      </text>
      {/* เซนเซอร์ */}
      <rect x={500} y={380} width={80} height={22} rx={8} fill="#2b3a48" />
      <circle cx={540} cy={391} r={7} fill={o > 0.02 ? '#4dff8f' : '#ff4d4d'} />
    </g>
  );
};
const GlassGlareLocal: React.FC<{f: number}> = ({f}) => {
  const off = ((f * 9) % 1400) - 500;
  return (
    <g opacity={0.55} style={{mixBlendMode: 'screen'}}>
      <path d={`M${180 + off},1480 L${300 + off},1480 L${620 + off},410 L${500 + off},410 Z`} fill="#fff" />
      <path d={`M${350 + off},1480 L${380 + off},1480 L${700 + off},410 L${670 + off},410 Z`} fill="#fff" />
    </g>
  );
};

// ---------------- บันไดเลื่อน ----------------
export const Escalator: React.FC<{f?: number; shift?: number}> = ({f = 0, shift: shiftSteps}) => {
  const steps = 16;
  const x0 = -100;
  const y0 = 500;
  const x1 = 1200;
  const y1 = 1700;
  const shift = (shiftSteps ?? f * 0.03) % 1;
  return (
    <g>
      {/* ราวจับ */}
      <path d={`M${x0},${y0 - 240} L${x1},${y1 - 240}`} stroke="#3b2a0a" strokeWidth={40} strokeLinecap="round" />
      <path d={`M${x0},${y0 - 240} L${x1},${y1 - 240}`} stroke="#1a1204" strokeWidth={14} strokeLinecap="round" />
      {/* แผงกระจกข้าง */}
      <path d={`M${x0},${y0 - 230} L${x1},${y1 - 230} L${x1},${y1 + 40} L${x0},${y0 + 40} Z`} fill="#fff6d6" opacity={0.25} />
      {/* ขั้นบันได */}
      {Array.from({length: steps + 1}, (_, i) => {
        const t = (i + shift) / steps;
        const x = lerp(x0, x1, t);
        const y = lerp(y0, y1, t);
        const dx = (x1 - x0) / steps;
        const dy = (y1 - y0) / steps;
        return (
          <g key={i}>
            <path d={`M${x},${y} L${x + dx},${y} L${x + dx},${y + dy} L${x},${y + dy} Z`} fill="#6b5b3a" />
            <path d={`M${x},${y} L${x + dx},${y}`} stroke="#f5d76e" strokeWidth={8} />
            {[0.2, 0.4, 0.6, 0.8].map((k) => (
              <line key={k} x1={x + dx * k} y1={y + 6} x2={x + dx * k} y2={y + dy - 4} stroke="#4a3e26" strokeWidth={3} />
            ))}
          </g>
        );
      })}
      <path d={`M${x0},${y0 + 40} L${x1},${y1 + 40} L${x1},${y1 + 400} L${x0},${y0 + 400} Z`} fill="#8a6d1f" />
      <path d={`M${x0},${y0 + 40} L${x1},${y1 + 40}`} stroke="#c9a227" strokeWidth={10} />
    </g>
  );
};

// ---------------- ตู้กดน้ำ ----------------
export const VendingMachine: React.FC<G & {f: number}> = ({f, ...g}) => {
  const id = useUid('vm');
  const flick = 0.85 + 0.15 * Math.sin(f * 0.6) * Math.sin(f * 0.17);
  const bottles = ['#ff5d8f', '#3ec1ff', '#7cff7a', '#ffd23f', '#ff8a3d', '#b18cff'];
  return (
    <g transform={tf(g)}>
      <defs>
        <filter id={`${id}neon`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2e7bd6" />
          <stop offset="1" stopColor="#1a4f99" />
        </linearGradient>
      </defs>
      <rect x={-250} y={-760} width={500} height={760} rx={30} fill="#00e5ff" opacity={0.35 * flick} filter={`url(#${id}neon)`} />
      <rect x={-240} y={-750} width={480} height={750} rx={26} fill={`url(#${id}body)`} stroke="#0d2a55" strokeWidth={8} />
      <rect x={-210} y={-710} width={300} height={520} rx={14} fill="#dff6ff" stroke="#0d2a55" strokeWidth={6} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <g key={`${r}${c}`} transform={`translate(${-175 + c * 72},${-640 + r * 120})`}>
            <rect x={-14} y={-36} width={28} height={74} rx={10} fill={bottles[(r * 4 + c) % bottles.length]} />
            <rect x={-8} y={-50} width={16} height={16} rx={4} fill="#eee" />
            <rect x={-14} y={-6} width={28} height={16} fill="#fff" opacity={0.7} />
            <rect x={-20} y={40} width={40} height={8} fill="#0d2a55" />
          </g>
        )),
      )}
      <rect x={-210} y={-710} width={300} height={520} rx={14} fill="#fff" opacity={0.18} />
      {/* ปุ่ม + ช่องหยอดเหรียญ */}
      <rect x={110} y={-710} width={110} height={520} rx={12} fill="#123a70" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={130} y={-690 + i * 60} width={70} height={36} rx={10} fill={i === 2 ? '#7cff7a' : '#ff5d8f'} opacity={0.9} />
      ))}
      <rect x={140} y={-360} width={50} height={90} rx={8} fill="#0a1c38" />
      <rect x={160} y={-350} width={10} height={70} rx={4} fill="#ffd23f" />
      {/* ช่องรับของ */}
      <rect x={-210} y={-160} width={300} height={110} rx={14} fill="#0a1c38" />
      {/* นีออนหัวตู้ */}
      <rect x={-200} y={-745} width={400} height={10} rx={5} fill="#7df9ff" opacity={flick} />
      <text x={0} y={-30} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#7df9ff" opacity={flick}>
        เครื่องดื่มเย็น ๆ
      </text>
    </g>
  );
};

// ---------------- เหรียญ 10 บาท ----------------
export const Coin: React.FC<G & {spin: number}> = ({spin, ...g}) => {
  const id = useUid('coin');
  const sx = Math.cos(spin);
  return (
    <g transform={tf(g)}>
      <defs>
        <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.6" stopColor="#e8b923" />
          <stop offset="1" stopColor="#a07712" />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={0} rx={Math.max(8, Math.abs(sx) * 120)} ry={120} fill="#8a6408" />
      <ellipse cx={sx * 6} cy={0} rx={Math.max(4, Math.abs(sx) * 114)} ry={114} fill={`url(#${id})`} stroke="#c9c9c9" strokeWidth={Math.abs(sx) * 18} />
      {Math.abs(sx) > 0.25 && (
        <g transform={`scale(${sx},1)`}>
          <circle cx={0} cy={0} r={78} fill="none" stroke="#a07712" strokeWidth={5} />
          <text x={0} y={4} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={96} fill="#7a5608">
            10
          </text>
        </g>
      )}
    </g>
  );
};

// ---------------- ร่มหุบ ----------------
export const ClosedUmbrella: React.FC<G> = (g) => (
  <g transform={tf(g)}>
    <path d="M0,-300 L0,20" stroke="#222" strokeWidth={10} />
    <path d="M0,20 Q0,60 -34,60 Q-60,60 -60,34" stroke="#3a2a1a" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M0,-280 Q-38,-150 -8,-20 L8,-20 Q38,-150 0,-280 Z" fill="#e63946" stroke="#7a1020" strokeWidth={5} />
    <path d="M-10,-120 L10,-120" stroke="#7a1020" strokeWidth={8} />
  </g>
);

// ---------------- ด้านหน้าห้าง ----------------
export const MallFacade: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-60} y={200} width={1200} height={1200} fill="#1a2a66" />
    {Array.from({length: 5}, (_, r) =>
      Array.from({length: 6}, (_, c) => (
        <rect key={`${r}${c}`} x={10 + c * 180} y={260 + r * 200} width={140} height={150} rx={6} fill={hash(r * 7 + c) > 0.4 ? '#ffd88a' : '#2b3d80'} opacity={0.75 + 0.25 * Math.sin(f * 0.05 + r + c)} />
      )),
    )}
    <rect x={180} y={1060} width={720} height={340} fill="#0c1640" />
    <rect x={220} y={1100} width={640} height={300} fill="#ffe7a3" opacity={0.25} />
    <text x={540} y={1010} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={70} fill="#ff8fb8">
      MEGA
    </text>
  </g>
);

// ---------------- มือถือ ----------------
export const Phone: React.FC<G & {f: number; screen?: 'video' | 'glow'; progress?: number}> = ({f, screen = 'video', progress = 0, ...g}) => {
  const id = useUid('ph');
  return (
    <g transform={tf(g)}>
      <defs>
        <linearGradient id={`${id}scr`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1e3d" />
          <stop offset="1" stopColor="#0a3a6b" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <rect x={-150} y={-300} width={300} height={600} rx={30} />
        </clipPath>
      </defs>
      <rect x={-170} y={-320} width={340} height={640} rx={48} fill="#14171d" stroke="#4a5160" strokeWidth={6} />
      <rect x={-150} y={-300} width={300} height={600} rx={30} fill={`url(#${id}scr)`} />
      <g clipPath={`url(#${id}clip)`}>
        {screen === 'video' && (
          <>
            {/* ภาพปกคลิป */}
            <rect x={-150} y={-230} width={300} height={170} fill="#0e5a3a" />
            <path d="M-150,-60 L-60,-170 L20,-100 L80,-150 L150,-60 Z" fill="#0b3d28" />
            <circle cx={-80} cy={-180} r={22} fill="#f5c542" />
            <circle cx={0} cy={-145} r={36} fill="#ffffff" opacity={0.9} />
            <path d="M-10,-165 L20,-145 L-10,-125 Z" fill="#ff2d55" />
            <rect x={70} y={-90} width={70} height={24} rx={6} fill="#000" opacity={0.8} />
            <text x={105} y={-78} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={600} fontSize={18} fill="#fff">
              45:00
            </text>
            <rect x={-150} y={-62} width={300} height={6} fill="#333" />
            <rect x={-150} y={-62} width={300 * progress} height={6} fill="#ff2d55" />
            <text x={-132} y={-20} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">
              เจาะลึกดูมเดย์
            </text>
            <text x={-132} y={20} fontFamily={FONT} fontWeight={600} fontSize={26} fill="#ffd23f">
              ฉบับเต็ม 45 นาที
            </text>
            <text x={-132} y={56} fontFamily={FONT} fontWeight={400} fontSize={20} fill="#9fb3c8">
              ดู 9.9M ครั้ง • ทฤษฎีลับ
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(0,${110 + i * 64})`}>
                <rect x={-132} y={-22} width={100} height={50} rx={8} fill="#1e3557" />
                <rect x={-20} y={-18} width={150} height={12} rx={6} fill="#3a5a85" />
                <rect x={-20} y={4} width={100} height={10} rx={5} fill="#2b4466" />
              </g>
            ))}
          </>
        )}
        {screen === 'glow' && <rect x={-150} y={-300} width={300} height={600} fill="#7fd3ff" opacity={0.6 + 0.2 * Math.sin(f * 0.2)} />}
      </g>
      <rect x={-40} y={-296} width={80} height={16} rx={8} fill="#000" />
    </g>
  );
};

// ---------------- กระดิ่งแจ้งเตือน ----------------
export const Bell: React.FC<G & {ring: number; count: string}> = ({ring, count, ...g}) => (
  <g transform={tf(g)}>
    <g transform={`rotate(${Math.sin(ring) * 18})`}>
      <path d="M0,-120 Q-90,-110 -90,-10 L-90,60 L-120,100 L120,100 L90,60 L90,-10 Q90,-110 0,-120 Z" fill="#ffd23f" stroke="#8a6408" strokeWidth={8} strokeLinejoin="round" />
      <circle cx={0} cy={118} r={24} fill="#ffd23f" stroke="#8a6408" strokeWidth={6} />
      <circle cx={0} cy={-128} r={14} fill="#8a6408" />
      <path d="M-50,-60 Q-60,-20 -56,30" stroke="#fff6c2" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
    <g transform="translate(96,-96)">
      <rect x={-86} y={-56} width={172} height={112} rx={56} fill="#ff2d55" stroke="#fff" strokeWidth={8} />
      <text x={0} y={4} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={72} fill="#fff">
        {count}
      </text>
    </g>
  </g>
);

// ---------------- คีย์บอร์ดยักษ์ ----------------
export const Keyboard: React.FC<G & {pressed: number[]; glow?: string}> = ({pressed, glow = '#3df2ff', ...g}) => {
  const rows = [12, 12, 11, 10];
  const thaiKeys = ['ๅ/-ภถุึคตจขช', 'ๆไำพะัีรนยบล', 'ฟหกดเ้่าสวง', 'ผปแอิืทมใฝ'];
  let idx = 0;
  return (
    <g transform={tf(g)}>
      <rect x={-520} y={-230} width={1040} height={460} rx={40} fill="#0b1440" stroke={glow} strokeWidth={6} />
      {rows.map((n, r) =>
        Array.from({length: n}, (_, c) => {
          const k = idx++;
          const isP = pressed.includes(k);
          const kw = 74;
          const x = -n * (kw + 8) * 0.5 + c * (kw + 8) + (r % 2) * 10;
          const y = -190 + r * 90;
          return (
            <g key={`${r}${c}`} transform={`translate(${x},${y + (isP ? 10 : 0)})`}>
              <rect x={0} y={isP ? 0 : 8} width={kw} height={72} rx={14} fill="#050a24" />
              <rect x={0} y={0} width={kw} height={isP ? 72 : 64} rx={14} fill={isP ? glow : '#1c2a70'} stroke={glow} strokeWidth={isP ? 0 : 2} />
              <text x={kw / 2} y={32} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={600} fontSize={34} fill={isP ? '#001a33' : '#9fe9ff'}>
                {thaiKeys[r]?.[c] ?? ''}
              </text>
            </g>
          );
        }),
      )}
      <g transform={`translate(0,${pressed.includes(99) ? 10 : 0})`}>
        <rect x={-280} y={170} width={560} height={50} rx={14} fill={pressed.includes(99) ? glow : '#1c2a70'} stroke={glow} strokeWidth={2} />
      </g>
    </g>
  );
};

// ---------------- กล่องคอมเมนต์ ----------------
export const CommentBox: React.FC<G & {text: string; caret: boolean}> = ({text, caret, ...g}) => (
  <g transform={tf(g)}>
    <rect x={-430} y={-110} width={860} height={220} rx={30} fill="#ffffff" stroke="#3df2ff" strokeWidth={8} />
    <circle cx={-350} cy={0} r={50} fill="#ff9cc6" stroke="#0f9d6b" strokeWidth={12} />
    <path d="M-370,-6 L-356,-6 M-344,-6 L-330,-6 M-362,16 L-338,16" stroke="#2b1020" strokeWidth={5} strokeLinecap="round" />
    <text x={-270} y={-50} fontFamily={FONT} fontWeight={600} fontSize={30} fill="#7a8aa0">
      แสดงความคิดเห็น...
    </text>
    <text x={-270} y={22} dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={72} fill="#0b1440">
      {text}
      {caret ? '|' : ''}
    </text>
  </g>
);

// ---------------- รถยนต์ (ด้านข้าง) ----------------
export const CarSide: React.FC<G & {color?: string; doorOpen?: number; glow?: number; lights?: number}> = ({color = '#e94f64', doorOpen = 0, glow = 0, lights = 0, ...g}) => {
  const id = useUid('car');
  return (
    <g transform={tf(g)}>
      <defs>
        <radialGradient id={`${id}gold`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.4" stopColor="#ffd84a" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffb703" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={10} rx={420} ry={30} fill="#000" opacity={0.3} />
      <path d="M-400,-40 L-390,-150 Q-370,-180 -300,-190 L-200,-200 L-120,-310 Q-100,-330 -60,-330 L170,-330 Q220,-330 250,-290 L320,-200 L380,-180 Q410,-170 410,-130 L410,-40 Z" fill={color} stroke="#2a0a10" strokeWidth={8} strokeLinejoin="round" />
      {/* กระจก */}
      <path d="M-170,-205 L-100,-300 L30,-300 L30,-205 Z" fill="#bfe6ff" stroke="#2a0a10" strokeWidth={6} />
      <path d="M50,-205 L50,-300 L170,-300 Q200,-300 220,-270 L270,-205 Z" fill="#bfe6ff" stroke="#2a0a10" strokeWidth={6} />
      {/* แสงทองจากในรถ */}
      {glow > 0 && <ellipse cx={-40} cy={-200} rx={520 * glow} ry={420 * glow} fill={`url(#${id}gold)`} style={{mixBlendMode: 'screen'}} />}
      {/* ประตู (เปิดแบบเปอร์สเปกทีฟ) */}
      <g transform={`translate(-180,0) scale(${lerp(1, -0.55, clamp(doorOpen))},1) translate(180,0)`}>
        <path d="M-180,-205 L40,-205 L40,-50 L-180,-50 Z" fill={color} stroke="#2a0a10" strokeWidth={6} />
        <path d="M-170,-200 L-100,-295 L30,-295 L30,-205 Z" fill="#9fd8ff" stroke="#2a0a10" strokeWidth={5} opacity={0.95} />
        <rect x={-10} y={-160} width={36} height={12} rx={6} fill="#2a0a10" />
      </g>
      {/* ไฟ */}
      <rect x={380} y={-170} width={30} height={40} rx={8} fill={lights > 0 ? '#fff7b0' : '#ffe9a8'} />
      <rect x={-405} y={-150} width={20} height={40} rx={6} fill={lights > 0 ? '#ff3b3b' : '#a01010'} />
      {/* ล้อ */}
      {[-240, 250].map((wx) => (
        <g key={wx} transform={`translate(${wx},-40)`}>
          <circle r={78} fill="#1a1a1a" />
          <circle r={40} fill="#bfc5cc" />
          <circle r={14} fill="#555" />
        </g>
      ))}
    </g>
  );
};

/** รถมุมบน (สำหรับลานจอดรถมุมสูง) */
export const CarTop: React.FC<G & {color: string}> = ({color, ...g}) => (
  <g transform={tf(g)}>
    <rect x={-34} y={-62} width={68} height={124} rx={20} fill={color} stroke="#1c1c1c" strokeWidth={4} />
    <rect x={-26} y={-36} width={52} height={28} rx={8} fill="#2b3d55" />
    <rect x={-26} y={22} width={52} height={20} rx={6} fill="#2b3d55" />
    <rect x={-22} y={-4} width={44} height={22} rx={4} fill="#fff" opacity={0.15} />
  </g>
);

// ---------------- รีโมตรถ ----------------
export const CarRemote: React.FC<G & {pressed?: boolean}> = ({pressed = false, ...g}) => (
  <g transform={tf(g)}>
    <rect x={-34} y={-70} width={68} height={120} rx={26} fill="#22262e" stroke="#000" strokeWidth={4} />
    <circle cx={0} cy={-30} r={18} fill={pressed ? '#ff4d4d' : '#4a5160'} />
    <circle cx={0} cy={16} r={14} fill="#4a5160" />
    <path d="M-10,-80 Q0,-100 10,-80" stroke="#999" strokeWidth={6} fill="none" />
    <circle cx={0} cy={-104} r={10} fill="none" stroke="#c9c9c9" strokeWidth={5} />
  </g>
);

// ---------------- ป้ายลูกศร + เขาวงกต ----------------
export const Maze: React.FC<G & {progress: number; color?: string}> = ({progress, color = '#e9d5ff', ...g}) => {
  const walls: string[] = [];
  const N = 7;
  const size = 70;
  const o = (-N * size) / 2;
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j < N; j++) {
      if (hash(i * 13 + j * 7) > 0.45 && !(i === 0 && j === 3) && !(i === N && j === 3)) walls.push(`M${o + i * size},${o + j * size} L${o + i * size},${o + (j + 1) * size}`);
      if (hash(i * 5 + j * 17 + 3) > 0.45) walls.push(`M${o + j * size},${o + i * size} L${o + (j + 1) * size},${o + i * size}`);
    }
  }
  const visible = Math.floor(walls.length * clamp(progress));
  return (
    <g transform={tf(g)}>
      {walls.slice(0, visible).map((d, i) => (
        <path key={i} d={d} stroke={color} strokeWidth={14} strokeLinecap="round" />
      ))}
    </g>
  );
};

// ---------------- รองเท้าแตะ ----------------
export const Sandal: React.FC<G & {color?: string}> = ({color = '#2f80ed', ...g}) => (
  <g transform={tf(g)}>
    <ellipse cx={0} cy={0} rx={70} ry={150} fill="#f6f1e6" stroke="#5a4a32" strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={56} ry={134} fill={color} opacity={0.25} />
    <path d="M0,-90 Q-70,-10 -60,40 M0,-90 Q70,-10 60,40" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-90} r={12} fill={color} />
  </g>
);

// ---------------- พวงมาลัย ----------------
export const SteeringWheel: React.FC<G> = (g) => (
  <g transform={tf(g)}>
    <circle r={300} fill="none" stroke="#1d2530" strokeWidth={60} />
    <circle r={300} fill="none" stroke="#3a4656" strokeWidth={16} />
    <path d="M-290,30 L-90,60 L90,60 L290,30" stroke="#1d2530" strokeWidth={56} fill="none" strokeLinecap="round" />
    <path d="M0,60 L0,290" stroke="#1d2530" strokeWidth={56} strokeLinecap="round" />
    <circle r={90} fill="#1d2530" />
    <circle r={50} fill="#3a4656" />
  </g>
);

// ---------------- เก้าอี้เกมมิ่ง (บัลลังก์) ----------------
export const GamingChair: React.FC<G & {f: number}> = ({f, ...g}) => {
  const id = useUid('gc');
  const hue = (f * 6) % 360;
  return (
    <g transform={tf(g)}>
      <defs>
        <linearGradient id={`${id}rgb`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${hue},100%,60%)`} />
          <stop offset="0.5" stopColor={`hsl(${(hue + 120) % 360},100%,60%)`} />
          <stop offset="1" stopColor={`hsl(${(hue + 240) % 360},100%,60%)`} />
        </linearGradient>
      </defs>
      {/* ยอดบัลลังก์แหลม */}
      {[-200, -100, 0, 100, 200].map((sx, i) => (
        <path key={i} d={`M${sx - 40},-880 L${sx},${-1040 - (i === 2 ? 80 : 0)} L${sx + 40},-880 Z`} fill="#2a0a0a" stroke="#ffb703" strokeWidth={6} />
      ))}
      {/* พนักพิง */}
      <path d="M-260,-900 Q-300,-500 -230,-200 L230,-200 Q300,-500 260,-900 Q0,-960 -260,-900 Z" fill="#1a1a1a" stroke="#000" strokeWidth={8} />
      <path d="M-200,-860 Q-230,-520 -170,-240 L-110,-240 Q-160,-520 -140,-870 Z" fill={`url(#${id}rgb)`} />
      <path d="M200,-860 Q230,-520 170,-240 L110,-240 Q160,-520 140,-870 Z" fill={`url(#${id}rgb)`} />
      <path d="M-100,-880 L100,-880 L90,-240 L-90,-240 Z" fill="#c1121f" />
      <circle cx={0} cy={-760} r={50} fill="#1a1a1a" stroke="#ffb703" strokeWidth={6} />
      <text x={0} y={-756} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#ffb703">
        D
      </text>
      {/* ที่วางแขน */}
      <rect x={-330} y={-330} width={110} height={40} rx={16} fill="#1a1a1a" stroke={`url(#${id}rgb)`} strokeWidth={6} />
      <rect x={220} y={-330} width={110} height={40} rx={16} fill="#1a1a1a" stroke={`url(#${id}rgb)`} strokeWidth={6} />
      {/* เบาะ */}
      <path d="M-280,-220 L280,-220 Q300,-120 260,-90 L-260,-90 Q-300,-120 -280,-220 Z" fill="#1a1a1a" stroke="#000" strokeWidth={8} />
      <path d="M-240,-200 L240,-200" stroke={`url(#${id}rgb)`} strokeWidth={8} />
      {/* ขาเก้าอี้ */}
      <rect x={-22} y={-90} width={44} height={130} fill="#333" />
      {[-1, -0.5, 0, 0.5, 1].map((k, i) => (
        <g key={i}>
          <path d={`M0,40 L${k * 260},${70 - Math.abs(k) * 10}`} stroke="#222" strokeWidth={26} strokeLinecap="round" />
          <circle cx={k * 260} cy={84 - Math.abs(k) * 10} r={18} fill="#111" />
        </g>
      ))}
    </g>
  );
};

// ---------------- ลูกบอลพลังงาน ----------------
export const EnergyBall: React.FC<G & {f: number; r: number}> = ({f, r, ...g}) => {
  const id = useUid('eb');
  return (
    <g transform={tf(g)} style={{mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#fff6a0" />
          <stop offset="0.65" stopColor="#7dff7a" stopOpacity={0.9} />
          <stop offset="1" stopColor="#1aff6a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={r * 1.8} fill={`url(#${id})`} opacity={0.6} />
      <circle r={r} fill={`url(#${id})`} />
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + f * 0.08;
        const a2 = a + 0.8 + Math.sin(f * 0.3 + i) * 0.3;
        return (
          <path
            key={i}
            d={`M${Math.cos(a) * r * 0.3},${Math.sin(a) * r * 0.3} Q${Math.cos(a + 0.4) * r * 1.2},${Math.sin(a + 0.4) * r * 1.2} ${Math.cos(a2) * r * 0.95},${Math.sin(a2) * r * 0.95}`}
            stroke="#ffffff"
            strokeWidth={6}
            fill="none"
            opacity={0.8}
          />
        );
      })}
    </g>
  );
};

// ---------------- ตั๋วหนัง ----------------
export const Ticket: React.FC<G & {label?: string; shine?: number}> = ({label = 'DOOMSDAY', shine = 0, ...g}) => {
  const id = useUid('tk');
  return (
    <g transform={tf(g)}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#f5a623" />
        </linearGradient>
      </defs>
      <path d="M-160,-80 L160,-80 Q160,-50 180,-50 L180,50 Q160,50 160,80 L-160,80 Q-160,50 -180,50 L-180,-50 Q-160,-50 -160,-80 Z" fill={`url(#${id})`} stroke="#8a4b00" strokeWidth={6} />
      <path d="M90,-74 L90,74" stroke="#8a4b00" strokeWidth={4} strokeDasharray="10 10" />
      <text x={-40} y={-26} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#5a2a00">
        {label}
      </text>
      <text x={-40} y={28} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={600} fontSize={26} fill="#5a2a00">
        โรง 7 • G12
      </text>
      <text x={134} y={0} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#5a2a00" transform="rotate(-90 134 0)">
        ADMIT
      </text>
      {shine > 0 && <path d={`M${-200 + shine * 400},-80 L${-160 + shine * 400},-80 L${-220 + shine * 400},80 L${-260 + shine * 400},80 Z`} fill="#fff" opacity={0.6} />}
    </g>
  );
};

// ---------------- นาฬิกา ----------------
export const Clock: React.FC<G & {t: number}> = ({t, ...g}) => (
  <g transform={tf(g)}>
    <circle r={330} fill="#fff8e7" stroke="#3a2a1a" strokeWidth={28} />
    <circle r={300} fill="none" stroke="#e8d9b5" strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <line key={i} x1={Math.sin(a) * 250} y1={-Math.cos(a) * 250} x2={Math.sin(a) * 285} y2={-Math.cos(a) * 285} stroke="#3a2a1a" strokeWidth={i % 3 === 0 ? 16 : 8} strokeLinecap="round" />;
    })}
    <line x1={0} y1={0} x2={Math.sin(t / 12) * 150} y2={-Math.cos(t / 12) * 150} stroke="#3a2a1a" strokeWidth={22} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(t) * 230} y2={-Math.cos(t) * 230} stroke="#e63946" strokeWidth={12} strokeLinecap="round" />
    <circle r={22} fill="#3a2a1a" />
    <path d="M-120,-420 L-60,-360 M120,-420 L60,-360" stroke="#3a2a1a" strokeWidth={22} strokeLinecap="round" />
    <circle cx={-150} cy={-440} r={60} fill="#e63946" stroke="#3a2a1a" strokeWidth={12} />
    <circle cx={150} cy={-440} r={60} fill="#e63946" stroke="#3a2a1a" strokeWidth={12} />
  </g>
);

// ---------------- ฟองความคิด ----------------
export const ThoughtBubble: React.FC<G & {children?: React.ReactNode; tail?: [number, number]}> = ({children, tail = [-300, 620], ...g}) => {
  const id = useUid('tb');
  return (
    <g transform={tf(g)}>
      <defs>
        <clipPath id={id}>
          <ellipse cx={0} cy={0} rx={420} ry={320} />
        </clipPath>
      </defs>
      <circle cx={tail[0] * 0.55} cy={tail[1] * 0.55} r={30} fill="#fff" stroke="#e7a3c4" strokeWidth={6} />
      <circle cx={tail[0] * 0.8} cy={tail[1] * 0.8} r={18} fill="#fff" stroke="#e7a3c4" strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 400} cy={Math.sin(a) * 300} r={95} fill="#fff" stroke="#e7a3c4" strokeWidth={6} />;
      })}
      <ellipse cx={0} cy={0} rx={430} ry={330} fill="#fff" />
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};

/** เก้าอี้โรงหนัง (แถว) */
export const TheaterSeats: React.FC<{y: number; count?: number; color?: string; s?: number; x0?: number}> = ({y, count = 7, color = '#b0123a', s = 1, x0 = -420}) => (
  <g>
    {Array.from({length: count}, (_, i) => (
      <g key={i} transform={`translate(${x0 + i * 140 * s},${y}) scale(${s})`}>
        <rect x={-60} y={-130} width={120} height={150} rx={30} fill={color} stroke="#5a0a1e" strokeWidth={5} />
        <rect x={-70} y={10} width={140} height={50} rx={14} fill="#8a0e2e" />
      </g>
    ))}
  </g>
);

/** ตึกโรงหนังไกล ๆ */
export const CinemaBuilding: React.FC<G & {f: number}> = ({f, ...g}) => (
  <g transform={tf(g)}>
    <rect x={-260} y={-420} width={520} height={420} fill="#ffffff" stroke="#1d4e89" strokeWidth={8} />
    <path d="M-290,-420 L0,-560 L290,-420 Z" fill="#ff5d8f" stroke="#1d4e89" strokeWidth={8} />
    <rect x={-200} y={-380} width={400} height={90} rx={12} fill="#1d4e89" />
    <text x={0} y={-334} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#ffe08a">
      CINEMA
    </text>
    {Array.from({length: 14}, (_, i) => (
      <circle key={i} cx={-190 + i * 29} cy={-270} r={7} fill={Math.floor(f / 5 + i) % 2 ? '#ffd23f' : '#c99a00'} />
    ))}
    <rect x={-90} y={-200} width={180} height={200} fill="#8e1626" />
    <rect x={-6} y={-200} width={12} height={200} fill="#2a0308" />
  </g>
);

/** ห้อง/บ้าน: ประตูไม้ในพายุ */
export const StormHouse: React.FC<{f: number; doorOpen: number; flash: number}> = ({doorOpen, flash}) => (
  <g>
    <path d="M140,700 L540,420 L940,700 L940,1500 L140,1500 Z" fill="#0b2a20" stroke="#02130d" strokeWidth={10} />
    <path d="M100,720 L540,400 L980,720" stroke="#02130d" strokeWidth={40} fill="none" strokeLinecap="round" />
    <rect x={200} y={800} width={180} height={180} fill={flash > 0.3 ? '#eaffef' : '#0f3d2c'} stroke="#02130d" strokeWidth={10} />
    <path d="M290,800 L290,980 M200,890 L380,890" stroke="#02130d" strokeWidth={8} />
    <rect x={700} y={800} width={180} height={180} fill={flash > 0.3 ? '#eaffef' : '#0f3d2c'} stroke="#02130d" strokeWidth={10} />
    <path d="M790,800 L790,980 M700,890 L880,890" stroke="#02130d" strokeWidth={8} />
    {/* ช่องประตู (แสงข้างใน) */}
    <rect x={420} y={1080} width={240} height={420} fill="#9dffcf" opacity={0.85} />
    <g transform={`translate(420,0) scale(${lerp(1, 0.15, clamp(doorOpen))},1) translate(-420,0)`}>
      <rect x={420} y={1080} width={240} height={420} fill="#3a2414" stroke="#1a0f06" strokeWidth={8} />
      <rect x={450} y={1110} width={180} height={150} fill="#4a2e1a" />
      <rect x={450} y={1290} width={180} height={180} fill="#4a2e1a" />
      <circle cx={630} cy={1290} r={12} fill="#f5c542" />
    </g>
  </g>
);

/** แผ่นฟอยล์ห่อข้าว (ลอยมาแปะหน้า) */
export const FoilSheet: React.FC<G & {crumple?: number}> = ({crumple = 0, ...g}) => {
  const id = useUid('fs');
  const pts = Array.from({length: 18}, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = lerp(1, 0.82 + hash(i * 3) * 0.3, crumple);
    return `${Math.cos(a) * 200 * r},${Math.sin(a) * 160 * r}`;
  }).join(' ');
  return (
    <g transform={tf(g)}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#b8c3ce" />
          <stop offset="0.7" stopColor="#eef2f6" />
          <stop offset="1" stopColor="#8f9aa6" />
        </linearGradient>
      </defs>
      <polygon points={pts} fill={`url(#${id})`} stroke="#6c7783" strokeWidth={5} />
      {/* ข้าวมันไก่ที่เคยห่อ :) */}
      <circle cx={-40} cy={20} r={10} fill="#fff" />
      <circle cx={30} cy={-10} r={8} fill="#fff" />
    </g>
  );
};

/** ป้ายลานจอด "P" */
export const ParkingSign: React.FC<G> = (g) => (
  <g transform={tf(g)}>
    <rect x={-10} y={0} width={20} height={400} fill="#5b6770" />
    <rect x={-90} y={-180} width={180} height={180} rx={24} fill="#1d6fd1" stroke="#fff" strokeWidth={8} />
    <text x={0} y={-86} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={130} fill="#fff">
      P
    </text>
  </g>
);

export const Spacer = () => <rect x={0} y={0} width={W} height={H} fill="none" />;
