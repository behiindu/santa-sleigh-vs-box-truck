import React from 'react';
import {Composition, Still} from 'remotion';
import {Cover, COVER_W, COVER_H} from './Cover';
import {Main, MainProps} from './Main';
import {FPS, WIDTH, HEIGHT, TOTAL_FRAMES, DEFAULT_DURATIONS, VO_DURATIONS, VO_TOTAL_FRAMES} from './timeline';

export const RemotionRoot: React.FC = () => (
  <>
    {/* เวอร์ชันหลักตามบรีฟ: 60 วินาที 30 ซีน ซีนละ 2 วิ วนลูปไร้รอยต่อ */}
    <Composition
      id="OunDoomsday"
      component={Main}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{durations: DEFAULT_DURATIONS, audio: false, subtitles: false, guides: false, sfx: false, music: false}}
    />
    {/* เวอร์ชันซิงค์เสียงพากย์: จุดตัดซีนวางตรงช่วงเว้นวรรคของเสียง (src/vo-timing.json) */}
    <Composition
      id="OunDoomsdayVO"
      component={Main}
      durationInFrames={VO_TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{durations: VO_DURATIONS, audio: true, subtitles: false, guides: false, sfx: true, music: true, voVolume: 1, sfxVolume: 1, musicVolume: 1}}
    />
    {/* ปกคลิป 4:5 */}
    <Still id="Cover" component={Cover} width={COVER_W} height={COVER_H} defaultProps={{guides: false}} />
  </>
);
