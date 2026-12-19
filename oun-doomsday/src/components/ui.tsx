// โครงพื้นฐาน: พื้นหลัง Gradient, กล้อง (Zoom + Shake), ข้อความเด้ง, แฟลช, วิกเน็ตต์
import React from 'react';
import {useUid} from '../lib/uid';
import {FONT} from '../lib/fonts';
import {clamp, ease, lerp, pop, SPRING_POP, shake as shakeFn} from '../lib/anim';
import {SpringConfig} from 'remotion';

export const W = 1080;
export const H = 1920;

export const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

/** พื้นหลังไล่เฉด (ห้ามดำโล่ง — ใส่ 3 สีเสมอ) */
export const Bg: React.FC<{stops: string[]; angle?: number; radial?: boolean; cx?: number; cy?: number}> = ({
  stops,
  angle = 90,
  radial = false,
  cx = 0.5,
  cy = 0.4,
}) => {
  const id = useUid('bg');
  const a = (angle * Math.PI) / 180;
  const x1 = 0.5 - Math.cos(a) * 0.5;
  const y1 = 0.5 - Math.sin(a) * 0.5;
  const x2 = 0.5 + Math.cos(a) * 0.5;
  const y2 = 0.5 + Math.sin(a) * 0.5;
  return (
    <>
      <defs>
        {radial ? (
          <radialGradient id={id} cx={cx} cy={cy} r="0.9">
            {stops.map((c, i) => (
              <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
            ))}
          </radialGradient>
        ) : (
          <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
            {stops.map((c, i) => (
              <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        )}
      </defs>
      <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={`url(#${id})`} />
    </>
  );
};

export type CamProps = {
  zoom?: number;
  cx?: number; // จุดโฟกัส (พิกัดโลก)
  cy?: number;
  rot?: number;
  shake?: number;
  frame?: number;
  seed?: number;
  children: React.ReactNode;
};

/** กล้อง: ซูมเข้าหาจุด (cx,cy) แล้ววางจุดนั้นกลางจอ + Camera Shake */
export const Camera: React.FC<CamProps> = ({zoom = 1, cx = W / 2, cy = H / 2, rot = 0, shake = 0, frame = 0, seed = 0, children}) => {
  const sh = shakeFn(frame, shake, 0.6, seed);
  return (
    <g transform={`translate(${W / 2 + sh.x},${H / 2 + sh.y}) rotate(${rot + sh.r}) scale(${zoom}) translate(${-cx},${-cy})`}>
      {children}
    </g>
  );
};

/** ข้อความเด้งแบบ Spring/Ease-out Back */
export const PopText: React.FC<{
  text: string;
  x: number;
  y: number;
  f: number;
  delay?: number;
  size?: number;
  color?: string;
  stroke?: string;
  strokeWidth?: number;
  weight?: number;
  rot?: number;
  config?: Partial<SpringConfig>;
  fromY?: number;
  glow?: string;
  letterSpacing?: number;
  opacity?: number;
}> = ({
  text,
  x,
  y,
  f,
  delay = 0,
  size = 120,
  color = '#fff',
  stroke = '#1a0f1f',
  strokeWidth = 14,
  weight = 800,
  rot = 0,
  config = SPRING_POP,
  fromY = 0,
  glow,
  letterSpacing = 0,
  opacity = 1,
}) => {
  const id = useUid('pt');
  const sp = pop(f, delay, config);
  if (f < delay) return null;
  const sc = Math.max(0, sp);
  const yy = y + (1 - clamp(sp)) * fromY;
  return (
    <g transform={`translate(${x},${yy}) rotate(${rot * (1 - clamp(sp)) + rot * 0.15}) scale(${sc})`} opacity={opacity}>
      {glow && (
        <defs>
          <filter id={`${id}g`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
      )}
      {glow && (
        <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={weight} fontSize={size} fill={glow} filter={`url(#${id}g)`} letterSpacing={letterSpacing}>
          {text}
        </text>
      )}
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={FONT}
        fontWeight={weight}
        fontSize={size}
        fill={color}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        paintOrder="stroke"
        letterSpacing={letterSpacing}
      >
        {text}
      </text>
    </g>
  );
};

/** ข้อความธรรมดา */
export const Txt: React.FC<{
  text: string;
  x: number;
  y: number;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  opacity?: number;
  stroke?: string;
  strokeWidth?: number;
  letterSpacing?: number;
}> = ({text, x, y, size = 48, color = '#fff', weight = 600, anchor = 'middle', opacity = 1, stroke, strokeWidth = 0, letterSpacing = 0}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    dominantBaseline="central"
    fontFamily={FONT}
    fontWeight={weight}
    fontSize={size}
    fill={color}
    opacity={opacity}
    stroke={stroke}
    strokeWidth={strokeWidth}
    paintOrder="stroke"
    strokeLinejoin="round"
    letterSpacing={letterSpacing}
  >
    {text}
  </text>
);

/** แฟลชเต็มจอ (ฟ้าผ่า/ตัดฉาก) */
export const Flash: React.FC<{f: number; at: number; dur?: number; color?: string; peak?: number}> = ({f, at, dur = 14, color = '#fff', peak = 0.95}) => {
  const t = (f - at) / dur;
  if (t < 0 || t > 1) return null;
  const o = peak * (1 - ease.outQuad(t));
  return <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={color} opacity={o} />;
};

export const Vignette: React.FC<{strength?: number; color?: string}> = ({strength = 0.55, color = '#000'}) => {
  const id = useUid('vg');
  return (
    <>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor={color} stopOpacity={0} />
          <stop offset="1" stopColor={color} stopOpacity={strength} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${id})`} pointerEvents="none" />
    </>
  );
};

/** พื้นผิวพื้น (ไล่เฉด) */
export const Floor: React.FC<{y: number; top: string; bottom: string; line?: string}> = ({y, top, bottom, line}) => {
  const id = useUid('fl');
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={-W} y={y} width={W * 3} height={H * 2} fill={`url(#${id})`} />
      {line && <line x1={-W} y1={y} x2={W * 2} y2={y} stroke={line} strokeWidth={4} />}
    </>
  );
};

/** ทำให้สปอว์นไอเทมเด้งเข้ามา */
export const Spawn: React.FC<{f: number; delay?: number; x: number; y: number; config?: Partial<SpringConfig>; rot?: number; children: React.ReactNode}> = ({
  f,
  delay = 0,
  x,
  y,
  config = SPRING_POP,
  rot = 0,
  children,
}) => {
  if (f < delay) return null;
  const sp = pop(f, delay, config);
  return <g transform={`translate(${x},${y}) rotate(${lerp(rot, 0, Math.min(1, sp))}) scale(${Math.max(0, sp)})`}>{children}</g>;
};
