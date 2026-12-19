// คอมโพสิชันหลัก: ต่อ 30 ซีนตามไทม์ไลน์ + เสียงพากย์ + ซับไตเติล/ไทม์โค้ดไกด์
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Stage} from './components/ui';
import {ensureFonts, FONT} from './lib/fonts';
import {SCENES, starts, tc, DEFAULT_DURATIONS, FPS} from './timeline';
import {SFX_CUES, SfxCue} from './sfx';
import {MUSIC_CUES} from './music';
import {Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07, Scene08, Scene09, Scene10, SceneProps} from './scenes/scenes1';
import {Scene11, Scene12, Scene13, Scene14, Scene15, Scene16, Scene17, Scene18, Scene19, Scene20} from './scenes/scenes2';
import {Scene21, Scene22, Scene23, Scene24, Scene25, Scene26, Scene27, Scene28, Scene29, Scene30} from './scenes/scenes3';

ensureFonts();

export const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07, Scene08, Scene09, Scene10,
  Scene11, Scene12, Scene13, Scene14, Scene15, Scene16, Scene17, Scene18, Scene19, Scene20,
  Scene21, Scene22, Scene23, Scene24, Scene25, Scene26, Scene27, Scene28, Scene29, Scene30,
];

export type MainProps = Record<string, unknown> & {
  durations?: number[];
  audio?: boolean;
  subtitles?: boolean;
  guides?: boolean;
  sfx?: boolean;
  voVolume?: number;
  sfxVolume?: number;
  music?: boolean;
  musicVolume?: number;
};

const SceneHost: React.FC<{index: number; d: number}> = ({index, d}) => {
  const f = useCurrentFrame();
  const Comp = SCENE_COMPONENTS[index];
  return (
    <Stage>
      <Comp f={f} d={d} />
    </Stage>
  );
};

const Subtitle: React.FC<{text: string; d: number}> = ({text, d}) => {
  const f = useCurrentFrame();
  const fadeIn = Math.min(1, f / 8);
  const fadeOut = Math.min(1, (d - f) / 8);
  const o = Math.max(0, Math.min(fadeIn, fadeOut));
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 150}}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 54,
          color: '#fff',
          background: 'rgba(0,0,0,0.55)',
          padding: '14px 34px',
          borderRadius: 18,
          opacity: o,
          maxWidth: 940,
          textAlign: 'center',
          lineHeight: 1.35,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const Guide: React.FC<{offset: number; index: number}> = ({offset, index}) => {
  const f = useCurrentFrame();
  const g = offset + f;
  const meta = SCENES[index];
  return (
    <AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'flex-start', padding: 28}}>
      <div style={{fontFamily: 'monospace', fontSize: 30, color: '#0f0', background: 'rgba(0,0,0,0.7)', padding: '8px 14px', borderRadius: 10, lineHeight: 1.3}}>
        <div>
          TC {tc(g)} | F {String(g).padStart(5, '0')}
        </div>
        <div style={{fontFamily: FONT}}>
          ซีน {String(meta.id).padStart(2, '0')} • {meta.mood}
        </div>
      </div>
    </AbsoluteFill>
  );
};

type ClipCue = Pick<SfxCue, 'vol' | 'startFrom' | 'fadeIn' | 'fadeOut' | 'loop'>;

const SfxClip: React.FC<{cue: ClipCue; src: string; len: number; master: number}> = ({cue, src, len, master}) => {
  const fi = cue.fadeIn ?? 0;
  const fo = cue.fadeOut ?? 0;
  return (
    <Audio
      src={staticFile(src)}
      startFrom={Math.round((cue.startFrom ?? 0) * FPS)}
      loop={cue.loop}
      volume={(f) => {
        let v = cue.vol * master;
        if (fi > 0) v *= Math.min(1, f / fi);
        if (fo > 0) v *= Math.min(1, Math.max(0, (len - f) / fo));
        return v;
      }}
    />
  );
};

export const Main: React.FC<MainProps> = ({
  durations = DEFAULT_DURATIONS,
  audio = false,
  subtitles = false,
  guides = false,
  sfx = false,
  voVolume = 1,
  sfxVolume = 1,
  music = false,
  musicVolume = 1,
}) => {
  const st = starts(durations);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b1640'}}>
      {SCENES.map((s, i) => (
        <Sequence key={s.id} from={st[i]} durationInFrames={durations[i]} name={`${String(s.id).padStart(2, '0')} ${s.title}`}>
          <SceneHost index={i} d={durations[i]} />
          {subtitles && <Subtitle text={s.caption} d={durations[i]} />}
          {guides && <Guide offset={st[i]} index={i} />}
        </Sequence>
      ))}
      {audio && <Audio src={staticFile('voiceover.wav')} volume={voVolume} />}
      {sfx &&
        SFX_CUES.map((cue, i) => {
          const si = cue.scene - 1;
          const from = st[si] + Math.round(durations[si] * cue.at);
          const sceneEnd = st[si] + durations[si];
          const want = cue.dur !== undefined ? Math.round(cue.dur * FPS) : sceneEnd - from;
          const len = Math.max(1, cue.spill ? want : Math.min(want, sceneEnd - from));
          return (
            <Sequence key={`sfx${i}`} from={from} durationInFrames={len} name={`SFX ${cue.file} (ซีน ${cue.scene})`} layout="none">
              <SfxClip cue={cue} src={`sfx/${cue.file}.mp3`} len={len} master={sfxVolume} />
            </Sequence>
          );
        })}
      {music &&
        MUSIC_CUES.map((cue, i) => {
          const from = Math.max(0, st[cue.scene - 1] + Math.round((cue.offset ?? 0) * FPS));
          const end = st[cue.untilScene - 1] + durations[cue.untilScene - 1];
          const len = Math.max(1, end - from);
          return (
            <Sequence key={`mus${i}`} from={from} durationInFrames={len} name={`MUSIC ${cue.file}`} layout="none">
              <SfxClip cue={cue} src={`music/${cue.file}.mp3`} len={len} master={musicVolume} />
            </Sequence>
          );
        })}
    </AbsoluteFill>
  );
};
