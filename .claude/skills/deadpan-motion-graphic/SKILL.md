---
name: deadpan-motion-graphic
description: Build code-driven 2D vector motion graphics (Remotion + React + SVG) for vertical short-form video, especially deadpan-comedy pieces starring the round pink "อ้วน" (Oun) character, with Thai text, a voiceover-synced timeline, sound effects and background music, rendered to mp4. Use this whenever the user asks for a motion graphic, animated short, reel/TikTok/Shorts clip, trailer-style parody, or "ทำโมชั่นกราฟิก / คลิปแอนิเมชัน / ตัวละครอ้วนสีชมพู" — even if they don't say Remotion — and whenever they send a voiceover to sync, or ask to add SFX ("ใส่ sound effect") or music ("ขอเพลงประกอบ") to such a video.
---

# Deadpan vector motion graphic (Remotion)

This skill captures a workflow that already shipped once: `oun-doomsday/` in the GitHub repo
`behiindu/santa-sleigh-vs-box-truck` (branch `claude/epic-keller-mbqlrf`), the "เมื่ออ้วนดูดูมเดย์จบ" short.
If that folder isn't in the current workspace, attach the repo (add_repo) and copy `oun-doomsday/` from it. **Reuse it.** Copy the project instead of starting fresh. The
character, the animation helpers, the props library, the VO timing script and the audio cue
system are already written and debugged. Read the files before changing them.

```
oun-doomsday/
  src/components/Oun.tsx   the character (poses, eyes, legs, hoodie, cape, helmet, rim light)
  src/components/ui.tsx    Stage, Bg (gradients), Camera (zoom/pan/rot/shake), PopText, Flash, Vignette
  src/components/fx.tsx    weather and lighting: Rain, Fog, Stars, GodRays, Lightning, SpeedLines, Aura...
  src/components/props.tsx 30-odd vector props
  src/lib/anim.ts          easings, springs (pop), hash/noise camera shake, color mix, Thai graphemes
  src/lib/morph.ts         polygon-resample shape morphing
  src/scenes/scenes*.tsx   one component per scene, props {f, d}
  src/timeline.ts          FPS, size, scene list, durations
  src/sfx.ts, src/music.ts audio cue lists
  scripts/                 vo-timing, make-srt (subtitles + cue sheet), preview stills, copy-fonts
```

## Defaults (unless the user says otherwise)

- 9:16, 1080×1920, 60 fps, H.264 CRF 16 + AAC (already set in `remotion.config.ts`)
- Thai font: Kanit (400/600/800) served from `public/fonts` and loaded through `@remotion/fonts` with
  `delayRender`. Thai has no spaces, so split text with `Intl.Segmenter` (`graphemes()` in anim.ts).
  Never split by character code: that breaks the vowel and tone marks.
- Character "อ้วน": a round pink body in an emerald hoodie, with small half-lidded dot eyes and a
  straight-line deadpan mouth. The deadpan face is the joke. Only change the expression when the
  script calls for it (sleep, glowing eyes).
- Every scene gets its own gradient background, lighting and weather. Never use a flat black
  background, except for a deliberate black cut.
- Seamless loop: the last frame must match frame 0. Do this with one shared shot component driven by
  `tau`, where scene 1 uses `tau = f` and the last scene uses `tau = f - d`. Verify it with a pixel
  diff between the last frame and frame 0. It should be about the same as the diff between two
  normal adjacent frames.

## Core design rule: scenes are time-proportional

Every scene animates from `p = f / d`: the local frame over the scene duration. Never use absolute
frame numbers. That way a single codebase can render both a fixed-pace cut (e.g. 30 × 2 s) and a
voiceover-paced cut of any length. Users nearly always send a VO that doesn't match the brief's
length. In the last project, a brief asked for at most 1 min and the VO ran 2:19. Build two
compositions, a short fixed version and a VO version, and let the user pick. They picked the VO.

## Workflow

1. **Brief → scene list.** Write `src/scenes-data.json` (`id, title, mood, caption`). Keep a new
   visual event roughly every 2 s.
2. **Build scenes.** Compose them from the existing components. Use `Camera` for zoom, pan and shake.
   Use `pop` springs for entrances.
3. **Preview before rendering.** Run `node scripts/preview.mjs` to render stills (one bundle) and
   look at them. Problems you can only catch by looking: props covering the mouth or face, a zoom
   that crops the subject, effects pointing at the wrong spot. Fix them, then preview again.
4. **VO sync.** Put the VO at `public/voiceover.wav`, then run `node scripts/vo-timing.mjs`
   (bundled copy: `scripts/vo-timing.mjs`). It uses ffmpeg `silencedetect` to find the pauses and
   puts each scene cut at the middle of the pause nearest an even split. The result goes in
   `src/vo-timing.json`. Speech-to-text model hosts (huggingface, openai) are usually blocked, so
   don't plan on a transcript. Write captions yourself and say clearly that they are not a
   transcription.
5. **Subtitles / cue sheet.** `node scripts/make-srt.mjs` writes SRTs for both versions, plus
   `cue-sheet.md`.
6. **SFX** (`src/sfx.ts`). Each cue is `{file, scene, at: 0..1, vol, dur?, startFrom?, fadeIn?,
   fadeOut?, loop?, spill?}`. Cues are clipped at the end of their scene unless `spill` is set, so
   cuts to silence stay sharp. One deliberately silent scene before the twist gives the joke its
   punch.
7. **Music** (`src/music.ts`). Each cue is `{file, scene, offset (s), untilScene, vol, startFrom,
   fades}`, and the music hard-cuts at the end of `untilScene`. A score layout that worked:
   - a tension bed under the build-up
   - a riser placed with a negative `offset`, so its peak lands exactly on the twist's hard cut
   - a light motif (music box) for the sleep beat
   - silence on the black cut
   - a bouncy cartoon cue for the run-back and the loop
   First check each track's loudness envelope with ffmpeg + numpy (RMS per 0.5–5 s), so you know
   where it peaks and where it ends.
8. **Mix check.** Render the bed alone (VO off) to WAV, then run `scripts/mix-check.py voiceover.wav
   bed.wav`. Target a median VO-to-bed gap of 12 dB or more (the last project got about 17 dB).
   Lower any SFX or music cue that comes within about 3–6 dB of speech. It's fine for the gap to be
   small in windows where the VO is barely speaking.
9. **Render** `OunDoomsdayVO` (or the new composition). An 8.4k-frame render takes about 13–14 min,
   so run it in the background. Then check the output: ffprobe (codec, size, fps, duration) and
   ffmpeg `volumedetect`.
10. **Deliver.** Send the mp4 with SendUserFile, update the Thai README, commit and push to the
    session branch.

## Getting sound (Epidemic Sound via the Higgsfield MCP)

- Use `search_sound_effects` (it searches music too) → `preview_sound_effect` if needed →
  `download_sound_effect`, which returns a signed URL you then `curl` down. **Each download uses up
  the account's download allowance**, so choose carefully before downloading, and save the URLs.
- If `pdn.epidemicsound.com` is blocked by the network proxy, create or switch to an environment that
  allows `pdn.epidemicsound.com` (and `d8j0ntlcm91z4.cloudfront.net` for previews).
- **Licence:** each file may be used only in the rendered video and must not be redistributed.
  This repo is public, so keep `public/sfx/` and `public/music/` in `.gitignore`. Say so in the
  README, and give the `--props='{"sfx":false,"music":false}'` fallback for people who don't
  have the files.

## Rendering gotchas

- Remotion tries to download Chrome from remotion.media, which is blocked here. Use the preinstalled
  headless shell instead:
  `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  (`remotion.config.ts` reads it). If the version folder differs, run `ls /opt/pw-browsers`.
- Don't give `<Composition>` generics. Make the props type `Record<string, unknown> & {...}`, or the
  zod constraint fails to typecheck.
- For SVG blur, use `style={{filter: 'blur(..)'}}`, not a `filter="blur()"` attribute.
- Run `npx tsc --noEmit` before every render.
