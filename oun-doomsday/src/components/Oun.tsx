// ตัวละครหลัก "อ้วน" — ตัวกลมป้อมสีชมพู สวมฮู้ดเขียวมรกตสไตล์ Doom หน้าตายตลอดเรื่อง
// พิกัด local: จุด (0,0) = กึ่งกลางพื้นใต้เท้า, ความสูงตัวละคร ~480px ที่ s=1
import React from 'react';
import {useUid} from '../lib/uid';
import {helmetPts, toPath} from '../lib/morph';
import {lerp} from '../lib/anim';

export const C = {
  skin: '#ff9cc6',
  skinShade: '#f27aae',
  skinDeep: '#d85c93',
  hood: '#0f9d6b',
  hoodLight: '#2fd193',
  hoodDark: '#06603f',
  hoodDeep: '#033b27',
  ink: '#2b1020',
  gold: '#f5c542',
  white: '#ffffff',
};

export type ArmPose = 'down' | 'hold' | 'wave' | 'fly' | 'raise' | 'phone' | 'type' | 'remote' | 'ticket' | 'run' | 'point';
export type EyeMode = 'deadpan' | 'sleep' | 'glow' | 'down';
export type LegMode = 'stand' | 'run' | 'sit' | 'walk';

export type OunProps = {
  x?: number;
  y?: number;
  s?: number;
  rot?: number;
  flip?: boolean;
  arms?: ArmPose;
  t?: number; // เฟรมสำหรับแอนิเมชันท่าทาง
  eyes?: EyeMode;
  look?: [number, number];
  mask?: number; // ฟอยล์หน้ากาก 0..1
  helmet?: number; // หมวกเกราะ 0..1 (ตำแหน่งตกลงมาบนหัว)
  cape?: number; // ผ้าคลุมฮู้ด 0..1
  capeWind?: number;
  legs?: LegMode;
  squash?: number; // 1 = ปกติ
  faceLight?: string;
  faceLightOpacity?: number;
  rim?: string;
  rimSide?: 'left' | 'right' | 'top';
  shadow?: 'none' | 'soft' | 'long';
  shadowAngle?: number;
  shadowLen?: number;
  leftItem?: React.ReactNode;
  rightItem?: React.ReactNode;
  centerItem?: React.ReactNode; // ของที่ถือสองมือ (วาดก่อนมือ)
  wet?: number;
  blink?: boolean;
};

type V = [number, number];

const handTargets = (pose: ArmPose, t: number): {L: V; R: V} => {
  switch (pose) {
    case 'hold':
      return {L: [-92, -128], R: [92, -128]};
    case 'ticket':
      return {L: [-46, -150], R: [46, -150]};
    case 'wave': {
      const w = Math.sin(t * 0.38) * 46;
      return {L: [-205, -88], R: [232 + w, -372 - Math.abs(w) * 0.2]};
    }
    case 'fly':
      return {L: [-214, -112], R: [128, -486]};
    case 'raise': {
      const j = Math.sin(t * 0.9) * 6;
      return {L: [-218 - j, -478 + j], R: [218 + j, -478 - j]};
    }
    case 'phone':
      return {L: [-205, -88], R: [70, -228]};
    case 'type': {
      const a = Math.sin(t * 1.3) * 14;
      const b = Math.sin(t * 1.3 + Math.PI) * 14;
      return {L: [-128, -66 + a], R: [128, -66 + b]};
    }
    case 'remote':
      return {L: [-205, -88], R: [276, -236]};
    case 'point':
      return {L: [-205, -88], R: [262, -300]};
    case 'run': {
      const ph = t * 0.55;
      return {
        L: [-150 + Math.sin(ph) * 90, -150 - Math.cos(ph) * 50],
        R: [150 - Math.sin(ph) * 90, -150 + Math.cos(ph) * 50],
      };
    }
    case 'down':
    default:
      return {L: [-205, -88], R: [205, -88]};
  }
};

const armPath = (sx: number, sy: number, hx: number, hy: number, bend: number) => {
  const mx = (sx + hx) / 2;
  const my = (sy + hy) / 2;
  const dx = hx - sx;
  const dy = hy - sy;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return `M${sx},${sy} Q${mx + nx * bend},${my + ny * bend} ${hx},${hy}`;
};

const Foil: React.FC<{amt: number; id: string}> = ({amt, id}) => {
  if (amt <= 0) return null;
  const pts: V[] = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + ((i * 37) % 7) / 60;
    pts.push([Math.cos(a) * 128 * r, -286 + Math.sin(a) * 110 * r]);
  }
  const outline = toPath(pts);
  const holes = `M-70,-292 a30,24 0 1,0 60,0 a30,24 0 1,0 -60,0 Z M10,-292 a30,24 0 1,0 60,0 a30,24 0 1,0 -60,0 Z`;
  return (
    <g opacity={Math.min(1, amt * 1.4)} transform={`translate(0,-286) scale(${lerp(1.5, 1, amt)}) translate(0,286)`}>
      <defs>
        <linearGradient id={`${id}foil`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.25" stopColor="#c9d2dc" />
          <stop offset="0.5" stopColor="#f3f6f9" />
          <stop offset="0.75" stopColor="#9ea9b5" />
          <stop offset="1" stopColor="#e6ebf0" />
        </linearGradient>
      </defs>
      <path d={`${outline} ${holes}`} fill={`url(#${id}foil)`} fillRule="evenodd" stroke="#7d8894" strokeWidth={4} />
      {/* รอยยับของฟอยล์ */}
      {[
        [-110, -330, -40, -300],
        [-20, -380, 20, -320],
        [60, -350, 110, -300],
        [-100, -250, -30, -230],
        [30, -240, 100, -260],
        [-60, -210, 50, -200],
        [-120, -290, -85, -270],
      ].map(([a, b, c, d], i) => (
        <path key={i} d={`M${a},${b} L${(a + c) / 2 + 8},${(b + d) / 2 - 10} L${c},${d}`} stroke="#8e99a5" strokeWidth={3} fill="none" opacity={0.7} />
      ))}
      <path d="M-90,-360 L-40,-372" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

export const Helmet: React.FC<{x?: number; y?: number; s?: number; shine?: number}> = ({x = 0, y = 0, s = 1, shine = 0.8}) => {
  const id = useUid('hm');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef2f6" />
          <stop offset="0.45" stopColor="#9aa6b3" />
          <stop offset="1" stopColor="#4c5866" />
        </linearGradient>
      </defs>
      <path d={toPath(helmetPts(0, 0, 1))} fill={`url(#${id}steel)`} stroke="#2f3843" strokeWidth={6} strokeLinejoin="round" />
      {/* สันกลางหมวก */}
      <path d="M0,-128 L0,110" stroke="#5d6a78" strokeWidth={14} strokeLinecap="round" />
      <path d="M-6,-120 L-6,100" stroke="#e7ecf1" strokeWidth={4} opacity={0.8} />
      {/* ช่องมอง */}
      <rect x={-118} y={40} width={236} height={22} rx={10} fill="#1b2129" />
      {/* หมุดย้ำ */}
      {[-130, -90, -45, 45, 90, 130].map((rx, i) => (
        <circle key={i} cx={rx} cy={88} r={7} fill="#d7dde4" stroke="#3a4450" strokeWidth={2} />
      ))}
      <path d="M-100,-80 Q-60,-130 -10,-140" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={shine} />
    </g>
  );
};

export const Oun: React.FC<OunProps> = ({
  x = 540,
  y = 1500,
  s = 1,
  rot = 0,
  flip = false,
  arms = 'down',
  t = 0,
  eyes = 'deadpan',
  look = [0, 2],
  mask = 0,
  helmet = 0,
  cape = 0,
  capeWind = 1,
  legs = 'stand',
  squash = 1,
  faceLight,
  faceLightOpacity = 0.5,
  rim,
  rimSide = 'right',
  shadow = 'soft',
  shadowAngle = -25,
  shadowLen = 2.6,
  leftItem,
  rightItem,
  centerItem,
  wet = 0,
  blink = false,
}) => {
  const id = useUid('oun');
  const {L, R} = handTargets(arms, t);
  const shoulderL: V = [-138, -196];
  const shoulderR: V = [138, -196];
  const bob = legs === 'run' ? -Math.abs(Math.sin(t * 0.55)) * 26 : legs === 'walk' ? -Math.abs(Math.sin(t * 0.3)) * 12 : 0;

  // เท้า
  let feet: {x: number; y: number; r: number}[] = [
    {x: -72, y: -14, r: 0},
    {x: 72, y: -14, r: 0},
  ];
  if (legs === 'run') {
    const ph = t * 0.55;
    feet = [
      {x: -40 + Math.sin(ph) * 95, y: -14 - Math.max(0, Math.cos(ph)) * 60, r: Math.sin(ph) * 25},
      {x: 40 - Math.sin(ph) * 95, y: -14 - Math.max(0, -Math.cos(ph)) * 60, r: -Math.sin(ph) * 25},
    ];
  } else if (legs === 'walk') {
    const ph = t * 0.3;
    feet = [
      {x: -70 + Math.sin(ph) * 30, y: -14 - Math.max(0, Math.cos(ph)) * 22, r: 0},
      {x: 70 - Math.sin(ph) * 30, y: -14 - Math.max(0, -Math.cos(ph)) * 22, r: 0},
    ];
  } else if (legs === 'sit') {
    feet = [
      {x: -80, y: -4, r: -10},
      {x: 80, y: -4, r: 10},
    ];
  }

  const eyeL: V = [-42, -292];
  const eyeR: V = [42, -292];
  const sleepy = eyes === 'down' ? 0.68 : 0.5;

  const renderEye = (c: V, k: number) => {
    const [cx, cy] = c;
    if (eyes === 'sleep' || blink) {
      return <path key={k} d={`M${cx - 18},${cy - 2} Q${cx},${cy + 12} ${cx + 18},${cy - 2}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    if (eyes === 'glow') {
      return (
        <g key={k}>
          <circle cx={cx} cy={cy} r={46} fill="#5dff9a" opacity={0.25} filter={`url(#${id}glow)`} />
          <ellipse cx={cx} cy={cy} rx={20} ry={17} fill="#d9ffe6" />
          <ellipse cx={cx} cy={cy} rx={13} ry={11} fill="#4dff8f" filter={`url(#${id}glow)`} />
          <path d={`M${cx - 22},${cy - 4} L${cx + 22},${cy - 4} L${cx + 22},${cy - 22} L${cx - 22},${cy - 22} Z`} fill={C.skinShade} />
          <path d={`M${cx - 22},${cy - 4} L${cx + 22},${cy - 4}`} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
    const lidY = cy - 15 + 30 * sleepy;
    return (
      <g key={k}>
        <ellipse cx={cx} cy={cy} rx={18} ry={15} fill={C.white} />
        <circle cx={cx + look[0]} cy={cy + 4 + look[1]} r={8.5} fill={C.ink} />
        <circle cx={cx + look[0] + 3} cy={cy + 1 + look[1]} r={2.4} fill={C.white} />
        <path d={`M${cx - 20},${lidY} L${cx - 20},${cy - 20} L${cx + 20},${cy - 20} L${cx + 20},${lidY} Z`} fill={C.skinShade} />
        <path d={`M${cx - 20},${lidY} L${cx + 20},${lidY}`} stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
      </g>
    );
  };

  const capeWave = (k: number) => Math.sin(t * 0.32 + k) * 26 * capeWind;

  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      <defs>
        <radialGradient id={`${id}hood`} cx="0.35" cy="0.25" r="0.85">
          <stop offset="0" stopColor={C.hoodLight} />
          <stop offset="0.55" stopColor={C.hood} />
          <stop offset="1" stopColor={C.hoodDark} />
        </radialGradient>
        <radialGradient id={`${id}skin`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffc2dd" />
          <stop offset="0.6" stopColor={C.skin} />
          <stop offset="1" stopColor={C.skinShade} />
        </radialGradient>
        <linearGradient id={`${id}cape`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.hood} />
          <stop offset="1" stopColor={C.hoodDeep} />
        </linearGradient>
        <linearGradient
          id={`${id}rim`}
          x1={rimSide === 'left' ? '1' : '0'}
          y1={rimSide === 'top' ? '1' : '0'}
          x2={rimSide === 'left' ? '0' : rimSide === 'top' ? '0' : '1'}
          y2="0"
        >
          <stop offset="0.45" stopColor={rim ?? '#fff'} stopOpacity={0} />
          <stop offset="1" stopColor={rim ?? '#fff'} stopOpacity={1} />
        </linearGradient>
        <clipPath id={`${id}top`}>
          <path d="M-260,-560 L260,-560 L260,-74 Q0,-40 -260,-74 Z" />
        </clipPath>
        <filter id={`${id}glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* เงา */}
      {shadow === 'soft' && <ellipse cx={0} cy={2} rx={175} ry={26} fill="#000" opacity={0.28} />}
      {shadow === 'long' && (
        <g>
          <g transform={`rotate(${shadowAngle})`}>
            <ellipse cx={shadowLen * 160} cy={0} rx={shadowLen * 175} ry={70} fill="#000" opacity={0.26} />
          </g>
          <ellipse cx={0} cy={2} rx={170} ry={24} fill="#000" opacity={0.3} />
        </g>
      )}

      <g transform={`translate(0,${bob}) scale(${1 / Math.sqrt(squash)},${squash})`}>
        {/* ผ้าคลุม (ฮู้ดปลิว) */}
        {cape > 0 && (
          <g transform={`translate(0,-230) scale(${cape}) translate(0,230)`} opacity={Math.min(1, cape * 2)}>
            <path
              d={`M-150,-330 Q-330,${-160 + capeWave(0)} ${-430 + capeWave(1)},${-40 + capeWave(2)}
                  Q${-360 + capeWave(3)},${30 + capeWave(4)} ${-250 + capeWave(5)},${60 + capeWave(0.5)}
                  Q${-160 + capeWave(1.5)},${20} -40,-60 L150,-330 Q0,-380 -150,-330 Z`}
              fill={`url(#${id}cape)`}
              stroke={C.hoodDeep}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <path d={`M-150,-300 Q-260,${-160 + capeWave(2)} ${-330 + capeWave(3)},${-40 + capeWave(4)}`} stroke={C.hoodLight} strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
          </g>
        )}

        {/* เท้า */}
        {feet.map((f, i) => (
          <g key={i} transform={`translate(${f.x},${f.y}) rotate(${f.r})`}>
            <ellipse cx={0} cy={0} rx={54} ry={26} fill={`url(#${id}skin)`} stroke={C.skinDeep} strokeWidth={4} />
            <ellipse cx={-10} cy={-8} rx={20} ry={7} fill="#fff" opacity={0.35} />
          </g>
        ))}

        {/* ตัว (ชมพู) */}
        <ellipse cx={0} cy={-218} rx={186} ry={204} fill={`url(#${id}skin)`} stroke={C.skinDeep} strokeWidth={5} />
        {/* ฮู้ดคลุมลำตัว */}
        <g clipPath={`url(#${id}top)`}>
          <ellipse cx={0} cy={-218} rx={186} ry={204} fill={`url(#${id}hood)`} />
          {/* กระเป๋าจิงโจ้ */}
          <path d="M-88,-150 L88,-150 Q110,-110 100,-82 L-100,-82 Q-110,-110 -88,-150 Z" fill={C.hoodDark} opacity={0.55} />
          <path d="M-80,-140 L80,-140" stroke={C.hoodLight} strokeWidth={4} opacity={0.5} />
        </g>
        {/* ชายเสื้อ */}
        <path d="M-180,-78 Q0,-40 180,-78" stroke={C.hoodDeep} strokeWidth={14} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={-218} rx={186} ry={204} fill="none" stroke={C.hoodDeep} strokeWidth={5} clipPath={`url(#${id}top)`} />

        {/* ฮู้ด (ยอดแหลมเล็ก ๆ แบบผ้าคลุม Doom) */}
        <path d="M-150,-300 Q-150,-440 0,-470 Q150,-440 150,-300 Q150,-205 0,-190 Q-150,-205 -150,-300 Z" fill={`url(#${id}hood)`} stroke={C.hoodDeep} strokeWidth={6} />
        <path d="M-8,-470 Q0,-500 10,-468" fill={C.hood} stroke={C.hoodDeep} strokeWidth={5} />
        {/* ช่องหน้า */}
        <ellipse cx={0} cy={-286} rx={126} ry={108} fill={C.hoodDeep} />
        <ellipse cx={0} cy={-280} rx={116} ry={98} fill={`url(#${id}skin)`} />
        {/* เงาฮู้ดตกบนหน้าผาก */}
        <path d="M-112,-300 Q-104,-372 0,-376 Q104,-372 112,-300 Q60,-350 0,-352 Q-60,-350 -112,-300 Z" fill={C.hoodDeep} opacity={0.35} />
        {/* ขอบฮู้ด */}
        <ellipse cx={0} cy={-284} rx={124} ry={106} fill="none" stroke={C.hoodDark} strokeWidth={16} />
        <path d="M-110,-330 Q-60,-392 40,-388" stroke={C.hoodLight} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />

        {/* แก้ม */}
        <ellipse cx={-74} cy={-250} rx={20} ry={11} fill="#ff6fa8" opacity={0.35} />
        <ellipse cx={74} cy={-250} rx={20} ry={11} fill="#ff6fa8" opacity={0.35} />
        {/* คิ้วแบน */}
        {eyes !== 'glow' && (
          <>
            <path d="M-62,-326 L-24,-326" stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
            <path d="M24,-326 L62,-326" stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          </>
        )}
        {/* ตา */}
        {renderEye(eyeL, 0)}
        {renderEye(eyeR, 1)}
        {/* ปาก */}
        {eyes === 'sleep' ? (
          <ellipse cx={0} cy={-236} rx={12} ry={14} fill={C.ink} />
        ) : (
          <path d="M-26,-238 L26,-238" stroke={C.ink} strokeWidth={6.5} strokeLinecap="round" />
        )}

        {/* เชือกฮู้ด + เข็มกลัดทอง */}
        <path d="M-34,-186 Q-40,-150 -36,-118" stroke="#e8f5ee" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M34,-186 Q40,-150 36,-118" stroke="#e8f5ee" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={-36} cy={-116} r={7} fill="#e8f5ee" />
        <circle cx={36} cy={-116} r={7} fill="#e8f5ee" />
        <circle cx={0} cy={-182} r={16} fill={C.gold} stroke="#a77a12" strokeWidth={4} />
        <circle cx={-4} cy={-186} r={5} fill="#fff6cc" />

        {/* แสงตกกระทบหน้า */}
        {faceLight && <ellipse cx={0} cy={-280} rx={116} ry={98} fill={faceLight} opacity={faceLightOpacity} style={{mixBlendMode: 'screen'}} />}

        <Foil amt={mask} id={id} />

        {/* หมวกเกราะ */}
        {helmet > 0 && <Helmet x={0} y={lerp(-900, -380, helmet)} s={0.98} />}

        {/* ไอเทมสองมือ */}
        {centerItem}

        {/* แขน */}
        {[
          [shoulderL, L, -1, leftItem],
          [shoulderR, R, 1, rightItem],
        ].map(([sh, h, side, item], i) => {
          const S = sh as V;
          const H = h as V;
          return (
            <g key={i}>
              <path d={armPath(S[0], S[1], H[0], H[1], 34 * (side as number))} stroke={C.hoodDeep} strokeWidth={60} fill="none" strokeLinecap="round" />
              <path d={armPath(S[0], S[1], H[0], H[1], 34 * (side as number))} stroke={C.hood} strokeWidth={48} fill="none" strokeLinecap="round" />
              {item && <g transform={`translate(${H[0]},${H[1]})`}>{item as React.ReactNode}</g>}
              <circle cx={H[0]} cy={H[1]} r={31} fill={`url(#${id}skin)`} stroke={C.skinDeep} strokeWidth={4} />
            </g>
          );
        })}

        {/* ขอบแสง (Rim light) */}
        {rim && (
          <ellipse cx={0} cy={-218} rx={184} ry={202} fill="none" stroke={`url(#${id}rim)`} strokeWidth={10} filter={`url(#${id}blur)`} />
        )}
        {/* หยดน้ำ (ฉากฝน) */}
        {wet > 0 &&
          [-120, -60, 20, 90, 140].map((dx, i) => {
            const yy = ((t * 6 + i * 47) % 160) - 120;
            return <path key={i} d={`M${dx},${-200 + yy} q-7,14 0,20 q7,-6 0,-20 Z`} fill="#bfe4ff" opacity={wet * 0.9} />;
          })}
      </g>
    </g>
  );
};
