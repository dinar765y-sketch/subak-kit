#!/usr/bin/env python3
"""Motion meter (kit v3). Measures a short the way the reference was measured, so a new render can be compared in numbers.
usage: python3 motion.py video.mp4 [--gate]
Prints: mean frame difference, share of near-still steps, share of fast/big-change steps, cuts per second
(scene score > 0.3 via ffmpeg), brightness, saturation, loudness (LUFS).
With --gate: exit code 1 if the video is below the reference floor (motion < 12, still > 5 %, bigchange < 35 %)."""
import subprocess, sys, re
import numpy as np

def main():
    f = sys.argv[1]; gate = '--gate' in sys.argv
    w, h = 120, 214
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps=10,scale={w}:{h},format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3).astype(np.float32)
    d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2, 3))
    dur = len(a) / 10
    mx, mn = a.max(axis=3), a.min(axis=3)
    sat = float(((mx - mn) / (mx + 1e-3)).mean())
    sc = subprocess.run(['ffmpeg', '-i', f, '-vf', "select='gt(scene,0.3)',showinfo", '-an', '-f', 'null', '-'], capture_output=True, text=True).stderr
    cuts = len(re.findall(r'pts_time:', sc))
    lu = subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', lu)
    r = dict(duration_s=round(dur, 1), motion=round(float(d.mean()), 2), still_share=round(float((d < 0.5).mean()), 3),
             bigchange_share=round(float((d > 8).mean()), 3), cuts=cuts, cut_every_s=round(dur / max(cuts, 1), 2),
             brightness=round(float(a.mean()), 1), saturation=round(sat, 3), lufs=float(m[-1]) if m else None)
    for k, v in r.items(): print(f'{k:16s} {v}')
    ok = r['motion'] >= 12 and r['still_share'] <= 0.05 and r['bigchange_share'] >= 0.35
    print('GATE', 'PASS' if ok else 'FAIL (below reference floor)')
    if gate and not ok: sys.exit(1)
main()
