// รายการ Sound Effect (คิวเสียง) — ผูกกับ "ซีน + ตำแหน่งในซีน (0..1)" จึงใช้ได้กับทุกความยาวซีน
// ไฟล์เสียงอยู่ที่ public/sfx/*.mp3 (Epidemic Sound ผ่าน Higgsfield — ไม่ commit ขึ้น repo เพราะลิขสิทธิ์)
// เสียงทุกคิวถูกตัดจบที่ปลายซีนของมัน (เว้นแต่ spill: true) เพื่อให้ "ตัดเงียบ" ได้คม เช่นซีน 26 พายุหายวับ

export type SfxFile =
  | 'door-creak'
  | 'choir'
  | 'shimmer'
  | 'wind-cloth'
  | 'auto-door'
  | 'whoosh'
  | 'record-scratch'
  | 'coin-slot'
  | 'helmet-clang'
  | 'rain'
  | 'notification'
  | 'typing'
  | 'crickets'
  | 'buzzer'
  | 'flip-flop'
  | 'scifi-powerup'
  | 'thunder'
  | 'foil'
  | 'fire-whoosh'
  | 'electric-riser'
  | 'boom'
  | 'snore'
  | 'clock-tick'
  | 'cartoon-run'
  | 'click';

export type SfxCue = {
  file: SfxFile;
  scene: number; // 1..30
  at: number; // ตำแหน่งเริ่มในซีน 0..1
  vol: number; // 0..1
  dur?: number; // วินาที (ไม่ใส่ = ยาวจนจบซีน)
  startFrom?: number; // ข้ามต้นไฟล์ (วินาที)
  fadeIn?: number; // เฟรม
  fadeOut?: number; // เฟรม
  loop?: boolean;
  spill?: boolean; // ยอมให้ดังเลยปลายซีน
};

export const SFX_CUES: SfxCue[] = [
  // 01 ประตูโรงหนังเปิด + คอรัสสวรรค์
  {file: 'door-creak', scene: 1, at: 0, vol: 0.5, dur: 3.5, fadeOut: 20},
  {file: 'choir', scene: 1, at: 0.12, vol: 0.32, startFrom: 0.5, dur: 4, fadeIn: 10, fadeOut: 30},
  // 02 ซูมเข้าตา + IQ +999
  {file: 'whoosh', scene: 2, at: 0.05, vol: 0.4},
  {file: 'shimmer', scene: 2, at: 0.48, vol: 0.5},
  {file: 'boom', scene: 2, at: 0.52, vol: 0.28},
  // 03 ฮู้ดผ้าคลุมปลิว
  {file: 'wind-cloth', scene: 3, at: 0, vol: 0.45, fadeIn: 12, fadeOut: 15},
  // 04 ประตูอัตโนมัติ
  {file: 'auto-door', scene: 4, at: 0.34, vol: 0.6, dur: 3, fadeOut: 15},
  // 05 บันไดเลื่อนท่าเหาะ
  {file: 'whoosh', scene: 5, at: 0.02, vol: 0.3},
  // 06 14,000,605
  {file: 'shimmer', scene: 6, at: 0.03, vol: 0.4},
  // 07 ซูมออกเจอตู้กดน้ำ
  {file: 'whoosh', scene: 7, at: 0.1, vol: 0.45},
  {file: 'record-scratch', scene: 7, at: 0.44, vol: 0.55},
  // 08 เหรียญตกท่อ
  {file: 'coin-slot', scene: 8, at: 0.05, vol: 0.6, fadeOut: 10},
  // 09 มอร์ฟเป็นหมวกเกราะ
  {file: 'shimmer', scene: 9, at: 0.1, vol: 0.4},
  {file: 'helmet-clang', scene: 9, at: 0.8, vol: 0.6, dur: 1.1, fadeOut: 10},
  // 10 ฝนกระหน่ำ
  {file: 'rain', scene: 10, at: 0, vol: 0.45, fadeIn: 8, fadeOut: 12},
  // 11 ซูมเข้ามือถือ
  {file: 'whoosh', scene: 11, at: 0.08, vol: 0.45},
  // 12 แจ้งเตือน 99+
  {file: 'notification', scene: 12, at: 0.08, vol: 0.45, dur: 4, fadeOut: 15},
  // 13 พิมพ์คอมเมนต์ + กดส่ง
  {file: 'typing', scene: 13, at: 0.12, vol: 0.5, dur: 3.2, fadeOut: 8},
  {file: 'click', scene: 13, at: 0.8, vol: 0.7},
  // 14 กดรีโมต... เงียบ (มีแต่จิ้งหรีด)
  {file: 'click', scene: 14, at: 0.25, vol: 0.7},
  {file: 'click', scene: 14, at: 0.55, vol: 0.7},
  {file: 'crickets', scene: 14, at: 0.62, vol: 0.5, startFrom: 2.6, fadeIn: 10, fadeOut: 10},
  // 15 ความจำ 0%
  {file: 'boom', scene: 15, at: 0.5, vol: 0.22},
  {file: 'buzzer', scene: 15, at: 0.5, vol: 0.22},
  // 16 เขาวงกตหมุน
  {file: 'whoosh', scene: 16, at: 0.35, vol: 0.4},
  {file: 'whoosh', scene: 16, at: 0.62, vol: 0.3},
  // 17 รองเท้าแตะ 12,480 ก้าว
  {file: 'flip-flop', scene: 17, at: 0, vol: 0.55, fadeIn: 6, fadeOut: 10},
  // 18 เปิดประตูรถ แสงทอง
  {file: 'choir', scene: 18, at: 0.24, vol: 0.45, startFrom: 0.5, fadeOut: 20},
  // 19 แผงยานอวกาศ
  {file: 'scifi-powerup', scene: 19, at: 0.12, vol: 0.5},
  {file: 'scifi-powerup', scene: 19, at: 0.5, vol: 0.4},
  // 20 ฟ้าผ่า เดินเข้าบ้าน
  {file: 'rain', scene: 20, at: 0, vol: 0.4, fadeIn: 6, fadeOut: 8},
  {file: 'thunder', scene: 20, at: 0.02, vol: 0.7, dur: 5, fadeOut: 20},
  {file: 'thunder', scene: 20, at: 0.58, vol: 0.5, dur: 4, fadeOut: 20},
  // 21 Crash Zoom + ฟอยล์
  {file: 'whoosh', scene: 21, at: 0, vol: 0.5},
  {file: 'foil', scene: 21, at: 0.24, vol: 0.6, dur: 1.4, fadeOut: 8},
  {file: 'thunder', scene: 21, at: 0.5, vol: 0.45, dur: 3, fadeOut: 15},
  // 22 บัลลังก์ผุด
  {file: 'fire-whoosh', scene: 22, at: 0.1, vol: 0.6, startFrom: 0.3},
  // 23–25 พลังพุ่ง (ตัดเงียบกริบที่ซีน 26)
  {file: 'electric-riser', scene: 23, at: 0.08, vol: 0.45},
  {file: 'thunder', scene: 23, at: 0.18, vol: 0.45, dur: 3},
  {file: 'boom', scene: 24, at: 0, vol: 0.3},
  {file: 'electric-riser', scene: 24, at: 0.1, vol: 0.35},
  {file: 'electric-riser', scene: 25, at: 0, vol: 0.5},
  {file: 'thunder', scene: 25, at: 0.3, vol: 0.4, dur: 3},
  // 26 เงียบ (หักมุม) — ตั้งใจไม่มีเสียง
  // 27 นอนกรน
  {file: 'snore', scene: 27, at: 0.05, vol: 0.5, fadeIn: 10, fadeOut: 12},
  // 28 "อ้าว..." จิ้งหรีด
  {file: 'crickets', scene: 28, at: 0, vol: 0.45, startFrom: 2.6, fadeIn: 6, fadeOut: 6},
  // 29 วิ่งกลับโรงหนัง
  {file: 'cartoon-run', scene: 29, at: 0, vol: 0.55, loop: true, fadeOut: 8},
  {file: 'shimmer', scene: 29, at: 0.3, vol: 0.45},
  // 30 นาฬิกาหมุน → ประตูเปิด
  {file: 'clock-tick', scene: 30, at: 0, vol: 0.5, dur: 2.3, fadeOut: 12},
  {file: 'door-creak', scene: 30, at: 0.5, vol: 0.4, fadeIn: 6},
];
