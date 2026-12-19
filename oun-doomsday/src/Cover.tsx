// ปกคลิป 4:5 (1080×1350) — "พลังแห่ง ดูมเดย์ วนกลับไปอีกครั้ง"
// Safe zone: ตัวหนังสือและหน้าตัวละครอยู่ในกรอบกลาง เผื่อ
//  - ขอบซ้าย/ขวา 90px (กริดโปรไฟล์ IG ครอปเป็น 3:4 ตัดข้างละ ~34px + UI ปุ่มด้านขวา)
//  - ด้านบน 135px และด้านล่าง 135px (ถ้าแพลตฟอร์มครอปเป็น 1:1 จะเหลือ y 135–1215)
//  - ด้านล่าง 270px ไม่มีตัวหนังสือ (แคปชัน/ชื่อบัญชี/ปุ่มทับ)
import React from 'react';
import {ensureFonts, FONT} from './lib/fonts';
import {Oun} from './components/Oun';
import {GamingChair, EnergyBall} from './components/props';
import {Lightning, Sparkles} from './components/fx';
import {hash} from './lib/anim';

ensureFonts();

export const COVER_W = 1080;
export const COVER_H = 1350;
const CX = 540;

// ตำแหน่งตัวละคร (โลกของซีนเดิม 1080×1920 ย่อแล้ววางลงปก)
const SEAT_WORLD = 1530; // SEAT_OUN_Y ของซีน 23
const SEAT = 1200; // จุดนั่งบนปก
const K = 0.82; // สเกล
const OUN_S = 0.9;
const handY = SEAT - 478 * OUN_S * K;
const handDX = 218 * OUN_S * K;
const ballY = handY - 120;

const Title: React.FC<{text: string; y: number; size: number; weight?: number; fill: string; stroke: string; sw: number; glow?: string}> = ({
  text,
  y,
  size,
  weight = 800,
  fill,
  stroke,
  sw,
  glow,
}) => (
  <g>
    {glow && (
      <text x={CX} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={weight} fontSize={size} fill={glow} stroke={glow} strokeWidth={sw * 2.2} strokeLinejoin="round" style={{filter: 'blur(18px)'}} opacity={0.85}>
        {text}
      </text>
    )}
    <text x={CX} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={weight} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
  </g>
);

export const Cover: React.FC<{guides?: boolean}> = ({guides = false}) => {
  const f = 42; // เฟรมนิ่งที่เลือก (ใช้เป็น phase ของเอฟเฟกต์)
  return (
    <svg width={COVER_W} height={COVER_H} viewBox={`0 0 ${COVER_W} ${COVER_H}`} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="cvBg" cx={CX} cy={ballY} r={1100} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c8ff9a" />
          <stop offset="0.25" stopColor="#3fe07a" />
          <stop offset="0.65" stopColor="#0d7a3e" />
          <stop offset="1" stopColor="#022614" />
        </radialGradient>
        <radialGradient id="cvVig" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.5} />
        </radialGradient>
        <linearGradient id="cvTitle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eaffb8" />
          <stop offset="1" stopColor="#7dff7a" />
        </linearGradient>
        <linearGradient id="cvTopShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#011a0c" stopOpacity={0.75} />
          <stop offset="1" stopColor="#011a0c" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* พื้นหลังเขียวเรืองแสง + ลำแสงซันเบิร์สต์ */}
      <rect width={COVER_W} height={COVER_H} fill="url(#cvBg)" />
      <g opacity={0.22}>
        {Array.from({length: 18}, (_, i) => {
          const a0 = (i / 18) * Math.PI * 2;
          const a1 = a0 + Math.PI / 18;
          const R = 2000;
          return <path key={i} d={`M${CX},${ballY} L${CX + Math.cos(a0) * R},${ballY + Math.sin(a0) * R} L${CX + Math.cos(a1) * R},${ballY + Math.sin(a1) * R} Z`} fill="#eaffd0" />;
        })}
      </g>

      {/* สายฟ้าจากมือ */}
      {Array.from({length: 7}, (_, i) => {
        const left = i % 2 === 0;
        const hx = CX + (left ? -handDX : handDX);
        const tx = left ? -40 + hash(i * 3.3) * 380 : 740 + hash(i * 3.3) * 380;
        const ty = hash(i * 7.1) * 900 + 40;
        return <Lightning key={i} x1={hx} y1={handY} x2={tx} y2={ty} seed={300 + i * 11} width={9} color="#eaff8a" branches={1} jag={80} />;
      })}

      {/* พื้น */}
      <rect x={0} y={SEAT + 150 * K} width={COVER_W} height={400} fill="#06351f" />
      <ellipse cx={CX} cy={SEAT + 150 * K} rx={420} ry={40} fill="#022614" opacity={0.7} />

      {/* เก้าอี้เกมมิ่ง + อ้วนในหน้ากากฟอยล์ ยกแขนรับพลัง */}
      <g transform={`translate(${CX},${SEAT}) scale(${K}) translate(${-CX},${-SEAT_WORLD})`}>
        <GamingChair x={540} y={SEAT_WORLD + 150} s={1.1} f={f} />
        <Oun x={540} y={SEAT_WORLD} s={OUN_S} arms="raise" legs="sit" t={f} mask={1} rim="#eaff8a" rimSide="top" shadow="none" faceLight="#eaff8a" faceLightOpacity={0.3} />
      </g>

      {/* ลูกพลังงานเหนือมือ */}
      <EnergyBall x={CX} y={ballY} r={150} f={f} />
      <Sparkles f={f} cx={CX} cy={ballY + 80} radius={460} count={22} color="#ffffff" seed={7} />

      {/* เงาด้านบนให้ตัวหนังสืออ่านง่าย */}
      <rect width={COVER_W} height={620} fill="url(#cvTopShade)" />

      {/* หัวเรื่อง (อยู่ใน safe zone ทั้งหมด) */}
      <Title text="พลังแห่ง" y={250} size={96} weight={600} fill="#eaffef" stroke="#022614" sw={14} />
      <Title text="ดูมเดย์" y={462} size={250} fill="url(#cvTitle)" stroke="#022614" sw={22} glow="#28ff8a" />
      <g transform={`translate(${CX},636)`}>
        <rect x={-330} y={-58} width={660} height={92} rx={46} fill="#022614" stroke="#eaff8a" strokeWidth={5} />
        <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={58} fill="#eaff8a">
          วนกลับไปอีกครั้ง
        </text>
      </g>

      <rect width={COVER_W} height={COVER_H} fill="url(#cvVig)" />

      {guides && (
        <g fill="none" strokeWidth={4}>
          {/* 1:1 crop */}
          <rect x={0} y={135} width={1080} height={1080} stroke="#ff3b3b" strokeDasharray="18 12" />
          {/* IG grid 3:4 */}
          <rect x={34} y={0} width={1012} height={1350} stroke="#3bc8ff" strokeDasharray="18 12" />
          {/* safe zone ของตัวหนังสือ */}
          <rect x={90} y={135} width={900} height={945} stroke="#ffe03b" />
          <rect x={0} y={1080} width={1080} height={270} fill="#ff3b3b" opacity={0.18} stroke="none" />
          <text x={540} y={1230} textAnchor="middle" fontFamily={FONT} fontSize={40} fill="#fff" stroke="none">
            Dead zone: แคปชัน / ชื่อบัญชี / ปุ่ม
          </text>
        </g>
      )}
    </svg>
  );
};
