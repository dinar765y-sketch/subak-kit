// 02_kembalian_permen staging: who / what is where per frame. Cast: kasir (cashier), warga (Pak Budi), ojol, pengawas (store manager).
// Space: counter z -1.7..-1.1, cashier behind it (z -2.1), customers in front (z -0.6). Drawer chamber is at x=30 (no people there).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {NO_PROPS, type MiniProps} from '../../engine/kits/minimarket/minimarket';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const K0: V3 = [0.2, 0, -2.1], B0: V3 = [1.0, 0, -0.65];     // cashier behind counter, Pak Budi in front
const cashier = (lf: number, o: Partial<PersonP> = {}): PersonP => ({who: 'kasir', p: K0, act: 'idle', expr: 'smug', ...o});
const budi = (lf: number, o: Partial<PersonP> = {}): PersonP => ({who: 'warga', p: B0, act: 'idle', expr: 'neutral', ...o});

/** per-shot people (lf = frames since shot start) */
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const row = (): PersonP[] => [
    budi(lf, {p: [0.4, 0, -0.55], act: 'tired', expr: 'tired', gaze: [0.4, 1, 5]}),
    {who: 'ojol', p: [1.5, 0, -0.5], act: 'shrug', expr: 'angry', gaze: [1.5, 1, 5]},
    {who: 'pengawas', p: [2.6, 0, -0.5], act: 'cross', expr: 'smug', gaze: [2.6, 1, 5]}];
  switch (s.name) {
    case 'hook1': P.push(cashier(lf, {act: 'talk', expr: 'smug', gaze: 'cam', talk: true})); break;
    case 'hook2': P.push(cashier(lf, {act: 'idle', expr: 'smug', gaze: 'cam'})); break;
    case 'belanja': P.push(cashier(lf, {expr: 'neutral'}), budi(lf, {basket: true, act: 'talk', expr: 'happy', talk: true})); break;
    case 'bayar': P.push(cashier(lf, {expr: 'neutral'}), budi(lf, {...seq(lf, [[0, 'idle', 'happy'], [8, 'present', 'happy']])})); break;
    case 'layar': P.push(cashier(lf, {...seq(lf, [[0, 'idle', 'neutral'], [18, 'lookSide', 'smug']])}), budi(lf, {act: 'idle', expr: 'neutral'})); break;
    case 'tawar': P.push(cashier(lf, {...seq(lf, [[0, 'idle', 'fake'], [10, 'present', 'fake']]), talk: true}), budi(lf, {act: 'lookSide', expr: 'worried'})); break;
    case 'permen': P.push(cashier(lf, {act: 'present', expr: 'fake'}), budi(lf, {...seq(lf, [[0, 'idle', 'surprised'], [24, 'shrug', 'worried']])})); break;
    case 'antre': P.push(cashier(lf, {act: 'idle', expr: 'smug'}), ...row().map((p, i) => i === 0 ? {...p, p: [0.4, 0, -0.55] as V3} : p)); break;
    case 'mikir': P.push(budi(lf, {...seq(lf, [[0, 'think', 'tired'], [W('mikir', 'ya') + 4, 'shrug', 'sad']]), gaze: 'cam'})); break;
    case 'laci1': case 'laci2': break;
    case 'nah': P.push(budi(lf, {...seq(lf, [[0, 'idle', 'neutral'], [10, 'eureka', 'surprised']]), gaze: 'cam'})); break;
    case 'uu1': case 'uu2': case 'uu3': P.push(budi(lf, {p: [1.7, 0, -0.2], act: lf < 8 ? 'idle' : 'point', expr: 'proud', gaze: [0, 1.1, -0.9]})); break;
    case 'denda1': P.push({who: 'pengawas', p: [2.3, 0, -0.4], act: 'cross', expr: 'smug', gaze: 'cam'}, cashier(lf, {p: [-0.2, 0, -2.1], ...seq(lf, [[0, 'idle', 'smug'], [40, 'slump', 'shock']])})); break;
    case 'denda2': P.push(cashier(lf, {p: [-0.2, 0, -2.1], act: 'slump', expr: 'shock'}), budi(lf, {p: [1.7, 0, -0.2], act: 'proud', expr: 'grin', gaze: [0, 1.2, -0.9]})); break;
    case 'kenapa': P.push(budi(lf, {act: 'shrug', expr: 'worried', gaze: 'cam'})); break;
    case 'sama': P.push(...row()); break;
    case 'seribu': P.push(cashier(lf, {act: 'idle', expr: 'smug'}), ...row().map((p, i) => ({...p, p: [p.p[0] + i * 0.2 - 0.2, 0, p.p[2]] as V3}))); break;
    case 'besok': P.push(cashier(lf, {expr: 'neutral'}), budi(lf, {act: 'present', expr: 'happy'})); break;
    case 'tawar2': P.push(cashier(lf, {act: 'present', expr: 'fake', talk: true}), budi(lf, {act: 'idle', expr: 'neutral'})); break;
    case 'uangnya': P.push(cashier(lf, {act: 'idle', expr: 'worried'}), budi(lf, {...seq(lf, [[0, 'idle', 'neutral'], [W('uangnya', 'Uangnya') + 2, 'point', 'proud']]), talk: true})); break;
    case 'laci3': P.push(cashier(lf, {...seq(lf, [[0, 'idle', 'worried'], [30, 'present', 'surprised']])}), budi(lf, {act: 'cross', expr: 'smug'})); break;
    case 'lapor': P.push(budi(lf, {act: 'present', expr: 'happy', gaze: 'cam', talk: true}), cashier(lf, {act: 'shrug', expr: 'worried', p: [0.2, 0, -2.1]})); break;
    case 'akhir': P.push({who: 'pengawas', p: [1.0, 0, -0.9], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

/** story props per frame (register display, jar, inserts) used by set.tsx */
export function miniProps(f: number): MiniProps {
  const s = shotAt(f), lf = s.lf, p: MiniProps = {...NO_PROPS};
  const pop = Math.min(1, lf / 8);
  switch (s.name) {
    case 'belanja': p.disp = 'belanja'; break;
    case 'bayar': p.disp = 'bayar'; break;
    case 'layar': p.disp = 'kembali'; break;
    case 'tawar': p.disp = 'kembali'; break;
    case 'permen': p.disp = 'kembali'; p.candy = [0.55, 0.78, -1.0]; break;
    case 'antre': case 'mikir': p.disp = 'off'; break;
    case 'laci1': p.eyes = Math.min(1, lf / 14); break;
    case 'laci2': p.eyes = 1; break;
    case 'uu1': case 'uu2': case 'uu3': p.doc = [0.0, 1.0, -0.9]; p.stamp = s.name === 'uu1' ? 0 : s.name === 'uu2' ? 0 : Math.min(1, lf / 6); if (s.name === 'uu3') p.stamp = 1 - Math.pow(1 - pop, 3); break;
    case 'denda1': p.amtA = [-0.35, 1.0, -0.9]; p.amtPop = Math.min(1, lf / 8); break;
    case 'denda2': p.amtA = [-0.6, 1.05, -0.9]; p.amtB = [0.45, 1.0, -0.9]; p.amtPop = Math.min(1, lf / 8); break;
    case 'seribu': p.jarFill = 1; break;
    case 'besok': p.disp = 'bayar'; break;
    case 'tawar2': case 'uangnya': p.disp = 'kembali'; break;
    case 'laci3': p.disp = 'kembali'; p.drawer = Math.min(1, lf / 20); p.drawerCoins = true; p.coin = lf > 36 ? [0.75, 0.9, -0.75] : null; break;
    case 'akhir': p.disp = 'off'; p.jar = [1.35, 0.9, -0.8]; p.coin = [1.35, 1.32, -0.8]; break;
  }
  return p;
}
