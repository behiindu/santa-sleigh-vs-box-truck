// ซีน 11–20 (0:20–0:40)
import React from 'react';
import {Oun, Helmet} from '../components/Oun';
import {Bg, Camera, PopText, Vignette, Floor, Spawn, Txt, Flash, W, H} from '../components/ui';
import {Fog, NeonGrid, MatrixRain, Spotlight, Vortex, Motes, GodRays, Sparkles, SpeedLines, Rain, Lightning, Stars} from '../components/fx';
import {Phone, Bell, Keyboard, CommentBox, CarSide, CarTop, CarRemote, ParkingSign, Maze, Sandal, SteeringWheel, Coin, Ticket, PopcornBucket, StormHouse} from '../components/props';
import {clamp, ease, lerp, prog, pop, graphemes, fmtNum, hash, mix, SPRING_HARD, SPRING_SOFT} from '../lib/anim';
import {morphPath, arrowPts, rectPts, circlePts, consolePts} from '../lib/morph';
import {FONT} from '../lib/fonts';
import type {SceneProps} from './scenes1';

// ============ 11 ซูมเข้าจอมือถือ "เจาะลึกดูมเดย์ 45 นาที" ============
export const Scene11: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const z = ease.inOutExpo(prog(p, 0.08, 0.55));
  const phone = [540 + 70, 1640 - 228 - 150];
  return (
    <>
      <Camera zoom={lerp(1, 6.2, z)} cx={lerp(540, phone[0], z)} cy={lerp(1120, phone[1], z)} frame={f}>
        <Bg stops={['#121419', '#22262f', '#3a3f4a']} angle={90} />
        {/* ห้องมืด ๆ มีโซฟา */}
        <rect x={-100} y={1250} width={1280} height={400} rx={60} fill="#2b2f3a" />
        <rect x={-100} y={1180} width={1280} height={140} rx={50} fill="#343947" />
        <Floor y={1640} top="#1b1e25" bottom="#0c0e12" />
        {/* แสงจอฟ้าส่องหน้า */}
        <ellipse cx={phone[0]} cy={phone[1]} rx={420} ry={360} fill="#4fb3ff" opacity={0.18} style={{filter: 'blur(40px)'}} />
        <Oun x={540} y={1640} s={1} arms="phone" t={f} look={[3, 3]} faceLight="#7fd3ff" faceLightOpacity={0.5} rim="#7fd3ff" rimSide="right" rightItem={<Phone x={0} y={-150} s={0.35} f={f} progress={ease.linear(prog(p, 0.5, 1)) * 0.08} />} />
      </Camera>
      <PopText text="45 นาที" x={540} y={1650} f={f} delay={Math.round(d * 0.62)} size={150} color="#ffd23f" stroke="#0b1e3d" strokeWidth={18} config={SPRING_HARD} rot={-6} />
      <Vignette strength={0.6} />
    </>
  );
};

// ============ 12 แจ้งเตือน 99+ ทฤษฎีสมคบคิด ============
const NODES: {x: number; y: number; kind: string; label: string}[] = [
  {x: 220, y: 560, kind: 'bucket', label: 'ป๊อปคอร์นหมด?'},
  {x: 860, y: 520, kind: 'helmet', label: 'หมวกเหล็ก'},
  {x: 170, y: 1060, kind: 'coin', label: '10 บาท'},
  {x: 900, y: 1040, kind: 'ticket', label: 'ตั๋วโรง 7'},
  {x: 540, y: 820, kind: 'q', label: 'ตอนจบคือ?'},
  {x: 300, y: 1420, kind: 'q2', label: 'ฉากหลังเครดิต'},
  {x: 800, y: 1420, kind: 'q3', label: '14,000,605'},
];
const LINKS: [number, number][] = [
  [0, 4], [1, 4], [2, 4], [3, 4], [0, 2], [1, 3], [5, 4], [6, 4], [5, 6], [0, 1], [2, 5], [3, 6],
];

export const Scene12: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  return (
    <>
      <Bg stops={['#000d05', '#00210d', '#003d1a']} angle={90} />
      <NeonGrid f={f} color="#33ff88" horizon={1300} opacity={0.5} />
      <MatrixRain f={f} opacity={0.22} />
      <Camera zoom={lerp(1.08, 1, ease.outCubic(p))} cx={540} cy={960} frame={f} shake={p > 0.85 ? 4 : 0}>
        {/* เส้นโยง (วาดทีละเส้น) */}
        {LINKS.map(([a, b], i) => {
          const A = NODES[a];
          const B = NODES[b];
          const len = Math.hypot(B.x - A.x, B.y - A.y);
          const t = ease.outCubic(prog(p, 0.12 + i * 0.045, 0.3 + i * 0.045));
          return (
            <g key={i}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#ff2d55" strokeWidth={14} opacity={0.25} strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#ff4d6d" strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
            </g>
          );
        })}
        {NODES.map((n, i) => (
          <Spawn key={i} f={f} delay={4 + i * 5} x={n.x} y={n.y} rot={(hash(i) - 0.5) * 30}>
            <g transform={`rotate(${(hash(i * 3) - 0.5) * 10})`}>
              <rect x={-120} y={-110} width={240} height={220} rx={10} fill="#e9ffe9" stroke="#38ff7a" strokeWidth={5} />
              <g transform="translate(0,-20)">
                {n.kind === 'bucket' && <PopcornBucket s={0.32} />}
                {n.kind === 'helmet' && <Helmet s={0.38} y={-10} />}
                {n.kind === 'coin' && <Coin s={0.55} spin={0} />}
                {n.kind === 'ticket' && <Ticket s={0.55} />}
                {n.kind.startsWith('q') && <Txt text="?" x={0} y={0} size={130} weight={800} color="#0a3d1f" />}
              </g>
              <Txt text={n.label} x={0} y={80} size={30} weight={600} color="#0a3d1f" />
              <circle cx={0} cy={-104} r={14} fill="#ff2d55" stroke="#7a0010" strokeWidth={4} />
            </g>
          </Spawn>
        ))}
        <Oun x={540} y={1880} s={0.7} arms="phone" t={f} faceLight="#38ff7a" faceLightOpacity={0.45} rim="#38ff7a" rimSide="top" shadow="none" />
      </Camera>
      <Spawn f={f} delay={Math.round(d * 0.08)} x={540} y={230} config={SPRING_HARD}>
        <Bell ring={f * 0.7} count="99+" s={0.95} />
      </Spawn>
      <Flash f={f} at={Math.round(d * 0.08)} dur={10} color="#38ff7a" peak={0.35} />
      <Vignette strength={0.5} />
    </>
  );
};

// ============ 13 คีย์บอร์ดยักษ์ พิมพ์ "หนังดีมากครับ" ============
export const Scene13: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const g = graphemes('หนังดีมากครับ');
  const typed = Math.floor(g.length * prog(p, 0.12, 0.72));
  const typeT = (k: number) => Math.round(d * (0.12 + (0.6 * k) / g.length));
  const lastKey = Array.from({length: g.length}, (_, k) => typeT(k)).filter((t) => t <= f).pop() ?? -100;
  const pressed = f - lastKey < 6 && typed > 0 ? [Math.floor(hash(typed * 7.3) * 45)] : [];
  const enterAt = Math.round(d * 0.8);
  if (f >= enterAt && f < enterAt + 8) pressed.push(99);
  const posted = f >= enterAt;
  return (
    <>
      <Bg stops={['#020b2e', '#06208f', '#0a3cff']} angle={90} />
      <NeonGrid f={f} color="#3df2ff" horizon={1050} opacity={0.35} speed={1} />
      <Camera zoom={lerp(1, 1.06, p)} cx={540} cy={1000} frame={f} shake={pressed.length ? 3 : 0}>
        <Oun x={540} y={1330} s={0.95} arms="type" t={f} look={[0, 4]} faceLight="#3df2ff" faceLightOpacity={0.35} shadow="none" />
        <Keyboard x={540} y={1480} s={1} pressed={pressed} />
        <CommentBox x={540} y={640} text={g.slice(0, typed).join('')} caret={!posted && Math.floor(f / 15) % 2 === 0} s={posted ? 1 + 0.05 * Math.max(0, 1 - (f - enterAt) / 10) : 1} />
        {posted && (
          <Spawn f={f} delay={enterAt + 4} x={850} y={760}>
            <rect x={-110} y={-36} width={220} height={72} rx={36} fill="#ff2d55" />
            <Txt text="ถูกใจ 1" x={0} y={0} size={38} weight={800} color="#fff" />
          </Spawn>
        )}
      </Camera>
      {/* แฟลชทุกครั้งที่กดคีย์ */}
      {pressed.length > 0 && <rect x={0} y={0} width={W} height={H} fill="#9ff6ff" opacity={0.12 * (1 - (f - lastKey) / 6)} />}
      <Flash f={f} at={enterAt} dur={12} color="#ffffff" peak={0.7} />
      <PopText text="ส่ง" x={250} y={1080} f={f} delay={enterAt} size={110} color="#ffffff" stroke="#06208f" strokeWidth={14} config={SPRING_HARD} />
      <Vignette strength={0.45} color="#000a2e" />
    </>
  );
};

// ============ 14 ลานจอดรถ กดรีโมตเงียบกริบ ============
export const Scene14: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const presses = [0.25, 0.55];
  const pressed = presses.some((t) => p > t && p < t + 0.08);
  return (
    <>
      <Bg stops={['#1b2620', '#2f4236', '#4e6658']} angle={90} />
      {/* เสาและเพดานลานจอด */}
      <rect x={-50} y={0} width={1180} height={260} fill="#26342c" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={60 + i * 300} y={250} width={10} height={60} fill="#8fa598" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`l${i}`} x={20 + i * 300} y={300} width={90} height={14} rx={7} fill="#e9fff0" opacity={0.6 + 0.4 * Math.sin(f * 0.3 + i * 2) * (i === 2 ? 1 : 0.1)} />
      ))}
      <ParkingSign x={140} y={760} s={0.8} />
      <Floor y={1180} top="#3c5246" bottom="#1d2a22" />
      {Array.from({length: 6}, (_, i) => (
        <line key={i} x1={i * 220 - 120} y1={1180} x2={i * 320 - 420} y2={1920} stroke="#d7e3db" strokeWidth={6} opacity={0.4} />
      ))}
      {[
        [300, 1180, '#7a8a9a'],
        [700, 1190, '#a04050'],
        [1050, 1185, '#506a9a'],
      ].map(([x, y, c], i) => (
        <CarSide key={i} x={x as number} y={y as number} s={0.55} color={c as string} />
      ))}
      <Fog f={f} color="#c7d9cd" opacity={0.3} y={1250} />
      <Oun x={430} y={1640} s={1} arms="remote" t={f} look={[6, 0]} rightItem={<CarRemote x={0} y={-40} s={1} pressed={pressed} />} />
      {/* คลื่นสัญญาณรีโมต (ไม่มีอะไรตอบสนอง) */}
      {presses.map((t, k) => {
        const q = prog(p, t, t + 0.25);
        if (q <= 0 || q >= 1) return null;
        return [0, 0.25, 0.5].map((o, i) => {
          const r = 40 + (q + o) * 380;
          return <path key={`${k}${i}`} d={`M${726},${1260 - r * 0.6} A${r},${r} 0 0,1 ${726},${1260 + r * 0.6}`} stroke="#e9fff0" strokeWidth={8} fill="none" opacity={(1 - q) * 0.7} />;
        });
      })}
      <PopText text="(เงียบ)" x={760} y={820} f={f} delay={Math.round(d * 0.7)} size={96} color="#e9fff0" stroke="#1b2620" strokeWidth={12} />
      <Fog f={f + 200} color="#c7d9cd" opacity={0.18} y={1700} />
      <Vignette strength={0.5} />
    </>
  );
};

// ============ 15 มุมสูง รถเป็นร้อยคัน ความจำ 0% ============
export const Scene15: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const z = ease.outCubic(prog(p, 0, 0.6));
  const colors = ['#e94f64', '#3e7bd6', '#f5f5f5', '#2b2b2b', '#9aa3ad', '#f5c542', '#3fa36b', '#c0c6cc'];
  const cars: React.ReactNode[] = [];
  for (let r = -8; r <= 8; r++) {
    for (let c = -5; c <= 5; c++) {
      if (r === 0 && c === 0) continue;
      if (hash(r * 31 + c * 7) < 0.06) continue;
      const x = 540 + c * 100;
      const y = 960 + r * 160 + (Math.abs(r) % 2 ? 0 : 0);
      cars.push(<CarTop key={`${r}${c}`} x={x} y={y} s={1} rot={hash(r + c * 3) * 6 - 3} color={colors[Math.floor(hash(r * 13 + c * 17) * colors.length)]} />);
    }
  }
  return (
    <>
      <Camera zoom={lerp(3.2, 0.95, z)} cx={540} cy={960} frame={f} rot={lerp(8, 0, z)}>
        <Bg stops={['#5c5f63', '#7a7e83', '#9a9ea3']} angle={90} />
        {/* เส้นช่องจอด */}
        {Array.from({length: 18}, (_, r) => (
          <g key={r}>
            {Array.from({length: 12}, (_, c) => (
              <line key={c} x1={540 + (c - 5.5) * 100} y1={960 + (r - 8.5) * 160 + 20} x2={540 + (c - 5.5) * 100} y2={960 + (r - 8.5) * 160 + 140} stroke="#f0f0f0" strokeWidth={4} opacity={0.7} />
            ))}
          </g>
        ))}
        {cars}
        {/* อ้วนมุมบน (จุดเล็ก ๆ ตรงกลาง) */}
        <g transform="translate(540,960)">
          <circle r={46} fill="#0f9d6b" stroke="#033b27" strokeWidth={5} />
          <circle r={26} cy={6} fill="#ff9cc6" />
          <path d="M-10,0 L-4,0 M4,0 L10,0" stroke="#2b1020" strokeWidth={3} strokeLinecap="round" />
        </g>
      </Camera>
      {/* สปอตไลต์วงกลม */}
      <defs>
        <radialGradient id="s15spot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <circle cx={540} cy={960} r={lerp(700, 260, z)} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={2000} />
      <circle cx={540} cy={960} r={lerp(700, 260, z)} fill="url(#s15spot)" />
      <circle cx={540} cy={960} r={lerp(700, 260, z)} fill="#fff8dc" opacity={0.12} />
      <Spawn f={f} delay={Math.round(d * 0.5)} x={540} y={1520} config={SPRING_HARD}>
        <rect x={-380} y={-110} width={760} height={220} rx={40} fill="#1d1f22" stroke="#ff4d4d" strokeWidth={8} />
        <rect x={-340} y={-50} width={120} height={100} rx={12} fill="none" stroke="#ff4d4d" strokeWidth={8} />
        <rect x={-220} y={-22} width={16} height={44} rx={4} fill="#ff4d4d" />
        <rect x={-330} y={-40} width={10} height={80} fill="#ff4d4d" opacity={Math.floor(f / 10) % 2} />
        <Txt text="ความจำ 0%" x={60} y={0} size={100} weight={800} color="#ff4d4d" />
      </Spawn>
    </>
  );
};

// ============ 16 ลูกศรมอร์ฟเป็นเขาวงกตหมุนติ้ว ============
export const Scene16: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const m = ease.inOutCubic(prog(p, 0.08, 0.4));
  const spin = ease.inCubic(prog(p, 0.35, 1)) * 900;
  const A = arrowPts(540, 900, 1.5);
  const B = rectPts(540 - 260, 900 - 260, 520, 520);
  const a = f * 0.2;
  return (
    <>
      <Bg stops={['#12031f', '#250840', '#3d0f5c']} angle={90} radial />
      <Vortex f={f} cx={540} cy={900} color="#b06cff" opacity={0.3} speed={1 + p * 3} />
      <Stars f={f} count={50} color="#e3c9ff" />
      {/* เสาป้าย */}
      <rect x={530} y={1000} width={20} height={600} fill="#6b4a9a" opacity={1 - m} />
      <g transform={`rotate(${spin} 540 900)`}>
        <path d={morphPath(A, B, m, 180)} fill={mix('#ffd23f', '#2a0a45', m)} stroke={mix('#7a5608', '#e9d5ff', m)} strokeWidth={14} strokeLinejoin="round" />
        {m < 0.5 && <Txt text="ทางออก" x={520} y={900} size={70} weight={800} color="#3a2600" opacity={1 - m * 2} />}
        <Maze x={540} y={900} s={1.05} progress={prog(p, 0.3, 0.7)} />
        {p > 0.4 && <circle cx={540} cy={900} r={18} fill="#ff2d55" />}
      </g>
      <Oun x={540} y={1760} s={0.75} arms="down" t={f} look={[Math.cos(a) * 6, Math.sin(a) * 4]} rim="#c18cff" rimSide="top" />
      <PopText text="ไปทางไหนดี" x={540} y={250} f={f} delay={Math.round(d * 0.45)} size={80} color="#e9d5ff" stroke="#250840" strokeWidth={12} />
      <Vignette strength={0.55} />
    </>
  );
};

// ============ 17 รองเท้าแตะ + ตัวเลขก้าวเดิน 12,480 ============
export const Scene17: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const steps = Math.round(12480 * ease.outQuad(prog(p, 0.12, 0.85)));
  const jit = 1 + 0.08 * Math.abs(Math.sin(f * 1.1)) * (p < 0.85 ? 1 : 0);
  const stepPhase = f * 0.35;
  const lift = (k: number) => Math.max(0, Math.sin(stepPhase + k * Math.PI));
  return (
    <>
      <Bg stops={['#3d1209', '#6b2318', '#b0442c']} angle={90} />
      {/* เงาเข้ม */}
      <path d="M0,1100 L1080,900 L1080,1920 L0,1920 Z" fill="#2a0a05" opacity={0.35} />
      {/* รอยเท้า */}
      {Array.from({length: 8}, (_, i) => (
        <ellipse key={i} cx={200 + (i % 2) * 140 + i * 60} cy={1820 - i * 90} rx={36} ry={70} fill="#2a0a05" opacity={0.25} transform={`rotate(-20 ${200 + (i % 2) * 140 + i * 60} ${1820 - i * 90})`} />
      ))}
      {[0, 1].map((k) => {
        const x = k === 0 ? 390 : 690;
        const l = lift(k);
        return (
          <Spawn key={k} f={f} delay={2 + k * 5} x={x} y={1300} config={SPRING_HARD}>
            <ellipse cx={30} cy={170 + l * 10} rx={90 - l * 20} ry={30} fill="#000" opacity={0.45 - l * 0.2} />
            <g transform={`translate(0,${-l * 140}) rotate(${(k ? 1 : -1) * 8 + l * 10})`}>
              <Sandal s={1.1} color={k ? '#2f80ed' : '#2f80ed'} />
            </g>
          </Spawn>
        );
      })}
      <g transform={`translate(540,600) scale(${jit})`}>
        <Txt text={fmtNum(steps)} x={0} y={0} size={210} weight={800} color="#ffe2d6" stroke="#3d1209" strokeWidth={22} />
      </g>
      <Txt text="ก้าว" x={540} y={780} size={80} weight={600} color="#ffb59e" />
      <Oun x={540} y={1840} s={0.5} arms="run" legs="walk" t={f} shadow="soft" />
      {p > 0.86 && <PopText text="!" x={860} y={520} f={f} delay={Math.round(d * 0.86)} size={180} color="#ffd23f" stroke="#3d1209" strokeWidth={16} />}
      <Vignette strength={0.55} color="#1a0502" />
    </>
  );
};

// ============ 18 เปิดประตูรถสำเร็จ แสงทองพุ่งจากเบาะ ============
export const Scene18: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const door = ease.outBack(prog(p, 0.12, 0.45), 1.2);
  const glow = ease.outCubic(prog(p, 0.25, 0.7));
  return (
    <>
      <Camera zoom={lerp(1, 1.08, ease.inOutQuad(p))} cx={560} cy={1150} frame={f} shake={glow > 0 && glow < 0.4 ? 4 : 0}>
        <Bg stops={['#c97a00', '#ffb703', '#ffe08a']} angle={90} radial cy={0.6} />
        <Floor y={1480} top="#d99a1a" bottom="#8a5a00" />
        <GodRays cx={560} cy={1260} f={f} dir={-90} spread={160} count={16} length={1800} color="#fff6c2" opacity={0.6 * glow} width={6} />
        <CarSide x={620} y={1480} s={1.1} color="#e94f64" doorOpen={door} glow={glow} />
        <Oun x={170} y={1620} s={0.72} arms="down" t={f} look={[7, 0]} faceLight="#fff3a0" faceLightOpacity={0.5 * glow} rim="#fff6c2" rimSide="right" />
        <Sparkles f={f} cx={560} cy={1240} radius={420 * glow + 1} count={20} color="#fffbe0" />
      </Camera>
      <Motes f={f} count={70} color="#fff6c2" rise={1.2} />
      <PopText text="เจอแล้ว!" x={540} y={420} f={f} delay={Math.round(d * 0.35)} size={140} color="#fffbe0" stroke="#8a4b00" strokeWidth={16} glow="#fff3a0" config={SPRING_HARD} />
      <Flash f={f} at={Math.round(d * 0.25)} dur={16} color="#fffbe0" peak={0.6} />
    </>
  );
};

// ============ 19 มอร์ฟพวงมาลัยเป็นแผงควบคุมยานอวกาศ ============
export const Scene19: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const m = ease.inOutCubic(prog(p, 0.12, 0.5));
  const det = prog(p, 0.45, 0.7);
  const A = circlePts(540, 1500, 300, 96);
  const B = consolePts(540, 1500, 1);
  return (
    <>
      <Bg stops={['#010a18', '#021a33', '#0a5c8a']} angle={90} />
      {/* กระจกหน้ารถ -> หน้าต่างยาน */}
      <path d="M40,200 L1040,200 L980,1050 L100,1050 Z" fill="#000814" stroke="#1d3d5c" strokeWidth={20} />
      <Stars f={f} count={60} area={[100, 220, 880, 800]} />
      {det > 0 && <SpeedLines f={f} mode="radial" cx={540} cy={620} count={36} color="#9fe9ff" opacity={0.5 * det} />}
      <Oun x={540} y={1530} s={1.05} arms="down" t={f} faceLight="#38d5ff" faceLightOpacity={0.25 + det * 0.3} rim="#38d5ff" rimSide="top" shadow="none" />
      {/* คอนโซล */}
      <rect x={-60} y={1500} width={1200} height={500} fill="#06121f" />
      <g opacity={1 - m}>
        <SteeringWheel x={540} y={1500} s={1} />
      </g>
      <path d={morphPath(A, B, m, 200)} fill={m > 0.02 ? mix('#1d2530', '#0b2c48', m) : 'none'} fillOpacity={m} stroke={mix('#3a4656', '#38d5ff', m)} strokeWidth={14} strokeLinejoin="round" />
      <g opacity={det}>
        {/* เรดาร์ */}
        <circle cx={540} cy={1480} r={110} fill="#03263f" stroke="#38d5ff" strokeWidth={6} />
        <circle cx={540} cy={1480} r={60} fill="none" stroke="#38d5ff" strokeWidth={3} opacity={0.6} />
        <path d={`M540,1480 L${540 + Math.cos(f * 0.12) * 110},${1480 + Math.sin(f * 0.12) * 110}`} stroke="#7df9ff" strokeWidth={6} />
        <circle cx={580} cy={1440} r={8} fill="#ff4d6d" opacity={Math.floor(f / 10) % 2} />
        {/* ปุ่ม */}
        {Array.from({length: 12}, (_, i) => (
          <rect
            key={i}
            x={i < 6 ? 150 + (i % 3) * 70 : 720 + (i % 3) * 70}
            y={1400 + Math.floor((i % 6) / 3) * 70}
            width={50}
            height={44}
            rx={10}
            fill={['#ff4d6d', '#ffd23f', '#38ff7a', '#38d5ff'][i % 4]}
            opacity={0.4 + 0.6 * (Math.floor(f / 7 + i * 3) % 3 === 0 ? 1 : 0.3)}
          />
        ))}
        {/* คันโยก */}
        <rect x={420} y={1560} width={14} height={70} fill="#9fb3c8" transform={`rotate(${Math.sin(f * 0.1) * 20} 427 1630)`} />
        <circle cx={427} cy={1560} r={16} fill="#ff4d6d" />
        <rect x={640} y={1560} width={14} height={70} fill="#9fb3c8" />
        <circle cx={647} cy={1560} r={16} fill="#38ff7a" />
        <Txt text="HYPERDRIVE" x={540} y={1320} size={40} weight={800} color="#7df9ff" letterSpacing={6} />
      </g>
      <PopText text="พร้อมทะยาน" x={540} y={1800} f={f} delay={Math.round(d * 0.6)} size={90} color="#7df9ff" stroke="#010a18" strokeWidth={12} glow="#38d5ff" />
      <Vignette strength={0.5} />
    </>
  );
};

// ============ 20 [เริ่มพีค] ฟ้าผ่า เดินเข้าห้องกลางพายุ ============
export const Scene20: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const strikes = [Math.round(d * 0.02), Math.round(d * 0.58)];
  const lastStrike = strikes.filter((s) => s <= f).pop() ?? -100;
  const flash = Math.max(0, 1 - (f - lastStrike) / 14);
  const walk = ease.inOutQuad(prog(p, 0.1, 0.95));
  const doorOpen = ease.outCubic(prog(p, 0.35, 0.6));
  return (
    <>
      <Camera frame={f} shake={flash * 14} zoom={lerp(1, 1.1, p)} cx={540} cy={1100}>
        <Bg stops={['#010f0a', mix('#022b1f', '#9dffcf', flash * 0.6), '#065c40']} angle={90} />
        {flash > 0.05 && <Lightning x1={lerp(200, 800, hash(lastStrike))} y1={-50} x2={lerp(300, 700, hash(lastStrike + 3))} y2={600} seed={lastStrike} width={14} opacity={flash} />}
        <StormHouse f={f} doorOpen={doorOpen} flash={flash} />
        <Floor y={1500} top="#063524" bottom="#010f0a" />
        <Oun x={lerp(200, 540, walk)} y={lerp(1820, 1520, walk)} s={lerp(0.95, 0.5, walk)} arms="down" legs="walk" t={f} wet={1} rim="#9dffcf" rimSide="top" />
      </Camera>
      <Rain f={f} count={170} angle={24} speed={52} color="#bfffe0" opacity={0.5} splashY={1560} />
      <Flash f={f} at={strikes[0]} dur={12} color="#eaffef" peak={0.9} />
      <Flash f={f} at={strikes[1]} dur={12} color="#eaffef" peak={0.8} />
      <PopText text="เปรี้ยง!!" x={540} y={330} f={f} delay={strikes[0] + 2} size={150} color="#eaffef" stroke="#022b1f" strokeWidth={16} rot={-8} config={SPRING_HARD} />
      <Vignette strength={0.6} />
    </>
  );
};

