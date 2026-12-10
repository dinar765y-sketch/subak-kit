// 03_subak camera (style B: the camera follows the water from the weir to the fields; inserts on the words that name things).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  weir: [[0, 0.6, -7.2], [0.6, 0.5, 0.2]], board: [[0, 1.25, -1.9], [0.75, 0.55, 0.05]], channel: [[0, 0.1, -3.4], [0.5, 0.2, 3.6]], fieldWide: [[0, 0.5, -3.5], 5.0],
  plotsL: [[-2, 0.2, -3.4], [1.2, 0.3, 3.4]], pestsL: [[-2, 0.25, -3.0], [1.1, 0.3, 2.2]], pura: [[3.6, 3.3, -13.85], 1.4], hillWide: [[0, 1.2, -9], 6],
  stamp: [[0, 1.3, -1.4], 0.7], sign: [[-2.6, 1.6, -4.2], 0.8],
  liangWide: [[30.5, 0.6, -2.4], 1.9],
};
export const TAKES: Take[] = [
  {name: 'hulu1', why: 'wide fly-in over the field, then the farmer at the weir, then the downstream farmer waiting', keys: [
    K(R.hulu1, 'prop:fieldWide', 'WS', -18, 16, 46, {push: 1.03}),
    K(T('hulu1', 'sengaja'), ['hulu', 'prop:weir'], 'MS', 14, 6, 42, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.05}),
    K(T('hulu1', 'mengalir'), 'prop:channel', 'CU', 0, 20, 34, {push: 1.08})]},
  {name: 'hulu2', why: 'upstream farmer, worried, to the viewer', keys: [K(R.hulu2, 'hulu', 'MCU', 12, 3, 40, {push: 1.06})]},
  {name: 'bukan', why: 'dead-pan CU', keys: [K(R.bukan, 'hulu', 'CU', -10, 3, 36, {push: 1.08})]},
  {name: 'hama', why: 'then the reason, seen from INSIDE: a dark burrow, the rat eyes light up, a planthopper on the stalk', keys: [
    K(R.hama, 'hulu', 'MCU', 12, 3, 40, {push: 1.04}),
    K(T('hama', 'hama'), 'prop:liangWide', 'MS', -8, 6, 38, {push: 1.08, occOK: true})]},
  {name: 'subak', why: 'pull back to the whole system, sign on the word', keys: [
    K(R.subak, 'prop:hillWide', 'WS', 0, 12, 46, {push: 1.03}),
    K(T('subak', 'subak'), 'prop:sign', 'CU', 8, 4, 34, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.08})]},
  {name: 'pura1', why: 'up to the water temple', keys: [K(R.pura1, 'prop:pura', 'MS', 8, 10, 40, {push: 1.06})]},
  {name: 'pura2', why: 'priest, schedule board, plots turning fallow', keys: [
    K(R.pura2, 'pemangku', 'MCU', 14, 3, 40, {push: 1.04}),
    K(T('pura2', 'kapan'), 'prop:board', 'CU', 0, 4, 34, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.08}),
    K(T('pura2', 'dikosongkan'), 'prop:fieldWide', 'WS', 0, 58, 44, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.04})]},
  {name: 'kosong', why: 'bare plots, pests starve', keys: [
    K(R.kosong, 'prop:fieldWide', 'WS', 0, 60, 46, {push: 1.03}),
    K(T('kosong', 'hama'), 'prop:pestsL', 'ECU', 10, 12, 32, {ecu: true, push: 1.1})]},
  {name: 'rev1', why: 'the officer and the Green Revolution banner', keys: [
    K(R.rev1, 'penyuluh', 'MCU', -14, 3, 40, {push: 1.04}),
    K(T('rev1', 'Hijau'), 'prop:board', 'CU', 0, 4, 34, {push: 1.08})]},
  {name: 'rev2', why: 'plant non-stop; the upstream farmer doubts', keys: [
    K(R.rev2, 'penyuluh', 'MCU', -14, 3, 40, {push: 1.05}),
    K(T('rev2', 'tanpa'), 'hulu', 'MCU', 12, 3, 40, {push: 1.05})]},
  {name: 'ledak', why: 'pest explosion, then the two farmers fight over water', keys: [
    K(R.ledak, ['hulu', 'hilir'], 'MS', 0, 6, 42, {push: 1.04}),
    K(T('ledak', 'ledakan'), 'prop:pestsL', 'CU', 18, 14, 36, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.1}),
    K(T('ledak', 'rebutan'), ['hulu', 'hilir'], 'FS', 0, 6, 44, {push: 1.06})]},
  {name: 'sim1', why: 'the researcher, then the simulation board', keys: [
    K(R.sim1, 'peneliti', 'MCU', 12, 3, 40, {push: 1.05}),
    K(T('sim1', 'simulasi'), 'prop:board', 'CU', 0, 4, 34, {push: 1.08})]},
  {name: 'sim2', why: 'board lights up on "terbaik"', keys: [
    K(R.sim2, 'prop:board', 'CU', 0, 4, 34, {push: 1.1})]},
  {name: 'balik', why: 'back to the old schedule: wide, then the two farmers cheer', keys: [
    K(R.balik, 'prop:fieldWide', 'WS', -14, 16, 46, {push: 1.03}),
    K(T('balik', 'kembalinya'), ['hulu', 'hilir'], 'MS', 0, 4, 42, {push: 1.05})]},
  {name: 'unesco', why: 'researcher and priest, stamp WARISAN DUNIA on "UNESCO"', keys: [
    K(R.unesco, ['peneliti', 'pemangku'], 'MS', 0, 4, 42, {push: 1.04}),
    K(T('unesco', 'UNESCO'), 'prop:stamp', 'CU', 0, 3, 32, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.1})]},
  {name: 'ragu', why: 'doubt: arms crossed', keys: [K(R.ragu, 'peneliti', 'MCU', 12, 3, 40, {push: 1.06})]},
  {name: 'sebab', why: 'thinking, CU', keys: [K(R.sebab, 'peneliti', 'CU', -10, 3, 36, {push: 1.08})]},
  {name: 'apa', why: 'shrug at the viewer', keys: [K(R.apa, 'hulu', 'MCU', 0, 3, 40, {push: 1.05})]},
  {name: 'terbaik', why: 'proud farmer, then the plots', keys: [
    K(R.terbaik, 'hulu', 'MCU', 12, 3, 40, {push: 1.05}),
    K(T('terbaik', 'menanam'), 'prop:fieldWide', 'WS', 0, 58, 44, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.04})]},
  {name: 'akhir', why: 'last line: farmer at the weir to the viewer, then the water going down', keys: [
    K(R.akhir, 'hulu', 'MCU', 0, 3, 38, {push: 1.04}),
    K(T('akhir', 'adalah'), 'prop:channel', 'CU', 0, 22, 34, {move: 'dolly', lead: 0.3, dur: 0.7, push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
