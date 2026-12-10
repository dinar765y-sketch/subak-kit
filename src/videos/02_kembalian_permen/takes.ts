// 02_kembalian_permen camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Rules from references/03 + 09: never static (every key has a push or a move), insert shots of details on the word that names them, ~1 cut per 1.8 s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  jar: [[-0.55, 0.8, -1.45], 0.25], disp: [[0.75, 0.93, -1.46], [0.25, 0.16, 0.05]], candy: [[0.55, 0.78, -1.0], 0.14],
  doc: [[0, 1.0, -0.9], [0.45, 0.6, 0.05]], amtA: [[-0.35, 1.0, -0.9], [0.32, 0.2, 0.05]], amtB: [[0.45, 1.0, -0.9], [0.5, 0.32, 0.05]], amtAB: [[-0.07, 1.02, -0.9], [1.1, 0.4, 0.05]],
  drawer: [[0.75, 0.55, -0.95], [0.4, 0.2, 0.3]], coinEnd: [[1.35, 1.32, -0.8], 0.2],
  chWide: [[30, 1.0, -2.8], 3.0], chSlot: [[29.6, 0.3, -2.55], 0.4], chJar: [[31.9, 0.7, -2.4], 0.8], chEyes: [[29.2, 1.85, -4.4], 0.9],
};
export const TAKES: Take[] = [
  {name: 'hook1', why: 'MCU cashier, deadpan, addresses the viewer; slow push', keys: [K(R.hook1, 'kasir', 'MCU', -12, 4, 40, {push: 1.07})]},
  {name: 'hook2', why: 'push from her face to the candy jar on the word "setoples"', keys: [
    K(R.hook2, 'kasir', 'MCU', -12, 4, 40, {push: 1.04}),
    K(T('hook2', 'setoples'), 'jar', 'CU', 18, 12, 36, {move: 'dolly', lead: 0.25, dur: 0.6, push: 1.08})]},
  {name: 'belanja', why: 'two-shot of the sale, cut to the register total', keys: [
    K(R.belanja, ['warga', 'kasir'], 'MS', 14, 6, 42, {push: 1.04}),
    K(T('belanja', 'sembilan'), 'disp', 'CU', 6, 10, 36, {push: 1.06})]},
  {name: 'bayar', why: 'Pak Budi hands over the note: low angle, push', keys: [K(R.bayar, 'warga', 'MCU', 20, -4, 40, {push: 1.08})]},
  {name: 'layar', why: 'ECU on the display: the change is 200', keys: [K(R.layar, 'disp', 'ECU', 0, 9, 32, {ecu: true, push: 1.1})]},
  {name: 'tawar', why: 'cashier offers candy with a fake smile; cut to CU on "permen"', keys: [
    K(R.tawar, 'kasir', 'MCU', -16, 3, 40, {push: 1.04}),
    K(T('tawar', 'permen'), 'kasir', 'CU', -10, 2, 36, {push: 1.08})]},
  {name: 'permen', why: 'insert on the two candies, then Pak Budi reacts on "Bukan"', keys: [
    K(R.permen, 'candy', 'CU', 0, 18, 34, {push: 1.1}),
    K(T('permen', 'Bukan'), 'warga', 'MCU', 18, 4, 40, {push: 1.05})]},
  {name: 'antre', why: 'row of three, same pose, then the ojol loses patience', keys: [
    K(R.antre, ['warga', 'ojol', 'pengawas'], 'MS', 10, 6, 42, {push: 1.04}),
    K(T('antre', 'gelisah'), 'ojol', 'CU', 12, 4, 38, {push: 1.07})]},
  {name: 'mikir', why: 'Pak Budi talks himself into it', keys: [
    K(R.mikir, 'warga', 'MCU', 14, 4, 40, {push: 1.05}),
    K(T('mikir', 'cuma'), 'warga', 'CU', 10, 3, 36, {push: 1.08})]},
  {name: 'laci1', why: 'DARK: inside the drawer; slow crane to the empty 200 slot on "kolom"', keys: [
    K(R.laci1, 'chWide', 'WS', 0, 14, 44, {push: 1.05, occOK: true}),
    K(T('laci1', 'kolom'), 'chSlot', 'CU', 12, 22, 34, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.1, occOK: true})]},
  {name: 'laci2', why: 'DARK: glowing candy jar, then the drawer opens its eyes', keys: [
    K(R.laci2, 'chJar', 'MS', -22, 8, 40, {push: 1.06, occOK: true}),
    K(T('laci2', 'penuh'), 'chEyes', 'CU', 0, 4, 38, {move: 'pan', lead: 0.2, dur: 0.5, push: 1.08, occOK: true})]},
  {name: 'nah', why: 'back in the shop, whip-in on Pak Budi: the turn', keys: [K(R.nah, 'warga', 'CU', 10, 3, 36, {push: 1.1, settle: [0.12, 0.25]})]},
  {name: 'uu1', why: 'law document: wide, then CU on "rupiah", then back to Pak Budi pointing', keys: [
    K(R.uu1, ['doc', 'warga'], 'MS', 8, 4, 42, {push: 1.03}),
    K(T('uu1', 'rupiah'), 'doc', 'CU', 0, 4, 34, {push: 1.08}),
    K(T('uu1', 'transaksi'), 'warga', 'MCU', 14, 3, 40, {push: 1.05})]},
  {name: 'uu2', why: 'document CU, no cut: the claim', keys: [K(R.uu2, 'doc', 'CU', 0, 3, 32, {push: 1.08})]},
  {name: 'uu3', why: 'ECU on the stamp WAJIB RUPIAH', keys: [K(R.uu3, 'doc', 'ECU', 0, 2, 30, {ecu: true, push: 1.1})]},
  {name: 'denda1', why: 'manager smug, cut to the cashier slumping on "kurungan", then the 200 board on "denda"', keys: [
    K(R.denda1, 'pengawas', 'MCU', -14, 3, 40, {push: 1.04}),
    K(T('denda1', 'kurungan'), 'kasir', 'MCU', 10, 4, 40, {push: 1.05}),
    K(T('denda1', 'denda'), 'amtA', 'CU', 0, 4, 32, {push: 1.08})]},
  {name: 'denda2', why: 'the two numbers side by side; push to the big one on "juta"', keys: [
    K(R.denda2, 'amtAB', 'MS', 0, 4, 38, {push: 1.04}),
    K(T('denda2', 'juta'), 'amtB', 'CU', 0, 4, 32, {push: 1.12})]},
  {name: 'kenapa', why: 'Pak Budi asks the viewer', keys: [K(R.kenapa, 'warga', 'MCU', 12, 3, 40, {push: 1.06})]},
  {name: 'sama', why: 'row nodding, then the manager on "Cuma"', keys: [
    K(R.sama, ['warga', 'ojol', 'pengawas'], 'MS', -10, 6, 42, {push: 1.04}),
    K(T('sama', 'Cuma'), 'pengawas', 'CU', -8, 3, 38, {push: 1.07})]},
  {name: 'seribu', why: 'wider and wider: a shop full of customers, then the candy jar', keys: [
    K(R.seribu, ['warga', 'ojol', 'pengawas', 'kasir'], 'FS', 0, 12, 46, {push: 1.03}),
    K(T('seribu', 'seribu', 2), 'jar', 'CU', 14, 10, 36, {move: 'dolly', lead: 0.3, dur: 0.7, push: 1.1})]},
  {name: 'besok', why: 'next day, same place: two-shot', keys: [K(R.besok, ['warga', 'kasir'], 'MS', -14, 6, 42, {push: 1.04})]},
  {name: 'tawar2', why: 'same offer, cut to Pak Budi on "Pak"', keys: [
    K(R.tawar2, 'kasir', 'MCU', -16, 3, 40, {push: 1.05}),
    K(T('tawar2', 'Pak'), 'warga', 'MCU', 16, 3, 40, {push: 1.04})]},
  {name: 'uangnya', why: 'Pak Budi politely refuses; cut to the cashier on "Mbak"', keys: [
    K(R.uangnya, 'warga', 'MCU', 14, 3, 40, {push: 1.06}),
    K(T('uangnya', 'Mbak'), 'kasir', 'CU', -10, 4, 36, {push: 1.08})]},
  {name: 'laci3', why: 'she opens the counter drawer; coins are there', keys: [
    K(R.laci3, ['kasir', 'drawer'], 'MS', -6, 14, 42, {push: 1.03}),
    K(T('laci3', 'laci'), 'drawer', 'CU', 0, 38, 34, {push: 1.1}),
    K(T('laci3', 'ada'), 'kasir', 'CU', -10, 3, 36, {push: 1.06})]},
  {name: 'lapor', why: 'Pak Budi to the viewer, friendly', keys: [
    K(R.lapor, 'warga', 'MCU', 12, 3, 40, {push: 1.05}),
    K(T('lapor', 'melaporkannya'), 'warga', 'CU', 8, 3, 36, {push: 1.08})]},
  {name: 'akhir', why: 'manager dead-pan at the viewer holding the jar, a coin on top; last push', keys: [
    K(R.akhir, 'pengawas', 'MCU', 0, 3, 38, {push: 1.04}),
    K(T('akhir', 'tetap'), 'pengawas', 'CU', 0, 2, 34, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
