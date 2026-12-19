// ซีน 01–10 (0:00–0:20)
import React from 'react';
import {Oun, Helmet} from '../components/Oun';
import {Bg, Camera, PopText, Vignette, Floor, Spawn, Txt, W, Flash} from '../components/ui';
import {GodRays, Motes, Fog, Leaves, Stars, SpeedLines, Rain, SlantShadows, Spotlight, Sparkles, GlassGlare} from '../components/fx';
import {PopcornBucket, CinemaDoors, CinemaLobby, MallDoors, Escalator, VendingMachine, Coin, ClosedUmbrella, MallFacade} from '../components/props';
import {clamp, ease, lerp, prog, mix, pop, SPRING_HARD, SPRING_SOFT} from '../lib/anim';
import {morphPath, bucketPts, helmetPts} from '../lib/morph';
import {useUid} from '../lib/uid';

export type SceneProps = {f: number; d: number};

// ============ ช็อตประตูโรงหนัง (ใช้ซ้ำในซีน 1 และ 30 เพื่อ Seamless Loop) ============
// tau = เฟรมนับจากจุดเริ่มซีน 1 (ซีน 30 ส่งค่าติดลบ) → ฝุ่น/ลำแสงต่อเนื่องไร้รอยต่อ
export const CinemaShot: React.FC<{tau: number; open: number; overlay?: React.ReactNode}> = ({tau, open, overlay}) => {
  const light = clamp(open);
  const gap = light * 540;
  return (
    <>
      <Bg stops={['#060d2e', '#0d1b4f', '#1b2d72']} angle={90} />
      <CinemaLobby f={tau} />
      <Floor y={1560} top="#101b4a" bottom="#050b26" />
      {/* ลำแสงทองจากช่องประตูสาดเข้าหน้า */}
      <GodRays cx={540} cy={-160} f={tau} dir={90} spread={10 + light * 50} count={11} length={2300} color="#ffcf5a" opacity={0.25 + light * 0.45} width={4 + light * 4} />
      <path d={`M${540 - gap * 0.2},-40 L${540 + gap * 0.2},-40 L${540 + 120 + gap * 0.9},1920 L${540 - 120 - gap * 0.9},1920 Z`} fill="#ffd36b" opacity={0.18 + light * 0.2} style={{mixBlendMode: 'screen'}} />
      <Motes f={tau} count={60} color="#fff1b8" area={[540 - 120 - gap * 0.6, 0, 240 + gap * 1.2, 1700]} rise={0.5} />
      <Oun x={540} y={1560} s={1.05} arms="hold" t={tau} faceLight="#ffd36b" faceLightOpacity={0.15 + light * 0.45} rim="#ffd36b" rimSide="top" centerItem={<PopcornBucket x={0} y={-92} s={0.6} />} />
      {overlay}
      <CinemaDoors open={open} />
      <Vignette strength={0.5} />
    </>
  );
};

export const Scene01: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const open = lerp(0.35, 1, ease.outCubic(p));
  return <CinemaShot tau={f} open={open} />;
};

// ============ 02 ซูมเข้าตา IQ +999 ============
export const Scene02: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const z = ease.inOutCubic(prog(p, 0, 0.5));
  const eye = [540 - 42 * 1.05, 1560 - 292 * 1.05];
  return (
    <>
      <Camera zoom={lerp(1, 3.6, z)} cx={lerp(540, eye[0], z)} cy={lerp(960, eye[1], z)} frame={f} shake={p > 0.5 ? 3 : 0}>
        <Bg stops={['#3d5470', '#6f88a3', '#a7b8c9']} angle={90} />
        <CinemaLobby f={f} />
        <Floor y={1560} top="#5b6f87" bottom="#2f3d50" />
        <Oun x={540} y={1560} s={1.05} arms="hold" t={f} look={[0, 1]} centerItem={<PopcornBucket x={0} y={-92} s={0.6} />} />
        {/* ประกายบนตา */}
        {p > 0.42 && <Sparkles f={f} cx={eye[0]} cy={eye[1]} radius={40} count={6} color="#ffffff" />}
      </Camera>
      <Fog f={f} color="#e6eef5" opacity={0.35} y={1200} />
      <Fog f={f + 300} color="#e6eef5" opacity={0.2} y={500} />
      {p > 0.48 &&
        ['+1', '+7', '+42', '+99', '+500'].map((t, i) => (
          <PopText key={i} text={t} x={200 + i * 170 + Math.sin(i * 2) * 40} y={lerp(1300, 600 - i * 60, ease.outCubic(prog(p, 0.5 + i * 0.03, 0.9)))} f={f} delay={Math.round(d * (0.5 + i * 0.03))} size={56} color="#d6f1ff" opacity={0.85} />
        ))}
      <PopText text="IQ +999" x={540} y={760} f={f} delay={Math.round(d * 0.52)} size={210} color="#7df9ff" stroke="#052033" strokeWidth={22} glow="#7df9ff" fromY={300} rot={-8} config={SPRING_HARD} />
      <Vignette strength={0.45} />
    </>
  );
};

// ============ 03 ฮู้ดเขียวมรกตปลิวเหมือนผ้าคลุม ============
export const Scene03: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const cape = pop(f, 6, {damping: 10, stiffness: 120, mass: 0.9});
  return (
    <>
      <Camera zoom={lerp(1.02, 1.12, ease.inOutQuad(p))} cx={540} cy={1100} frame={f} shake={2}>
        <Bg stops={['#3f5a4e', '#6e877b', '#a7b8ac']} angle={90} />
        {/* เนินหญ้า */}
        <path d="M-200,1480 Q300,1330 700,1420 Q1000,1480 1300,1400 L1300,2200 L-200,2200 Z" fill="#40584b" />
        <path d="M-200,1560 Q400,1450 1300,1540 L1300,2200 L-200,2200 Z" fill="#2f4538" />
        {Array.from({length: 40}, (_, i) => (
          <path key={i} d={`M${i * 30 - 60},${1560 - (i % 3) * 6} q${8 + Math.sin(f * 0.3 + i) * 10},-40 ${-4 + Math.sin(f * 0.3 + i) * 18},-70`} stroke="#5e7d66" strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
        {/* เส้นลม */}
        <SpeedLines f={f} count={18} color="#e8f0ea" opacity={0.35} dir={-1} />
        <Oun x={560} y={1560} s={1.1} arms="down" t={f} cape={cape} capeWind={1.8} shadow="soft" rim="#d8ffe8" rimSide="left" />
      </Camera>
      <Leaves f={f} count={40} wind={1.4} />
      <Spawn f={f} delay={Math.round(d * 0.35)} x={540} y={420} config={SPRING_SOFT}>
        <Txt text="อาภรณ์แห่งโชคชะตา" x={0} y={0} size={84} weight={800} color="#e8fff3" stroke="#0b3d27" strokeWidth={14} />
      </Spawn>
      <Vignette strength={0.4} />
    </>
  );
};

// ============ 04 โบกมือ ประตูอัตโนมัติเลื่อนเปิด ============
export const Scene04: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const open = ease.outCubic(prog(p, 0.38, 0.72));
  const id = useUid('s4');
  return (
    <>
      <Bg stops={['#ffffff', '#eef4fa', '#d6e2ee']} angle={90} />
      <MallDoors open={open} f={f} />
      <Floor y={1480} top="#e9eff5" bottom="#c4d1de" line="#b4c3d1" />
      {/* เงาสะท้อนบนพื้น */}
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#fff" stopOpacity={0.9} />
        </linearGradient>
      </defs>
      <g opacity={0.25} transform={`translate(0,${1640 * 2}) scale(1,-1)`}>
        <Oun x={330} y={1640} s={0.95} arms="wave" t={f} shadow="none" />
      </g>
      <rect x={0} y={1640} width={W} height={300} fill={`url(#${id})`} />
      <Oun x={330} y={1640} s={0.95} arms="wave" t={f} look={[6, 0]} />
      <GlassGlare f={f} x={180} y={410} w={720} h={1070} speed={16} opacity={0.35} />
      {p > 0.38 && <Sparkles f={f} cx={540} cy={391} radius={60} count={6} color="#4dff8f" />}
      <PopText text="วืด..." x={760} y={1600} f={f} delay={Math.round(d * 0.4)} size={90} color="#5a6b7c" stroke="#ffffff" strokeWidth={12} />
      <Flash f={f} at={0} dur={10} color="#ffffff" peak={0.6} />
    </>
  );
};

// ============ 05 ยืนนิ่งลงบันไดเลื่อน ทำท่าเหาะ ============
export const Scene05: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const dist = 520 * p;
  const x = 260 + dist;
  const y = 500 + (x + 100) * (1200 / 1300) - 0;
  return (
    <>
      <Bg stops={['#b8860b', '#d9a62e', '#f3cf63']} angle={120} />
      <SlantShadows f={f} color="#6b4a00" opacity={0.22} angle={-28} />
      <Escalator f={0} shift={dist / 81.25} />
      <SpeedLines f={f} count={14} color="#fff4c2" opacity={0.25} dir={1} />
      <Oun x={x} y={y + 6} s={0.95} rot={-6} arms="fly" t={f} cape={1} capeWind={1.2} shadow="long" shadowAngle={-150} shadowLen={2.4} look={[5, 1]} />
      <PopText text="(ท่าเหาะ)" x={300} y={360} f={f} delay={Math.round(d * 0.3)} size={70} color="#fff8dc" stroke="#6b4a00" strokeWidth={12} />
      <Vignette strength={0.35} color="#3b2600" />
    </>
  );
};

// ============ 06 ตัวเลข 14,000,605 หมุนรอบหัว ============
export const Scene06: React.FC<SceneProps> = ({f, d}) => {
  const chars = '14,000,605'.split('');
  const n = chars.length + 4;
  const hx = 540;
  const hy = 1236;
  const tilt = (-12 * Math.PI) / 180;
  const items = chars.map((c, i) => {
    const a = (i / n) * Math.PI * 2 + f * 0.05;
    const ex = Math.cos(a) * 430;
    const ey = Math.sin(a) * 120;
    const x = hx + ex * Math.cos(tilt) - ey * Math.sin(tilt);
    const y = hy - 120 + ex * Math.sin(tilt) + ey * Math.cos(tilt);
    const depth = Math.sin(a);
    const sp = pop(f, 4 + i * 3);
    return {c, x, y, depth, sp, i};
  });
  const ch = (it: (typeof items)[number]) => (
    <g key={it.i} transform={`translate(${it.x},${it.y}) scale(${Math.max(0, it.sp) * (0.8 + (it.depth + 1) * 0.25)})`} opacity={0.55 + (it.depth + 1) * 0.225}>
      <Txt text={it.c} x={0} y={0} size={130} weight={800} color="#fff3a8" stroke="#3a0a6b" strokeWidth={14} />
    </g>
  );
  const lookX = Math.cos(f * 0.05) * 5;
  return (
    <>
      <Bg stops={['#0d0526', '#2a0f55', '#4b1f7a']} angle={90} radial cx={0.5} cy={0.55} />
      {[
        [200, 500, '#7b2fbf'],
        [880, 800, '#2f4bbf'],
        [500, 300, '#bf2f9a'],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={360} fill={c as string} opacity={0.25} style={{filter: 'blur(60px)'}} />
      ))}
      <Stars f={f} count={130} />
      <Camera zoom={lerp(1, 1.08, f / d)} cx={540} cy={1100} frame={f}>
        {items.filter((i) => i.depth < 0).map(ch)}
        <Oun x={540} y={1700} s={1.6} arms="down" t={f} look={[lookX, 1]} rim="#c99bff" rimSide="top" shadow="none" />
        {items.filter((i) => i.depth >= 0).map(ch)}
      </Camera>
      <Txt text="อนาคตที่เป็นไปได้" x={540} y={260} size={56} weight={600} color="#e5d4ff" opacity={clamp(f / 30)} />
      <Vignette strength={0.5} />
    </>
  );
};

// ============ 07 ซูมออกเร็ว เผยตู้กดน้ำ ============
export const Scene07: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const z = ease.outExpo(prog(p, 0.12, 0.45));
  const face = [330, 1640 - 0.85 * 290];
  const bump = p > 0.45 && p < 0.55 ? 6 : 0;
  return (
    <>
      <Camera zoom={lerp(3.4, 1, z)} cx={lerp(face[0], 540, z)} cy={lerp(face[1], 980, z)} frame={f} shake={bump}>
        <Bg stops={['#a9d8ff', '#cbe9ff', '#eef8ff']} angle={90} />
        {/* กระเบื้องพื้น */}
        <Floor y={1640} top="#d7ecfa" bottom="#9fc7e3" />
        {Array.from({length: 10}, (_, i) => (
          <line key={i} x1={i * 140 - 200} y1={1640} x2={i * 220 - 600} y2={1920} stroke="#8fb8d6" strokeWidth={3} />
        ))}
        <VendingMachine x={770} y={1650} s={1.15} f={f} />
        {/* แสงนีออนตกพื้น */}
        <ellipse cx={770} cy={1660} rx={360} ry={60} fill="#7df9ff" opacity={0.35} />
        <Oun x={330} y={1640} s={0.85} arms="down" t={f} look={[7, -1]} faceLight="#7df9ff" faceLightOpacity={0.25} rim="#7df9ff" rimSide="right" />
      </Camera>
      <PopText text="..." x={330} y={1150} f={f} delay={Math.round(d * 0.6)} size={120} color="#1a4f99" stroke="#ffffff" strokeWidth={10} />
      <Vignette strength={0.25} color="#1a4f99" />
    </>
  );
};

// ============ 08 เหรียญ 10 สโลว์โมชันตกท่อ -10 บาท ============
export const Scene08: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const fall = ease.inOutQuad(prog(p, 0.05, 0.7));
  const cy = lerp(380, 1130, fall);
  const id = useUid('s8');
  return (
    <>
      <Bg stops={['#ff7a2f', '#ff9a4d', '#ffd08a']} angle={60} />
      <SlantShadows f={f} color="#7a2a00" opacity={0.3} angle={-35} count={8} />
      {/* แผงตู้ใกล้ ๆ */}
      <rect x={240} y={700} width={600} height={1400} rx={40} fill="#1a4f99" stroke="#0d2a55" strokeWidth={10} />
      <rect x={290} y={760} width={500} height={160} rx={20} fill="#0a1c38" />
      <text x={540} y={840} textAnchor="middle" dominantBaseline="central" fontFamily="Kanit" fontWeight={800} fontSize={72} fill="#7dff7a">
        {p > 0.7 ? '10.00' : '0.00'}
      </text>
      <rect x={470} y={1150} width={140} height={300} rx={24} fill="#0a1c38" />
      <defs>
        <clipPath id={id}>
          <rect x={0} y={0} width={W} height={1180} />
        </clipPath>
      </defs>
      {/* มือปล่อยเหรียญ */}
      <g transform={`translate(0,${lerp(0, -170, ease.outCubic(prog(p, 0.05, 0.3)))})`}>
        <path d="M540,-40 L540,170" stroke="#06603f" strokeWidth={84} strokeLinecap="round" />
        <path d="M540,-40 L540,170" stroke="#0f9d6b" strokeWidth={66} strokeLinecap="round" />
        <circle cx={540} cy={230} r={70} fill="#ff9cc6" stroke="#d85c93" strokeWidth={6} />
      </g>
      <g clipPath={`url(#${id})`}>
        {[0.06, 0.12, 0.18].map((lag, i) => (
          <g key={i} opacity={0.15}>
            <Coin x={540} y={lerp(380, 1130, ease.inOutQuad(prog(p - lag, 0.05, 0.7)))} spin={(f - lag * d) * 0.07} s={1.25} />
          </g>
        ))}
        <Coin x={540} y={cy} spin={f * 0.07} s={1.25} />
      </g>
      <rect x={500} y={1170} width={80} height={240} rx={10} fill="#05101f" />
      <rect x={520} y={1180} width={40} height={220} rx={8} fill="#ffd23f" opacity={0.5} />
      <PopText text="-10 บาท" x={540} y={520} f={f} delay={Math.round(d * 0.72)} size={190} color="#ff2d55" stroke="#ffffff" strokeWidth={20} fromY={-200} config={SPRING_HARD} />
      <Txt text="สโลว์โมชัน" x={170} y={140} size={40} weight={600} color="#fff3e0" opacity={0.8} anchor="start" />
      <circle cx={130} cy={140} r={14} fill="#ff2d55" opacity={Math.floor(f / 20) % 2 ? 1 : 0.3} />
      <Vignette strength={0.35} color="#4a1500" />
    </>
  );
};

// ============ 09 มอร์ฟถังป๊อปคอร์นเป็นหมวกเกราะ ============
export const Scene09: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const m = ease.inOutCubic(prog(p, 0.1, 0.5));
  const drop = ease.outBounce(prog(p, 0.58, 0.8));
  const landed = p >= 0.8;
  const id = useUid('s9');
  const A = bucketPts(540, 820, 1.5);
  const B = helmetPts(540, 800, 1.35);
  const path = morphPath(A, B, m, 180);
  const objY = lerp(0, 1560 - 380 - 800, drop);
  return (
    <>
      <Camera frame={f} shake={landed && p < 0.88 ? 14 : 0} zoom={lerp(1, 1.05, p)} cx={540} cy={1000}>
        <Bg stops={['#2b0207', '#5a0a14', '#9b1b2a']} angle={90} radial cy={0.35} />
        <Spotlight x={540} y={1580} topY={-100} topW={200} bottomW={760} color="#ff8f8f" opacity={0.35} />
        <Floor y={1560} top="#3a0710" bottom="#14020a" />
        <Oun x={540} y={1560} s={1.0} arms={landed ? 'down' : 'hold'} t={f} helmet={landed ? 1 : 0} rim="#ff7b7b" rimSide="right" faceLight="#ff6b6b" faceLightOpacity={0.15} />
        {!landed && (
          <g transform={`translate(0,${objY})`}>
            <defs>
              <clipPath id={id}>
                <path d={path} />
              </clipPath>
            </defs>
            <path d={path} fill={mix('#ffffff', '#a5b0bc', m)} stroke={mix('#7a1020', '#2f3843', m)} strokeWidth={8} strokeLinejoin="round" />
            <g clipPath={`url(#${id})`} opacity={1 - m}>
              {[-3, -1, 1, 3].map((k) => (
                <rect key={k} x={540 + k * 45 - 22} y={600} width={44} height={500} fill="#e63946" />
              ))}
            </g>
            <g opacity={ease.inQuad(prog(m, 0.6, 1))}>
              <Helmet x={540} y={800} s={1.35} />
            </g>
            {m > 0 && m < 1 && <Sparkles f={f} cx={540} cy={820} radius={300} count={16} color="#ffd1d1" />}
          </g>
        )}
        {landed && p < 0.9 && <Sparkles f={f} cx={540} cy={1180} radius={200} count={10} color="#ffffff" seed={4} />}
      </Camera>
      <PopText text="แก๊ง!" x={800} y={1000} f={f} delay={Math.round(d * 0.8)} size={120} color="#ffffff" stroke="#5a0a14" strokeWidth={14} rot={12} config={SPRING_HARD} />
      <Txt text="อัปเกรดอาวุธ" x={540} y={260} size={60} weight={800} color="#ffd1d1" opacity={clamp((p - 0.1) * 5)} />
      <Vignette strength={0.55} />
    </>
  );
};

// ============ 10 ฝนเทกระหน่ำ ยืนนิ่งไม่กางร่ม ============
export const Scene10: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  return (
    <>
      <Camera zoom={lerp(1, 1.1, ease.inOutQuad(p))} cx={540} cy={1150} frame={f}>
        <Bg stops={['#0a1540', '#14286b', '#27408b']} angle={90} />
        <MallFacade f={f} />
        <Floor y={1400} top="#1a2a5a" bottom="#0a1230" />
        {/* แอ่งน้ำสะท้อน */}
        <ellipse cx={540} cy={1650} rx={420} ry={70} fill="#3a5bb0" opacity={0.5} />
        <g opacity={0.25} transform={`translate(0,${1640 * 2}) scale(1,-1)`}>
          <Oun x={540} y={1640} s={1} helmet={1} shadow="none" />
        </g>
        <Oun x={540} y={1640} s={1} arms="down" t={f} helmet={1} wet={1} leftItem={<ClosedUmbrella x={0} y={0} s={0.9} rot={-8} />} />
      </Camera>
      <Rain f={f} count={150} angle={20} speed={48} splashY={1560} opacity={0.6} />
      <Fog f={f} color="#7f95d6" opacity={0.2} y={1500} />
      <PopText text="(ร่มอยู่ในมือ)" x={540} y={330} f={f} delay={Math.round(d * 0.45)} size={66} color="#cfe6ff" stroke="#0a1540" strokeWidth={12} />
      <Vignette strength={0.55} />
    </>
  );
};

