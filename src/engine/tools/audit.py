#!/usr/bin/env python3
"""Pre-build audit (kit v3.2): checks a video folder against the measurable parts of the 19-point workflow BEFORE rendering.
usage: python3 audit.py <video-folder-name> [A|B]      (A = fast-cut style, B = continuous camera; default A)
Prints PASS / WARN / FAIL per check; exit 1 on any FAIL. The visual items (palette, composition, props) still need the storyboard + contact sheets."""
import re, json, sys, os
from collections import Counter
name = sys.argv[1]; style = (sys.argv[2] if len(sys.argv) > 2 else 'A').upper()
root = os.path.join(os.path.dirname(__file__), '..', '..')            # src/
d = os.path.join(root, 'videos', name); eng = os.path.join(root, 'engine')
rd = lambda *p: open(os.path.join(*p)).read()
t, tk, st, lk = rd(d, 'timeline.ts'), rd(d, 'takes.ts'), rd(d, 'stage.ts'), rd(d, 'look.ts')
S = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{.*?\});', t).group(1))
W = json.loads(re.search(r'WORDS: \[string, number, number\]\[\] = (\[.*?\]);\nexport const CAPS', t, re.S).group(1))
tot = W[-1][2]; names = sorted(S, key=S.get); norm = lambda s: re.sub(r"[^a-z0-9']", '', s.lower())
endr = lambda n: S[names[names.index(n) + 1]] if names.index(n) + 1 < len(names) else tot
rows = []
def add(k, status, detail): rows.append((k, status, detail))
# keys with absolute times
keys = []; badT = 0
for blk in re.finditer(r"\{name: '(\w+)'.*?keys: \[(.*?)\]\}(?:,\n|\n)", tk, re.S):
    nm = blk.group(1)
    for k in re.finditer(r"K\((R\.\w+|T\('(\w+)', '([^']+)'(?:, (\d))?\)), (\[[^\]]+\]|'\w+'), '(\w+)', (-?\d+), (-?\d+), (\d+)(?:, (\{[^}]*\}))?\)", blk.group(2)):
        at = None
        if k.group(1).startswith('R.'): at = S[nm]
        else:
            sh, w, n = k.group(2), k.group(3), int(k.group(4) or 1); c = 0
            for ww in W:
                if S[sh] - 0.01 <= ww[1] < endr(sh) - 0.01 and norm(ww[0]) == norm(w):
                    c += 1
                    if c == n: at = ww[1]; break
        if at is None: badT += 1; continue
        keys.append((at, k.group(6), k.group(10) or ''))
keys.sort()
add('01 durasi 45-65 s', 'PASS' if 45 <= tot <= 65 else 'WARN', f'{tot:.1f} s')
iv = tot / max(len(keys), 1); lo, hi = (1.5, 3.2) if style == 'A' else (1.5, 9.0)
add('18 ritme cut', 'PASS' if lo <= iv <= hi else 'WARN', f'{len(keys)} kunci kamera, satu tiap {iv:.2f} s (gaya {style}: {lo}-{hi} s)')
gaps = [b[0] - a[0] for a, b in zip(keys, keys[1:])]; mg = max(gaps) if gaps else 0
add('02 tidak ada shot diam panjang', 'PASS' if mg <= (4.0 if style == 'A' else 8.0) else 'FAIL', f'jeda terpanjang antar kunci {mg:.1f} s')
mn = min(gaps) if gaps else 9
add('14 shot terpendek >= 0.75 s (terbaca)', 'PASS' if mn >= 0.75 else ('WARN' if mn >= 0.5 else 'FAIL'), f'shot terpendek {mn:.2f} s')
nopush = [k for k in keys if 'push' not in k[2] and 'move' not in k[2] and 'ecu' not in k[2]]
add('02 setiap kunci bergerak (push/move)', 'PASS' if not nopush else 'FAIL', f'{len(nopush)} kunci statis')
c = Counter(k[1] for k in keys); n = len(keys) or 1
ins = (c['ECU'] + c['CU']) / n; wide = (c['WS'] + c['FS']) / n
add('03 pola kamera: insert detail 25-45%', 'PASS' if 0.25 <= ins <= 0.45 else 'WARN', f'ECU+CU {ins:.0%}; sebaran {dict(c)}')
add('03 pola kamera: ada shot lebar >= 8%', 'PASS' if wide >= 0.08 else 'WARN', f'WS+FS {wide:.0%}')
add('14 kata kunci T() valid', 'PASS' if badT == 0 else 'FAIL', f'{badT} kata tidak ketemu')
mood = re.search(r'MOOD = .*', lk); dark = bool(mood) and not re.search(r'=> 0;?\s*$', mood.group(0).strip())
add('06/10 ada adegan gelap "dari dalam"', 'PASS' if dark else 'WARN', 'MOOD gelap aktif' if dark else 'tidak ada adegan gelap')
whos = set(re.findall(r"who: '(\w+)'", st))
add('07/13 jumlah tokoh >= 3', 'PASS' if len(whos) >= 3 else 'WARN', f'{len(whos)} tokoh: {sorted(whos)}')
acts = set(re.findall(r"act: '(\w+)'", st)) | set(re.findall(r"'(idle|talk|point|present|think|shrug|cross|slump|cheer|eureka|wave|proud|pull|tired|lookSide|bounce|flex)', '", st))
exprs = set(re.findall(r"expr: '(\w+)'", st)) | set(re.findall(r"'(?:idle|talk|point|present|think|shrug|cross|slump|cheer|eureka|wave|proud|pull|tired|lookSide)', '(\w+)'", st))
add('09 variasi aksi >= 6', 'PASS' if len(acts) >= 6 else 'WARN', f'{len(acts)} aksi: {sorted(acts)}')
add('12 variasi ekspresi >= 6', 'PASS' if len(exprs) >= 6 else 'WARN', f'{len(exprs)} ekspresi: {sorted(exprs)}')
add('17 tanpa blur: SHARP aktif', 'PASS' if re.search(r'export const SHARP = true', rd(eng, 'render', 'Video.tsx')) else 'FAIL', 'Video.tsx')
add('17 tanpa blur: tidak ada dof/blur manual', 'PASS' if not re.search(r'\b(dof|blur):', tk) else 'FAIL', 'takes.ts')
add('01 komposisi 1080x1920', 'PASS' if re.search(r'id="Video".*width=\{1080\} height=\{1920\}', rd(root, 'Root.tsx')) else 'FAIL', 'Root.tsx')
rc = rd(root, '..', 'render.command')
add('17/19 render PNG + crf 14 + gerbang pengiriman', 'PASS' if all(x in rc for x in ('--image-format=png', '--crf=14', 'quality.py')) else 'FAIL', 'render.command')
cap = re.search(r'fontSize: (\d+) \* k', rd(eng, 'render', 'Video.tsx')); ct = re.search(r'top: height \* ([\d.]+)', rd(eng, 'render', 'Video.tsx'))
add('05 caption: 74 px, pusat 68-72%', 'PASS' if cap and ct and int(cap.group(1)) >= 70 and 0.68 <= float(ct.group(1)) <= 0.72 else 'WARN', f'{cap.group(1) if cap else "?"} px @1080, y={ct.group(1) if ct else "?"}')
aud = re.search(r"AUDIO.*voice: (null|'[^']*')", rd(d, 'set.tsx'))
add('04 suara: narasi dan bed terpasang', 'WARN' if not aud or 'null' in rd(d, 'set.tsx').split('AUDIO')[1][:90] else 'PASS', 'belum ada rekaman narasi (timeline masih estimasi)')

# ---------- variety vs the other videos in this kit (user rule: do not repeat the same cast / look / kit / camera in every video) ----------
vids = [v for v in sorted(os.listdir(os.path.join(root, 'videos'))) if not v.startswith('_') and v != name and os.path.isdir(os.path.join(root, 'videos', v))]
cp = rd(eng, 'chars', 'charparts.ts')
def look(who):
    m = re.search(r"^  %s:\s+\{([^\n]*)\}," % who, cp, re.M)
    if not m: return None
    g = lambda k: (re.search(r"\b%s: '?([#\w.]+)'?" % k, m.group(1)) or [None, None])[1]
    return {'main': g('main'), 'hat': g('hat'), 'wide': g('wide') or '1', 'scale': g('scale') or '1', 'headK': g('headK') or '1'}
def info(v):
    D = os.path.join(root, 'videos', v)
    try: stg, tkk, tl, setx = rd(D, 'stage.ts'), rd(D, 'takes.ts'), rd(D, 'timeline.ts'), rd(D, 'set.tsx')
    except FileNotFoundError: return None
    ww = set(re.findall(r"who: '(\w+)'", stg)) or set(re.findall(r"'(\w+)'", ' '.join(re.findall(r"people: \[([^\]]*)\]", stg))))
    ks = re.findall(r"K\((?:R\.\w+|T\([^)]*\)), (?:\[[^\]]+\]|'\w+'), '(\w+)', (-?\d+), (-?\d+), \d+(?:, (\{[^}]*\}))?\)", tkk)
    n_ = len(ks) or 1
    sizes = Counter(k[0] for k in ks); els = Counter('top' if int(k[2]) >= 40 else 'high' if int(k[2]) >= 12 else 'level' for k in ks)
    mvs = Counter((re.search(r"move: '(\w+)'", k[3]) or [0, 'cut'])[1] for k in ks)
    H = lambda c_: {a: b / n_ for a, b in c_.items()}
    return {'cast': ww, 'kits': set(re.findall(r"kits/(\w+)/", setx)), 'hist': H(sizes), 'el': H(els), 'mv': H(mvs), 'looks': [look(x) for x in ww if look(x)]}
me = info(name); others = {v: info(v) for v in vids}
if me and any(others.values()):
    worst = 0; why = ''
    for v, o in others.items():
        if not o or not me['cast'] or not o['cast']: continue
        j = len(me['cast'] & o['cast']) / len(me['cast'] | o['cast'])
        if j > worst: worst, why = j, v
    add('20 variasi tokoh vs video lain', 'PASS' if worst <= 0.25 else ('WARN' if worst <= 0.5 else 'FAIL'), f'tumpang tindih tokoh terbesar {worst:.0%} dengan {why or "-"}')
    same = [v for v, o in others.items() if o and me['kits'] and o['kits'] == me['kits']]
    add('20 variasi kit latar vs video lain', 'PASS' if not same else 'WARN', f'kit {sorted(me["kits"])} ' + ('berbeda dari semua video lain' if not same else 'sama dengan ' + ', '.join(same)))
    def dist(a, b): return sum(abs(a.get(k, 0) - b.get(k, 0)) for k in set(a) | set(b))
    cands = [(dist(me['hist'], o['hist']) * 0.5 + dist(me['el'], o['el']) + dist(me['mv'], o['mv']), v) for v, o in others.items() if o and o['hist']]
    dd = min(cands) if cands else (9, '-')
    add('20 variasi pola kamera vs video lain', 'PASS' if dd[0] >= 0.5 else 'WARN', f'jarak tanda tangan kamera (ukuran, sudut, gerakan) terkecil {dd[0]:.2f} dengan {dd[1]} (>= 0.5 dianggap beda)')
    sil = {(l['wide'], l['scale'], l['headK']) for l in me['looks']}
    add('20 siluet tokoh dalam satu video berbeda', 'PASS' if len(sil) >= max(3, len(me['looks']) - 1) else 'WARN', f'{len(sil)} siluet berbeda dari {len(me["looks"])} tokoh')
    hats = {l['hat'] for l in me['looks']}
    add('20 variasi topi/kostum', 'PASS' if len(hats) >= 2 else 'WARN', f'topi: {sorted(h or "tanpa" for h in hats)}')
th = os.path.join(d, 'THEME.md')
tcount = len(re.findall(r"^\| 2\d \|", open(th).read(), re.M)) if os.path.exists(th) else 0
add('20+ poin tambahan sesuai tema (THEME.md)', 'PASS' if tcount >= 3 else 'WARN', f'{tcount} poin tambahan' if tcount else 'buat THEME.md berisi poin 20+ khusus tema dan narasi')
w = max(len(r[0]) for r in rows)
for k, s, dtl in rows: print(f'{s:5s} {k:{w}s}  {dtl}')
f = sum(r[1] == 'FAIL' for r in rows); wn = sum(r[1] == 'WARN' for r in rows)
print(f'AUDIT: {len(rows) - f - wn} PASS, {wn} WARN, {f} FAIL'); sys.exit(1 if f else 0)
