// ENGINE kit "minimarket" (v3, modern Indonesia): bright convenience-store interior, counter + register display, candy jar, cash-drawer chamber
// (dark "inside the machine" scene with eyes), legal document with stamp, amount boards. Flat toon materials + canvas textures, same style as kits/grocery.
// Coordinates: floor y=0, camera looks toward -z, back wall z=-5, counter z=-1.4, drawer chamber is a separate closed box around x=30.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import type {V3} from '../../core/clock';

export const CH: V3 = [30, 0, 0];                        // centre of the cash-drawer chamber
export type MiniProps = {
  disp: 'off' | 'belanja' | 'bayar' | 'kembali';          // register display text
  jar: V3; jarFill: number;                              // candy jar position (on counter) and fill 0..1
  candy: V3 | null; coin: V3 | null;                     // two loose candies / one coin floating in a cartoon insert
  doc: V3 | null; stamp: number;                         // legal document centre + stamp pop 0..1
  amtA: V3 | null; amtB: V3 | null; amtPop: number;      // "Rp 200" and "Rp 200 JUTA" boards, pop 0..1
  drawer: number; drawerCoins: boolean;                  // counter drawer open 0..1 and whether coins show in it
  eyes: number;                                          // chamber drawer eyes: 0 closed .. 1 wide open
};
export const NO_PROPS: MiniProps = {disp: 'off', jar: [-0.55, 0.655, -1.45], jarFill: 1, candy: null, coin: null, doc: null, stamp: 0, amtA: null, amtB: null, amtPop: 0, drawer: 0, drawerCoins: false, eyes: 0};

const SS = 3;   // in-world text/graphics supersampling (workflow point 19: HD graphics, no blur)
const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep?: [number, number]) => {
  const c = document.createElement('canvas'); c.width = w * SS; c.height = h * SS; const g = c.getContext('2d')!; g.scale(SS, SS); draw(g);   // drawn at 3x so close-ups of boards/screens stay sharp at 1080p
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t;
};
const label = (g: CanvasRenderingContext2D, lines: [string, number, string][], w: number, h: number) => {
  g.textAlign = 'center'; g.textBaseline = 'middle'; const tot = lines.reduce((a, l) => a + l[1] * 1.15, 0); let y = (h - tot) / 2;
  for (const [t, s, col] of lines) { y += s * 0.575; g.font = `${s}px ${FONT}`; g.fillStyle = col; g.fillText(t, w / 2, y); y += s * 0.575; }
};
const toon = (c: string, o: any = {}) => lookToon({color: c, ...o});

export const useMini = () => useMemo(() => {
  const screen = (lines: [string, number, string][]) => new THREE.MeshBasicMaterial({map: cv(512, 320, (g) => { g.fillStyle = '#1f2f5a'; g.fillRect(0, 0, 512, 320); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, 498, 306); label(g, lines, 512, 320); })});
  const Y = '#f7d046';
  const disp = {
    off: screen([['Rp', 60, Y], ['0', 120, Y]]), belanja: screen([['TOTAL', 56, Y], ['9.800', 130, Y]]),
    bayar: screen([['BAYAR', 56, Y], ['10.000', 120, Y]]), kembali: screen([['KEMBALI', 56, Y], ['200', 140, Y]]),
  };
  const doc = new THREE.MeshBasicMaterial({map: cv(512, 700, (g) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 512, 700); g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, 500, 688);
    g.fillStyle = '#2a5f9a'; g.fillRect(40, 50, 432, 14);
    label(g, [['UNDANG-UNDANG', 44, INK], ['MATA UANG', 70, INK]], 512, 260);
    for (let i = 0; i < 6; i++) { g.fillStyle = '#2a5f9a'; g.fillRect(50, 300 + i * 38, i % 3 === 2 ? 300 : 410, 10); }
    g.font = `34px ${FONT}`; g.fillStyle = INK; g.textAlign = 'center'; g.fillText('Pasal 21 ayat (1)', 256, 560);
  })});
  const stamp = new THREE.MeshBasicMaterial({map: cv(512, 220, (g) => { g.strokeStyle = '#c8432a'; g.lineWidth = 18; g.strokeRect(14, 14, 484, 192); label(g, [['WAJIB RUPIAH', 96, '#c8432a']], 512, 220); }), transparent: true});
  const board = (txt: string[], big: boolean) => new THREE.MeshBasicMaterial({map: cv(512, 320, (g) => { g.fillStyle = '#1f2f5a'; g.fillRect(0, 0, 512, 320); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, 498, 306);
    label(g, txt.map((t) => [t, big ? 110 : 120, Y] as [string, number, string]), 512, 320); })});
  const sign = new THREE.MeshBasicMaterial({map: cv(1024, 160, (g) => { g.fillStyle = '#d0332f'; g.fillRect(0, 0, 1024, 160); g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, 1012, 148); label(g, [['MINIMARKET', 110, '#ffffff']], 1024, 160); })});
  const plate = (t: string) => new THREE.MeshBasicMaterial({map: cv(256, 128, (g) => { g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, 256, 128); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120); label(g, [[t, 64, INK]], 256, 128); })});
  const candyCols = ['#e0627a', '#f2b234', '#2f9a8c', '#d0532f', '#5b7fb5'];
  return {
    disp, doc, stamp, sign, amtA: board(['Rp 200'], false), amtB: board(['Rp 200', 'JUTA'], true),
    plates: ['1.000', '500', '200', '100'].map(plate),
    floor: toon('#ffffff', {map: cv(256, 256, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? '#bfe3dc' : '#f4ead6'; g.fillRect(x * 128, y * 128, 128, 128); } }, [8, 11])}),
    wall: toon('#f4efe2'), band: toon('#2f9a8c'), red: toon('#d0532f'), wood: toon('#b88455'), shelf: toon('#d8d2c2'), dark: toon('#3a3d4a'), steel: toon('#9aa3ad'),
    glass: toon('#dff3f5', {transparent: true, opacity: 0.4}), lid: toon('#d0532f'), gold: toon('#f2b234'), paper: toon('#ffffff'),
    candy: candyCols.map((c) => toon(c)), candyGlow: candyCols.map((c) => toon(c, {emissive: c, emissiveIntensity: 0.55})),
    prod: ['#e0627a', '#f2b234', '#2f9a8c', '#d0532f', '#5b7fb5', '#8f6aa8', '#f4ead6'].map((c) => toon(c)),
    chamber: toon('#4a3626'), chamberFloor: toon('#33261b'), eyeW: new THREE.MeshBasicMaterial({color: '#ffffff'}), eyeP: new THREE.MeshBasicMaterial({color: INK}),
    dust: new THREE.MeshBasicMaterial({color: '#e8d6a8', transparent: true, opacity: 0.7}),
  };
}, []);
export type Mini = ReturnType<typeof useMini>;

const Bx: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], sh = true}) => (
  <mesh material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow><boxGeometry args={[1, 1, 1]} /></mesh>);
const Cy: React.FC<{m: THREE.Material; p: V3; r: number; h: number; sh?: boolean}> = ({m, p, r, h, sh = true}) => (
  <mesh material={m} position={p} castShadow={sh} receiveShadow><cylinderGeometry args={[r, r, h, 20]} /></mesh>);
const Sp: React.FC<{m: THREE.Material; p: V3; r: number}> = ({m, p, r}) => (<mesh material={m} position={p} castShadow><sphereGeometry args={[r, 12, 9]} /></mesh>);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3}> = ({m, p, s, r = [0, 0, 0]}) => (<mesh material={m} position={p} rotation={r}><planeGeometry args={s} /></mesh>);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** candies inside a jar of radius r / height h, `fill` 0..1 */
const Candies: React.FC<{c: V3; r: number; h: number; fill: number; mats: THREE.Material[]; seed?: number}> = ({c, r, h, fill, mats, seed = 0}) => {
  const n = Math.round(16 * fill), out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i + 40 + seed)) * r * 0.72, y = (Math.floor(i / 5) / 3.2) * h * 0.8 + r * 0.3;
    out.push(<Sp key={i} m={mats[i % mats.length]} p={[c[0] + Math.cos(a) * d, c[1] + y, c[2] + Math.sin(a) * d]} r={r * 0.25} />); }
  return <>{out}</>;
};
export const Jar: React.FC<{m: Mini; p: V3; k?: number; fill: number; glow?: boolean}> = ({m, p, k = 1, fill, glow}) => {
  const r = 0.13 * k, h = 0.32 * k;
  return (<group>
    <Cy m={m.glass} p={[p[0], p[1] + h / 2, p[2]]} r={r} h={h} sh={false} />
    <Cy m={m.lid} p={[p[0], p[1] + h + 0.02 * k, p[2]]} r={r * 1.05} h={0.04 * k} />
    <Candies c={p} r={r} h={h} fill={fill} mats={glow ? m.candyGlow : m.candy} />
  </group>);
};

const Shelves: React.FC<{m: Mini}> = ({m}) => {
  const items: React.ReactNode[] = []; let n = 0;
  const unit = (cx: number, z: number, w: number, side: 0 | 1) => {
    items.push(<Bx key={'u' + n++} m={m.shelf} p={[cx, 0.85, z]} s={side ? [0.5, 1.7, w] : [w, 1.7, 0.5]} />);
    for (const y of [0.4, 0.8, 1.2, 1.6]) {
      const cols = Math.floor(w / 0.2);
      for (let i = 0; i < cols; i++) { const o = -w / 2 + 0.1 + i * 0.2, hh = 0.14 + rnd(n + i) * 0.1, mm = m.prod[Math.floor(rnd(n * 7 + i) * m.prod.length)];
        items.push(<Bx key={'p' + n++} m={mm} p={side ? [cx + 0.3, y + hh / 2, z + o] : [cx + o, y + hh / 2, z + 0.3]} s={[0.14, hh, 0.14]} sh={false} />); }
    }
  };
  unit(-2.1, -4.65, 3.0, 0); unit(2.1, -4.65, 3.0, 0);
  return <>{items}</>;
};

export const Shop: React.FC<{m: Mini; f: number; p: MiniProps}> = ({m, p}) => (<group>
  <mesh material={m.floor} position={[0, 0, -0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[8.4, 11]} /></mesh>
  <Bx m={m.wall} p={[0, 1.6, -5.1]} s={[8.4, 3.2, 0.2]} /><Bx m={m.wall} p={[-4.1, 1.6, -0.5]} s={[0.2, 3.2, 11]} /><Bx m={m.wall} p={[4.1, 1.6, -0.5]} s={[0.2, 3.2, 11]} />
  <Bx m={m.band} p={[0, 2.5, -4.98]} s={[8.4, 0.7, 0.06]} sh={false} /><Pl m={m.sign} p={[0, 2.5, -4.93]} s={[3.2, 0.5]} />
  <Shelves m={m} />
  {/* counter */}
  <Bx m={m.red} p={[0.3, 0.31, -1.4]} s={[2.6, 0.62, 0.6]} /><Bx m={m.wood} p={[0.3, 0.635, -1.4]} s={[2.7, 0.04, 0.7]} />
  {/* register + display */}
  <Bx m={m.dark} p={[0.75, 0.72, -1.55]} s={[0.5, 0.18, 0.35]} />
  <Pl m={m.disp[p.disp]} p={[0.75, 0.93, -1.46]} s={[0.46, 0.29]} r={[-0.3, 0, 0]} />
  {/* counter drawer */}
  <Bx m={m.steel} p={[0.75, 0.5, -1.12 + 0.3 * p.drawer]} s={[0.7, 0.09, 0.4]} />
  {p.drawerCoins && p.drawer > 0.3 && [-0.2, 0, 0.2].map((x, i) => <Cy key={i} m={m.gold} p={[0.75 + x, 0.57, -1.0 + 0.3 * p.drawer]} r={0.05} h={0.015} />)}
  {/* candy jar + loose candy / coin inserts */}
  <Jar m={m} p={p.jar} fill={p.jarFill} />
  {p.candy && <><Sp m={m.candy[0]} p={[p.candy[0] - 0.07, p.candy[1], p.candy[2]]} r={0.05} /><Sp m={m.candy[4]} p={[p.candy[0] + 0.07, p.candy[1], p.candy[2]]} r={0.05} /></>}
  {p.coin && <Cy m={m.gold} p={p.coin} r={0.07} h={0.02} />}
  {/* inserts: document + stamp, amount boards */}
  {p.doc && <group><Pl m={m.doc} p={p.doc} s={[0.85, 1.16]} /><group position={[p.doc[0], p.doc[1] - 0.1, p.doc[2] + 0.01]} scale={Math.max(0.001, p.stamp)}><Pl m={m.stamp} p={[0, 0, 0]} s={[0.7, 0.3]} /></group></group>}
  {p.amtA && <group position={p.amtA} scale={Math.max(0.001, p.amtPop)}><Pl m={m.amtA} p={[0, 0, 0]} s={[0.6, 0.38]} /></group>}
  {p.amtB && <group position={p.amtB} scale={Math.max(0.001, p.amtPop)}><Pl m={m.amtB} p={[0, 0, 0]} s={[0.95, 0.6]} /></group>}
</group>);

/** the cash drawer seen from inside: a giant coin tray with 4 compartments (the 200 one empty), a glowing candy jar, a drawer with eyes, dust */
export const Chamber: React.FC<{m: Mini; f: number; p: MiniProps}> = ({m, f, p}) => {
  const [cx, , cz] = CH, dust: React.ReactNode[] = [];
  for (let i = 0; i < 36; i++) dust.push(<Sp key={i} m={m.dust} r={0.012 + rnd(i) * 0.012} p={[cx - 2.2 + rnd(i + 3) * 4.4 + Math.sin(f / 40 + i) * 0.08, 0.2 + ((rnd(i + 9) * 2.4 + f * 0.004 * (0.4 + rnd(i))) % 2.4), cz - 4 + rnd(i + 7) * 3.6]} />);
  const open = 0.25 + 0.75 * p.eyes;
  return (<group>
    <Bx m={m.chamberFloor} p={[cx, -0.05, cz - 2.5]} s={[6, 0.1, 6]} /><Bx m={m.chamber} p={[cx, 1.5, cz - 5.1]} s={[6, 3, 0.2]} />
    <Bx m={m.chamber} p={[cx - 3.1, 1.5, cz - 2.5]} s={[0.2, 3, 6]} /><Bx m={m.chamber} p={[cx + 3.1, 1.5, cz - 2.5]} s={[0.2, 3, 6]} />
    {/* tray: base + dividers */}
    <Bx m={m.steel} p={[cx - 0.8, 0.12, cz - 2.6]} s={[3.2, 0.24, 1.5]} />
    {[-2.4, -1.6, -0.8, 0, 0.8].map((x, i) => <Bx key={i} m={m.dark} p={[cx + x - 0.8 + 0.0, 0.3, cz - 2.6]} s={[0.07, 0.2, 1.5]} />)}
    {[0, 1, 3].map((i) => <Cy key={i} m={m.gold} p={[cx - 2.0 + i * 0.8, 0.27, cz - 2.55]} r={0.22} h={0.2} />)}
    {m.plates.map((pl, i) => <Pl key={i} m={pl} p={[cx - 2.0 + i * 0.8, 0.5, cz - 1.82]} s={[0.55, 0.28]} />)}
    {/* the empty compartment gets a warm rim so the viewer sees it */}
    <Bx m={m.candyGlow[1]} p={[cx - 2.0 + 2 * 0.8, 0.245, cz - 1.86]} s={[0.7, 0.012, 0.012]} sh={false} />
    {/* glowing candy jar */}
    <Jar m={m} p={[cx + 1.9, 0, cz - 2.4]} k={3} fill={1} glow />
    {/* drawer with eyes */}
    <Bx m={m.steel} p={[cx - 0.8, 1.75, cz - 4.7]} s={[3.2, 1.3, 0.3]} />
    {[-0.55, 0.55].map((x, i) => <group key={i}><Sp m={m.eyeW} p={[cx - 0.8 + x, 1.85, cz - 4.5]} r={0.3} /><mesh material={m.eyeP} position={[cx - 0.8 + x + 0.06, 1.85 - 0.02, cz - 4.2]} scale={[1, open, 1]}><sphereGeometry args={[0.13, 12, 9]} /></mesh></group>)}
    {dust}
    <pointLight position={[cx - 0.5, 2.2, cz - 1.0]} intensity={5} distance={9} decay={1.5} color="#b8c6ff" />
    <pointLight position={[cx + 1.9, 1.4, cz - 1.6]} intensity={9} distance={7} decay={1.5} color="#ffcf6a" />
  </group>);
};
