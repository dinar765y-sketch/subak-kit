// 03_subak staging. Cast: hulu (upstream farmer), hilir (downstream farmer), pemangku (water-temple priest), penyuluh (Green Revolution officer), peneliti (anthropologist).
// Field: channel at x~0, plots left/right (see kits/subak). People stand on the bunds at y=0.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {NO_SUBAK, type SubakProps} from '../../engine/kits/subak/subak';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const H: V3 = [-0.55, 0, -6.4], HL: V3 = [0.6, 0, 0.4], PM: V3 = [-3.9, 0, -2.6], PS: V3 = [3.9, 0, -1.6], PN: V3 = [-0.7, 0, 0.5];
const hulu = (o: Partial<PersonP> = {}): PersonP => ({who: 'hulu', p: H, act: 'idle', expr: 'neutral', ...o});
const hilir = (o: Partial<PersonP> = {}): PersonP => ({who: 'hilir', p: HL, act: 'idle', expr: 'neutral', ...o});
const pemangku = (o: Partial<PersonP> = {}): PersonP => ({who: 'pemangku', p: PM, act: 'idle', expr: 'neutral', ...o});
const penyuluh = (o: Partial<PersonP> = {}): PersonP => ({who: 'penyuluh', p: PS, act: 'idle', expr: 'neutral', ...o});
const peneliti = (o: Partial<PersonP> = {}): PersonP => ({who: 'peneliti', p: PN, act: 'idle', expr: 'neutral', ...o});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hulu1': P.push(hulu({...seq(lf, [[0, 'idle', 'neutral'], [20, 'pull', 'proud']])}), hilir({act: 'wave', expr: 'happy', gaze: [H[0], 1, H[2]]})); break;
    case 'hulu2': P.push(hulu({act: 'tired', expr: 'worried', gaze: 'cam'})); break;
    case 'bukan': P.push(hulu({act: 'idle', expr: 'smug', gaze: 'cam'})); break;
    case 'hama': if (lf < W('hama', 'hama')) P.push(hulu({...seq(lf, [[0, 'idle', 'smug'], [24, 'point', 'worried']]), gaze: 'cam'})); break;
    case 'subak': P.push(hulu({act: 'idle', expr: 'happy'}), hilir({act: 'idle', expr: 'happy'}), pemangku({act: 'idle', expr: 'proud'})); break;
    case 'pura1': P.push(pemangku({act: 'present', expr: 'proud', gaze: 'cam'})); break;
    case 'pura2': P.push(pemangku({act: 'point', expr: 'neutral', talk: true, gaze: [0, 1.2, -1.9]})); break;
    case 'kosong': P.push(pemangku({act: 'present', expr: 'smug', gaze: 'cam'})); break;
    case 'rev1': P.push(penyuluh({act: 'present', expr: 'proud', gaze: 'cam'})); break;
    case 'rev2': P.push(penyuluh({act: 'point', expr: 'happy', talk: true, gaze: [0, 1, -1.5]}), hulu({p: [0.0, 0, -0.6], act: 'think', expr: 'worried', gaze: [PS[0], 1, PS[2]]})); break;
    case 'ledak': P.push(hulu({p: [-0.5, 0, -0.5], act: 'point', expr: 'angry'}), hilir({p: [0.7, 0, -0.5], act: 'point', expr: 'shock'})); break;
    case 'sim1': P.push(peneliti({act: 'talk', expr: 'neutral', talk: true, gaze: 'cam'})); break;
    case 'sim2': P.push(peneliti({...seq(lf, [[0, 'idle', 'neutral'], [16, 'proud', 'proud']]), gaze: 'cam'})); break;
    case 'balik': P.push(hulu({p: [-0.6, 0, -0.5], act: 'cheer', expr: 'happy'}), hilir({p: [0.7, 0, -0.5], act: 'cheer', expr: 'happy'})); break;
    case 'unesco': P.push(peneliti({p: [-0.9, 0, 0.3], act: 'proud', expr: 'proud'}), pemangku({p: [0.9, 0, 0.3], act: 'proud', expr: 'proud'})); break;
    case 'ragu': P.push(peneliti({p: [0, 0, 0.3], act: 'cross', expr: 'worried', gaze: 'cam'})); break;
    case 'sebab': P.push(peneliti({p: [0, 0, 0.3], act: 'think', expr: 'worried', gaze: 'cam'})); break;
    case 'apa': P.push(hulu({p: [0, 0, 0.3], act: 'shrug', expr: 'neutral', gaze: 'cam'})); break;
    case 'terbaik': P.push(hulu({p: [0, 0, 0.3], act: 'proud', expr: 'proud', gaze: 'cam'})); break;
    case 'akhir': P.push(hulu({p: [-0.55, 0, -5.6], act: 'present', expr: 'smug', gaze: 'cam'})); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

const G = [0, 0, 0, 0, 0, 0, 0, 0], MIX = [0, 1, 0, 1, 1, 0, 1, 0], FAL = [2, 2, 2, 2, 2, 2, 2, 2], RIPE = [1, 1, 3, 3, 1, 3, 1, 3], ALT = [0, 2, 0, 2, 2, 0, 2, 0];
/** field props per frame */
export function subakProps(f: number): SubakProps {
  const s = shotAt(f), lf = s.lf, p: SubakProps = {...NO_SUBAK, plots: G}, pop = Math.min(1, lf / 8);
  switch (s.name) {
    case 'hulu1': p.plots = MIX; break;
    case 'hulu2': case 'bukan': p.plots = MIX; p.gate = 1; break;
    case 'hama': p.plots = MIX; p.pests = 0.5; p.eyes = Math.min(1, Math.max(0, (lf - W('hama', 'hama')) / 12)); break;
    case 'subak': p.plots = MIX; p.sign = true; break;
    case 'pura1': p.plots = MIX; break;
    case 'pura2': p.plots = MIX; p.board = 'jadwal'; p.boardPop = pop; break;
    case 'kosong': p.plots = lf < 18 ? MIX : FAL; p.pests = lf < 18 ? 0.5 : Math.max(0, 0.5 - (lf - 18) / 60); break;
    case 'rev1': p.plots = FAL; p.board = 'rev'; p.boardPop = pop; break;
    case 'rev2': p.plots = G; p.board = 'jadwal'; p.boardPop = 1; break;
    case 'ledak': p.plots = RIPE; p.pests = 1; p.pestK = 2.6; p.gate = 0.3; p.flow = 0.25; break;
    case 'sim1': p.board = 'sim'; p.boardPop = pop; p.simLit = 0; break;
    case 'sim2': p.board = 'sim'; p.boardPop = 1; p.simLit = lf > 14 ? 1 : 0; break;
    case 'balik': p.plots = ALT; p.gate = 1; break;
    case 'unesco': p.plots = ALT; p.stamp = 1 - Math.pow(1 - pop, 3); break;
    case 'ragu': case 'sebab': p.plots = ALT; break;
    case 'apa': case 'terbaik': p.plots = ALT; break;
    case 'akhir': p.plots = MIX; break;
  }
  return p;
}
