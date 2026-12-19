// ไทม์ไลน์หลัก 30 ซีน — ใช้ทั้งเรนเดอร์ภาพ, ซับไตเติล และไฟล์ .srt
import voTiming from './vo-timing.json';
import scenesData from './scenes-data.json';

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const SCENE_FRAMES = 120; // 2 วินาที / ซีน
export const TOTAL_FRAMES = SCENE_FRAMES * 30; // 3600 เฟรม = 60 วินาที

export type SceneMeta = {
  id: number;
  title: string; // สรุปภาพ (ตามบรีฟ)
  mood: string; // โทนสี + สภาพอากาศ
  caption: string; // ซับไตเติล/บทพากย์ไกด์ (โทนตัวอย่างหนังมหากาพย์)
};

// แก้ข้อความซับ/คำอธิบายซีนได้ที่ src/scenes-data.json (ใช้ร่วมกับสคริปต์สร้าง .srt)
export const SCENES: SceneMeta[] = scenesData;

export const DEFAULT_DURATIONS: number[] = SCENES.map(() => SCENE_FRAMES);
export const VO_DURATIONS: number[] = voTiming.durations;
export const VO_TOTAL_FRAMES: number = VO_DURATIONS.reduce((a, b) => a + b, 0);

export const starts = (durations: number[]) => {
  const out: number[] = [];
  let acc = 0;
  for (const d of durations) {
    out.push(acc);
    acc += d;
  }
  return out;
};

export const tc = (frame: number, fps = FPS) => {
  const s = Math.floor(frame / fps);
  const m = Math.floor(s / 60);
  const ff = frame % fps;
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
};
