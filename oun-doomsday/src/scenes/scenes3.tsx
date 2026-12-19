// ซีน 21–30 (0:40–1:00) — พีค, หักมุม, และ Seamless Loop
import React from 'react';
import {Oun} from '../components/Oun';
import {Bg, Camera, PopText, Vignette, Floor, Spawn, Txt, Flash, W, H} from '../components/ui';
import {Embers, Lightning, AuraRings, Motes, GodRays, SpeedLines, Sparkles, Cloud, Vortex, Stars} from '../components/fx';
import {GamingChair, EnergyBall, Ticket, ThoughtBubble, TheaterSeats, Clock, CinemaBuilding, FoilSheet} from '../components/props';
import {clamp, ease, lerp, prog, pop, hash, mix, SPRING_HARD, SPRING_SOFT} from '../lib/anim';
import {CinemaShot, type SceneProps} from './scenes1';

// ตำแหน่งบัลลังก์ (ใช้ร่วมซีน 22–25)
const THRONE_Y = 1680;
const SEAT_OUN_Y = THRONE_Y - 150;

// ============ 21 Crash Zoom ฟอยล์ห่อข้าวเป็นหน้ากาก ============
export const Scene21: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const crash = ease.outExpo(prog(p, 0, 0.14));
  const slap = Math.round(d * 0.5);
  const fly = ease.inCubic(prog(p, 0.22, 0.5));
  const mask = ease.outBack(prog(p, 0.5, 0.6));
  const shakeAmt = Math.max(0, 22 * (1 - p / 0.2)) + (f >= slap && f < slap + 16 ? 18 * (1 - (f - slap) / 16) : 0);
  const face = [540, 1620 - 280];
  return (
    <>
      <Camera zoom={lerp(1, 2.5, crash)} cx={540} cy={lerp(1150, face[1], crash)} frame={f} shake={shakeAmt} seed={21}>
        <Bg stops={['#010c08', '#021a12', '#0b3d2a']} angle={90} />
        <Floor y={1620} top="#06261a" bottom="#010c08" />
        <Oun x={540} y={1620} s={1} arms="down" t={f} mask={p >= 0.5 ? mask : 0} rim="#9dffcf" rimSide="top" />
        {p < 0.5 && p > 0.2 && <FoilSheet x={lerp(1300, 540, fly)} y={lerp(900, face[1], fly)} rot={lerp(160, 0, fly)} s={lerp(1.4, 0.7, fly)} crumple={fly} />}
      </Camera>
      <Flash f={f} at={0} dur={10} color="#eaffef" peak={0.9} />
      <Flash f={f} at={slap} dur={14} color="#eaffef" peak={0.85} />
      {f >= slap && f < slap + 12 && <Lightning x1={100} y1={-40} x2={260} y2={700} seed={slap} width={12} opacity={1 - (f - slap) / 12} />}
      <PopText text="แปะ!" x={830} y={560} f={f} delay={slap} size={140} color="#e6ebf0" stroke="#021a12" strokeWidth={16} rot={14} config={SPRING_HARD} />
      <PopText text="หน้ากากแห่งวันสิ้นโลก" x={540} y={1700} f={f} delay={slap + 12} size={70} color="#e6ebf0" stroke="#021a12" strokeWidth={12} />
      <Txt text="(ฟอยล์ห่อข้าวมันไก่)" x={540} y={1790} size={40} weight={400} color="#9dffcf" opacity={clamp((f - slap - 24) / 12)} />
      <Vignette strength={0.6} />
    </>
  );
};

// ============ 22 เก้าอี้เกมมิ่งผุดขึ้นเป็นบัลลังก์ ============
export const Scene22: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const rise = pop(f, Math.round(d * 0.12), {damping: 13, stiffness: 110, mass: 1});
  const chairY = lerp(2700, THRONE_Y, rise);
  const ounY = Math.min(1700, chairY - 150);
  const sitting = chairY - 150 < 1700;
  return (
    <>
      <Camera frame={f} shake={p > 0.12 && p < 0.4 ? 9 : 2} zoom={lerp(1.06, 0.98, ease.outCubic(p))} cx={540} cy={1050}>
        <Bg stops={['#2a0400', '#5a0a00', '#ff5a1f']} angle={90} radial cy={0.75} />
        {/* เปลวไฟฉากหลัง */}
        {Array.from({length: 9}, (_, i) => {
          const h = 300 + Math.sin(f * 0.25 + i * 1.3) * 80 + hash(i) * 200;
          const x = i * 135 - 20;
          return <path key={i} d={`M${x - 90},1800 Q${x - 40},${1800 - h * 0.6} ${x + Math.sin(f * 0.2 + i) * 30},${1800 - h} Q${x + 40},${1800 - h * 0.6} ${x + 90},1800 Z`} fill={i % 2 ? '#ff8a1f' : '#ffb347'} opacity={0.45} />;
        })}
        <Floor y={1700} top="#3a0800" bottom="#120200" />
        <GamingChair x={540} y={chairY} s={1.1} f={f} />
        <Oun x={540} y={ounY} s={0.9} arms="down" legs={sitting ? 'sit' : 'stand'} t={f} mask={1} rim="#ffb347" rimSide="top" shadow={sitting ? 'none' : 'soft'} />
      </Camera>
      <Embers f={f} count={80} />
      <PopText text="บัลลังก์" x={540} y={300} f={f} delay={Math.round(d * 0.5)} size={130} color="#ffd9a0" stroke="#2a0400" strokeWidth={16} glow="#ff8a1f" />
      <Vignette strength={0.55} color="#1a0200" />
    </>
  );
};

// ============ 23 POWER 100% ยกแขน สายฟ้าพุ่งเต็มจอ ============
export const Scene23: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const bar = ease.outCubic(prog(p, 0.1, 0.6));
  const seed = Math.floor(f / 4);
  const s = 0.9;
  const hands: [number, number][] = [
    [540 - 218 * s, SEAT_OUN_Y - 478 * s],
    [540 + 218 * s, SEAT_OUN_Y - 478 * s],
  ];
  const boltsOn = p > 0.18;
  return (
    <>
      <Camera frame={f} shake={boltsOn ? 10 : 3} zoom={lerp(0.98, 1.05, p)} cx={540} cy={1100} seed={23}>
        <Bg stops={['#001a0d', '#003b1f', '#28ff8a']} angle={90} radial cy={0.3} />
        {boltsOn &&
          Array.from({length: 6}, (_, i) => {
            const h = hands[i % 2];
            return <Lightning key={i} x1={h[0]} y1={h[1]} x2={hash(seed * 7 + i) * W} y2={-60 + hash(seed + i * 3) * 200} seed={seed * 10 + i} width={10} color="#7dff9e" branches={1} jag={90} />;
          })}
        <Floor y={1700} top="#063524" bottom="#001a0d" />
        <GamingChair x={540} y={THRONE_Y} s={1.1} f={f} />
        <Oun x={540} y={SEAT_OUN_Y} s={s} arms="raise" legs="sit" t={f} mask={1} rim="#7dff9e" rimSide="top" shadow="none" faceLight="#7dff9e" faceLightOpacity={0.3} />
      </Camera>
      {boltsOn && Math.floor(f / 3) % 3 === 0 && <rect x={0} y={0} width={W} height={H} fill="#d9ffe6" opacity={0.25} />}
      <g transform="translate(540,330)">
        <PopText text="POWER 100%" x={0} y={0} f={f} delay={Math.round(d * 0.08)} size={150} color="#eaffef" stroke="#003b1f" strokeWidth={18} glow="#28ff8a" config={SPRING_HARD} />
        <g opacity={clamp((f - d * 0.1) / 8)}>
          <rect x={-380} y={110} width={760} height={70} rx={35} fill="#001a0d" stroke="#7dff9e" strokeWidth={6} />
          <rect x={-370} y={120} width={740 * bar} height={50} rx={25} fill="#28ff8a" />
          {Array.from({length: 10}, (_, i) => (
            <rect key={i} x={-370 + i * 74 + 70} y={120} width={4} height={50} fill="#001a0d" opacity={0.5} />
          ))}
        </g>
      </g>
      <Flash f={f} at={Math.round(d * 0.18)} dur={12} color="#eaffef" peak={0.8} />
      <Vignette strength={0.45} />
    </>
  );
};

// ============ 24 ซูมเข้าหน้าสุดขีด ตาเรืองแสงเขียว กล้องสั่นแรง ============
export const Scene24: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const z = ease.outExpo(prog(p, 0, 0.25));
  const s = 1;
  const oy = 1700;
  const face = [540, oy - 288 * s];
  return (
    <>
      <Camera zoom={lerp(1.3, 3.9, z)} cx={540} cy={lerp(1200, face[1], z)} frame={f} shake={14 + 16 * z} seed={24}>
        <Bg stops={['#02121f', '#04263a', '#063d2a']} angle={90} radial cy={0.6} />
        <AuraRings f={f} cx={face[0]} cy={face[1]} color="#5dff9a" count={6} maxR={700} speed={0.03} />
        <circle cx={face[0]} cy={face[1]} r={300} fill="#5dff9a" opacity={0.15 + 0.1 * Math.sin(f * 0.4)} style={{filter: 'blur(50px)'}} />
        <Oun x={540} y={oy} s={s} arms="raise" t={f} eyes="glow" mask={1} rim="#5dff9a" rimSide="top" faceLight="#5dff9a" faceLightOpacity={0.25} shadow="none" />
        {Array.from({length: 3}, (_, i) => {
          const sd = Math.floor(f / 3) * 5 + i;
          const a = hash(sd) * Math.PI * 2;
          return <Lightning key={i} x1={face[0] + Math.cos(a) * 140} y1={face[1] + Math.sin(a) * 120} x2={face[0] + Math.cos(a) * 320} y2={face[1] + Math.sin(a) * 280} seed={sd} width={5} color="#9dffcf" branches={0} jag={30} />;
        })}
      </Camera>
      <SpeedLines f={f} mode="radial" cx={540} cy={960} count={40} color="#c6ffe0" opacity={0.35} />
      <Vignette strength={0.7} color="#00110a" />
    </>
  );
};

// ============ 25 [พีคสุด] รวมสายฟ้าเป็นลูกบอลพลังงานยักษ์ ============
export const Scene25: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const grow = ease.inOutCubic(prog(p, 0.05, 0.9));
  const r = lerp(40, 460, grow);
  const ball = [540, 760];
  const seed = Math.floor(f / 3);
  const white = ease.inQuad(prog(p, 0.75, 1)) * 0.65;
  return (
    <>
      <Camera frame={f} shake={6 + grow * 18} zoom={lerp(1, 0.94, p)} cx={540} cy={1000} seed={25}>
        <Bg stops={['#2a5a00', '#7dff7a', '#fff6a0']} angle={90} radial cx={0.5} cy={0.4} />
        <GodRays cx={ball[0]} cy={ball[1]} f={f} dir={90} spread={360} count={24} length={2000} color="#fffbd0" opacity={0.35 + grow * 0.4} width={5} />
        {Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + hash(seed + i) * 0.4;
          const R = 1400;
          return <Lightning key={i} x1={ball[0] + Math.cos(a) * R} y1={ball[1] + Math.sin(a) * R} x2={ball[0] + Math.cos(a) * r * 0.7} y2={ball[1] + Math.sin(a) * r * 0.7} seed={seed * 13 + i} width={10} color="#fff27a" branches={1} jag={80} />;
        })}
        <Floor y={1700} top="#2f6b10" bottom="#0e2a03" />
        <GamingChair x={540} y={THRONE_Y} s={1.1} f={f} />
        <Oun x={540} y={SEAT_OUN_Y} s={0.9} arms="raise" legs="sit" t={f} mask={1} eyes="glow" rim="#fffbd0" rimSide="top" faceLight="#fff6a0" faceLightOpacity={0.45} shadow="none" />
        <EnergyBall x={ball[0]} y={ball[1]} r={r} f={f} />
      </Camera>
      <Sparkles f={f} cx={540} cy={760} radius={700} count={26} color="#ffffff" />
      <rect x={0} y={0} width={W} height={H} fill="#fffde8" opacity={white} />
    </>
  );
};

// ============ 26 [หักมุม] พายุหายวับ ก้มมองตั๋วหนังเงียบ ๆ ============
export const Scene26: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  return (
    <>
      <Camera zoom={lerp(1, 1.12, ease.inOutQuad(p))} cx={540} cy={1250} frame={f}>
        <Bg stops={['#fff9ec', '#fff4e0', '#ffe2b8']} angle={90} />
        <GodRays cx={-100} cy={-100} f={f} dir={50} spread={40} count={7} length={2600} color="#fff2c8" opacity={0.5} width={5} speed={0.05} />
        <Floor y={1640} top="#f4d9a8" bottom="#e0b97a" />
        <Oun x={540} y={1640} s={1.1} arms="ticket" t={f} eyes="down" look={[0, 6]} shadow="long" shadowAngle={30} shadowLen={1.4} centerItem={<Ticket x={0} y={-150} s={0.42} rot={-4} />} />
      </Camera>
      <Motes f={f} count={30} color="#ffffff" rise={0.15} />
      <PopText text="..." x={540} y={520} f={f} delay={Math.round(d * 0.45)} size={130} color="#8a6a3a" stroke="#fff9ec" strokeWidth={8} config={SPRING_SOFT} />
      <Vignette strength={0.2} color="#8a5a1a" />
    </>
  );
};

// ============ 27 ฟองความคิด นอนกรนในโรง "หลับไป 2 ชม." ============
export const Scene27: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const bub = pop(f, 4, SPRING_SOFT);
  const snore = 1 + 0.35 * Math.sin(f * 0.12);
  return (
    <>
      <Bg stops={['#ffd6e7', '#ffe6f0', '#fff3f8']} angle={90} />
      {[0, 1, 2, 3].map((i) => (
        <Cloud key={i} x={((i * 380 + f * (0.6 + i * 0.2)) % 1500) - 200} y={300 + i * 330} s={0.8 + (i % 2) * 0.4} color="#ffffff" opacity={0.7} />
      ))}
      <Oun x={540} y={1840} s={0.75} arms="ticket" t={f} eyes="down" centerItem={<Ticket x={0} y={-150} s={0.42} />} />
      <g transform={`translate(540,800) scale(${Math.max(0, bub)})`}>
        <ThoughtBubble x={0} y={0} s={1} tail={[0, 640]}>
          {/* ข้างในโรงหนังมืด ๆ */}
          <rect x={-500} y={-400} width={1000} height={800} fill="#1b1030" />
          <rect x={-330} y={-300} width={660} height={240} rx={12} fill="#dfe9ff" opacity={0.85} />
          <path d={`M-330,-300 L330,-300 L330,-60 L-330,-60 Z`} fill="#89a8ff" opacity={0.3 + 0.2 * Math.sin(f * 0.5)} />
          <Txt text="DOOMSDAY" x={0} y={-180} size={60} weight={800} color="#1b1030" opacity={0.6} />
          <TheaterSeats y={230} count={7} s={0.95} x0={-420} />
          <Oun x={0} y={250} s={0.42} arms="down" eyes="sleep" t={f} shadow="none" />
          {/* ฟองกรน */}
          <circle cx={46} cy={150} r={20 * snore} fill="#cfe8ff" opacity={0.8} stroke="#ffffff" strokeWidth={3} />
          {[0, 1, 2].map((i) => {
            const q = ((f * 0.012 + i / 3) % 1);
            return <Txt key={i} text="Z" x={80 + q * 160} y={90 - q * 260} size={40 + q * 50} weight={800} color="#ffffff" opacity={1 - q} />;
          })}
        </ThoughtBubble>
      </g>
      <PopText text="หลับไป 2 ชม." x={540} y={1320} f={f} delay={Math.round(d * 0.4)} size={130} color="#ff5d8f" stroke="#ffffff" strokeWidth={18} config={SPRING_HARD} />
    </>
  );
};

// ============ 28 [ตัดดำซีนเดียว] "อ้าว..." ============
export const Scene28: React.FC<SceneProps> = ({f}) => (
  <>
    <rect x={0} y={0} width={W} height={H} fill="#000000" />
    <Txt text="อ้าว..." x={540} y={960} size={110} weight={400} color="#ffffff" opacity={clamp((f - 10) / 10)} />
  </>
);

// ============ 29 วิ่งสับขากลับโรงหนัง สปอว์นตั๋วใบใหม่ ============
export const Scene29: React.FC<SceneProps> = ({f, d}) => {
  const p = f / d;
  const catchAt = 0.62;
  const tk = ease.inOutCubic(prog(p, 0.3, catchAt));
  const caught = p >= catchAt;
  const runT = f * 1.8;
  return (
    <>
      <Camera frame={f} shake={5} zoom={1} cx={540} cy={960} rot={-2}>
        <Bg stops={['#1fa2ff', '#5cc8ff', '#bfe9ff']} angle={90} />
        <Cloud x={((900 - f * 6) % 1400) + 200} y={350} s={1} opacity={0.9} />
        <Cloud x={((300 - f * 4) % 1400) + 600} y={600} s={0.7} opacity={0.8} />
        <CinemaBuilding x={lerp(1000, 820, p)} y={1440} s={lerp(0.45, 0.7, p)} f={f} />
        <Floor y={1440} top="#8fd16a" bottom="#4e9a3a" />
        {/* ถนนเลื่อน */}
        <rect x={-100} y={1560} width={1300} height={220} fill="#5b6770" />
        {Array.from({length: 8}, (_, i) => (
          <rect key={i} x={((i * 260 - f * 30) % 2080 + 2080) % 2080 - 300} y={1660} width={150} height={18} rx={9} fill="#ffffff" />
        ))}
        {/* ฝุ่นวิ่ง */}
        {Array.from({length: 6}, (_, i) => {
          const q = (f * 0.06 + i / 6) % 1;
          return <circle key={i} cx={360 - q * 380} cy={1690 - q * 40} r={20 + q * 40} fill="#ffffff" opacity={(1 - q) * 0.6} />;
        })}
        <Oun x={430} y={1700} s={0.85} rot={8} arms="run" legs="run" t={runT} look={[6, 0]} rightItem={caught ? <Ticket s={0.32} rot={-20} y={-30} /> : undefined} />
        {!caught && (
          <g transform={`translate(${lerp(900, 430 + 150 * 0.85, tk)},${lerp(260, 1700 - 300 * 0.85, tk)}) rotate(${lerp(-200, -20, tk)}) scale(${lerp(0.5, 0.32, tk)})`}>
            <Ticket shine={(f * 0.03) % 1} />
          </g>
        )}
        {p > 0.25 && p < catchAt + 0.1 && <Sparkles f={f} cx={lerp(900, 560, tk)} cy={lerp(260, 1450, tk)} radius={120} count={10} color="#fffbe0" />}
      </Camera>
      <SpeedLines f={f} count={40} color="#ffffff" opacity={0.6} dir={-1} />
      <PopText text="ตั๋วใบใหม่!" x={700} y={360} f={f} delay={Math.round(d * catchAt)} size={110} color="#ffe08a" stroke="#0b4a8a" strokeWidth={14} config={SPRING_HARD} />
    </>
  );
};

// ============ 30 [Loop] นาฬิกาหมุนเร็ว → ประตูโรงหนังเปิด (= เฟรม 0:00) ============
export const Scene30: React.FC<SceneProps> = ({f, d}) => {
  const h = Math.floor(d / 2);
  const q = f / d;
  // ครึ่งแรก: ประตูหุบปิดทับนาฬิกา | ครึ่งหลัง: ประตูแง้มเปิดถึง 0.35 พอดีกับเฟรมแรกของซีน 1
  let open: number;
  if (f < h) {
    open = 1 - ease.inOutCubic(prog(f, h * 0.35, h * 0.92));
  } else {
    open = 0.35 * ease.inQuad((f - h) / (d - h));
  }
  const clockVisible = f < h;
  const spin = f * 0.55 + Math.pow(Math.min(1, f / h), 2) * 40;
  const clockLayer = clockVisible ? (
    <g>
      <Bg stops={['#0b1640', '#3a2a8a', '#ffcf5a']} angle={90} radial cy={0.45} />
      <Vortex f={f * 3} cx={540} cy={900} color="#ffe08a" opacity={0.3} speed={2} />
      <Stars f={f} count={60} color="#fff3c4" />
      <Clock x={540} y={900} s={lerp(1, 1.15, q * 2)} t={spin} />
      <SpeedLines f={f} mode="radial" cx={540} cy={900} count={30} color="#fff3c4" opacity={0.35} />
      <Oun x={540} y={1750} s={0.55} arms="ticket" t={f} centerItem={<Ticket x={0} y={-150} s={0.42} />} shadow="soft" />
      <Txt text="รอบถัดไป" x={540} y={1380} size={80} weight={800} color="#fff3c4" stroke="#0b1640" strokeWidth={12} />
    </g>
  ) : null;
  return <CinemaShot tau={f - d} open={open} overlay={clockLayer} />;
};

