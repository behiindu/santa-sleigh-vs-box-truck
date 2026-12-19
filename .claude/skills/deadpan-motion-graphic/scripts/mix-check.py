#!/usr/bin/env python3
"""Windowed loudness check: is the music/SFX bed far enough under the voiceover?

Usage: python3 -I mix-check.py <voiceover.wav> <bed.wav> [--win 1.0] [--min-gap 10]
  bed.wav = Remotion audio-only render with the VO turned off, e.g.
  npx remotion render <Comp> bed.wav --codec=wav --props='{"audio":false,"sfx":true,"music":true}'
Prints the bed level per window, the windows with the smallest VO-to-bed gap while the VO is
speaking, and the median gap. Aim for a median of 12 dB or more, and no speaking window under ~6 dB.
"""
import subprocess, sys, argparse
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('vo'); ap.add_argument('bed')
ap.add_argument('--win', type=float, default=1.0)
ap.add_argument('--min-gap', type=float, default=6.0)
a = ap.parse_args()
SR = 8000

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(float) / 32768

db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
vo, bed = load(a.vo), load(a.bed)
W = int(a.win * SR)
n = min(len(vo), len(bed)) // W
gaps, row = [], []
for i in range(n):
    v, m = db(vo[i*W:(i+1)*W]), db(bed[i*W:(i+1)*W])
    row.append(f"{i*a.win:g}:{round(m)}")
    if v > -40:
        gaps.append((v - m, i * a.win, round(v), round(m)))
print('bed dB per window:', ' '.join(row))
gaps.sort()
print('smallest gaps (dB, t, vo, bed):', [(round(g, 1), t, v, m) for g, t, v, m in gaps[:8]])
if gaps:
    print('median gap dB:', round(float(np.median([g[0] for g in gaps])), 1))
    bad = [g for g in gaps if g[0] < a.min_gap]
    print(f'windows under {a.min_gap} dB:', [(round(g, 1), t) for g, t, *_ in bad] or 'none')
