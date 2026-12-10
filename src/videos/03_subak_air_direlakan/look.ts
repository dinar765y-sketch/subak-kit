// 03_subak look: bright day, plus ONE dark "inside" beat: the burrow (second half of shot 'hama').
import type {Tod} from '../../engine/look/look';
import {shotAt, W} from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => { const s = shotAt(f); return s.name === 'hama' && s.lf >= W('hama', 'hama') ? 0.8 : 0; };
/** era look: the Green Revolution beats (rev1, rev2, ledak) are shown washed out; everything else full colour */
export const SAT = (f: number) => (['rev1', 'rev2', 'ledak'].includes(shotAt(f).name) ? 0.55 : 1);
/** caption keywords shown yellow (reference series: key concept words) */
export const HILITE = ['subak', 'hama', 'pura', 'air', 'unesco', 'revolusi', 'simulasi'];
