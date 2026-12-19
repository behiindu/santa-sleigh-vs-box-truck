import {Config} from '@remotion/cli/config';

// คุณภาพสูงสำหรับงานเวกเตอร์ 1080x1920 @ 60fps
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setConcurrency(null);
// ถ้าเครื่องไม่มีอินเทอร์เน็ตสำหรับดาวน์โหลด Chrome Headless Shell
// ให้ชี้ไปที่ Chrome/Chromium ที่ติดตั้งในเครื่องผ่านตัวแปร REMOTION_BROWSER
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
