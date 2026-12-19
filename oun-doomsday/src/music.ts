// เพลงประกอบ (Score) — วางตาม "ซีนเริ่ม + ออฟเซ็ต (วินาที)" และตัดจบแข็งที่ปลายซีน untilScene
// ไฟล์อยู่ที่ public/music/*.mp3 (Epidemic Sound ผ่าน Higgsfield — ไม่ commit ขึ้น repo เพราะลิขสิทธิ์)
// โครง: ทำนองตึงเครียดแบบเทรลเลอร์ (ซีน 3–25) → ออร์เคสตราไต่ขึ้นพีคพอดีตัดเงียบซีน 26
//       → กล่องดนตรีตอนหลับ (ซีน 27) → เงียบตอนตัดดำ (ซีน 28) → ออร์เคสตราการ์ตูนวิ่งกลับ (ซีน 29–30)

export type MusicFile = 'epic-tension' | 'orchestral-climax' | 'music-box' | 'cartoon-orchestra';

export type MusicCue = {
  file: MusicFile;
  scene: number; // ซีนที่ใช้อ้างอิงจุดเริ่ม (1..30)
  offset?: number; // วินาทีจากต้นซีน (ติดลบได้ = เริ่มก่อนซีน)
  untilScene: number; // ตัดจบที่ปลายซีนนี้
  vol: number;
  startFrom?: number; // ข้ามต้นไฟล์ (วินาที)
  fadeIn?: number; // เฟรม
  fadeOut?: number; // เฟรม
};

export const MUSIC_CUES: MusicCue[] = [
  // ทำนองหลัก "Tension Rising" — เข้าตอนฮู้ดปลิว ไต่ระดับไปเรื่อย ๆ จนจบเองราว ๆ ซีน 25
  {file: 'epic-tension', scene: 3, untilScene: 25, vol: 0.34, fadeIn: 90},
  // ออร์เคสตราไต่ขึ้น — จังหวะพีคตรงกับลูกบอลพลังงาน แล้วตัดเงียบกริบที่ซีน 26
  {file: 'orchestral-climax', scene: 26, offset: -4.7, untilScene: 25, vol: 0.4},
  // กล่องดนตรีกล่อมนอน — ฟองความคิด หลับไป 2 ชม.
  {file: 'music-box', scene: 27, offset: 0.3, untilScene: 27, vol: 0.42, fadeIn: 30, fadeOut: 40},
  // ออร์เคสตราการ์ตูน — วิ่งกลับโรงหนัง จนวนลูป
  {file: 'cartoon-orchestra', scene: 29, untilScene: 30, vol: 0.3, fadeIn: 6, fadeOut: 50},
];
