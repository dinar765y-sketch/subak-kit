#!/usr/bin/env python3
"""Delivery gate (kit v3): checks a FINAL render against the channel standard.
usage: python3 quality.py video.mp4 [--ref]    (--ref = measure a reference clip, report only, never fail the resolution rule)
Hard rules (exit 1 when broken): 1080x1920 (9:16), 30 fps, H.264 yuv420p, video >= 8 Mbps, audio AAC 44.1/48 kHz,
  loudness -15..-13 LUFS, true peak <= -1 dBTP, sharpness (no blur): median Laplacian variance >= SHARP_MIN and < 8 % of frames soft.
Sharpness is measured on a 540x960 grayscale copy so it is comparable between sizes. Soft frame = variance < SOFT_ABS."""
import subprocess, sys, json, re
import numpy as np
SHARP_MIN = 300.0      # median Laplacian variance of a 540x960 gray copy; the 17 references measured 280-1440 (median ~700)
SOFT_ABS = 120.0       # a frame below this is visibly soft; whip pans may pass a few, never more than 8 % of the video

def probe(f):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', f], capture_output=True, text=True).stdout)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video'); a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    return j, v, a

def sharp(f):
    w, h = 540, 960
    p = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-vf', f'fps=5,scale={w}:{h},format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    var = []
    while True:
        b = p.stdout.read(w * h)
        if len(b) < w * h: break
        a = np.frombuffer(b, np.uint8).reshape(h, w).astype(np.float32)
        lap = a[1:-1, 1:-1] * 4 - a[:-2, 1:-1] - a[2:, 1:-1] - a[1:-1, :-2] - a[1:-1, 2:]
        var.append(float(lap.var()))
    var = np.array(var)
    return float(np.median(var)), float((var < SOFT_ABS).mean())

def loud(f):
    t = subprocess.run(['ffmpeg', '-nostdin', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    i = re.findall(r'I:\s+(-?[\d.]+) LUFS', t); p = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', t)
    return (float(i[-1]) if i else None, float(p[-1]) if p else None)

def main():
    f = sys.argv[1]; ref = '--ref' in sys.argv
    j, v, a = probe(f); W, H = int(v['width']), int(v['height'])
    fps = eval(v['r_frame_rate']); br = int(v.get('bit_rate') or j['format'].get('bit_rate') or 0) / 1e6
    med, soft = sharp(f); lu, pk = loud(f) if a else (None, None)
    rows = [('resolution', f'{W}x{H}', W == 1080 and H == 1920), ('aspect 9:16', f'{W / H:.4f}', abs(W / H - 9 / 16) < 0.002),
            ('fps', f'{fps:.2f}', abs(fps - 30) < 0.01), ('codec/pixfmt', f"{v['codec_name']}/{v.get('pix_fmt')}", v['codec_name'] == 'h264' and v.get('pix_fmt') == 'yuv420p'),
            ('video Mbps', f'{br:.2f}', br >= 8), ('audio', (f"{a['codec_name']} {a['sample_rate']} Hz" if a else 'NONE'), bool(a) and a['codec_name'] == 'aac' and int(a['sample_rate']) in (44100, 48000)),
            ('LUFS', lu, lu is not None and -15 <= lu <= -13), ('true peak dB', pk, pk is not None and pk <= -1.0),
            ('sharp (Lap var)', f'{med:.1f}', med >= SHARP_MIN), ('soft frames', f'{soft:.1%}', soft < 0.08)]
    bad = 0
    for k, val, ok in rows:
        print(f'{k:16s} {str(val):18s} {"ok" if ok else "FAIL"}'); bad += (not ok)
    print('DELIVERY', 'PASS' if not bad else f'FAIL ({bad} rules)')
    if bad and not ref: sys.exit(1)
main()
