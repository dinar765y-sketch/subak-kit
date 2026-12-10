// ENGINE kit "subak" (v3.1): Bali rice-terrace field for stories about irrigation, pests and farming schedules.
// Layout (people stand at y=0 on the flat field): water channel along z at x~0 flowing toward the camera, 8 rice plots (4 left / 4 right),
// bamboo weir at the head (z=-7.2), terraced hill with a water temple behind (z < -8), palms, info boards (schedule / simulation / banner), stamp, pests.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import type {V3} from '../../core/clock';

/** plot states: 0 young green, 1 ripe yellow, 2 fallow (bare brown), 3 pale new shoots */
export type SubakProps = {
  plots: number[];                 // 8 plot states: [L1..L4, R1..R4], index 0 = nearest the weir (z -6.0) ... 3 = nearest the camera (z -0.9)
  pests: number;                   // 0..1 how many pests show
  flow: number; gate: number;      // water flow strength 0..1 and weir gate opening 0..1
  board: 'none' | 'jadwal' | 'sim' | 'rev'; boardPop: number; simLit: number;
  sign: boolean; stamp: number;    // "SUBAK" sign, "WARISAN DUNIA" stamp pop 0..1
  pestK: number;                   // pest size multiplier (bigger in wide shots so they read from far)
  eyes: number;                    // burrow scene (x=30): rat's glowing eyes opening 0..1
};
export const NO_SUBAK: SubakProps = {plots: [0, 0, 0, 0, 0, 0, 0, 0], pests: 0, flow: 1, gate: 1, board: 'none', boardPop: 0, simLit: 0, sign: false, stamp: 0, pestK: 1, eyes: 0};
export const PLOT_C: V3[] = [-2, -2, -2, -2, 2, 2, 2, 2].map((x, i) => [x, 0.04, -6.0 + (i % 4) * 1.7] as V3);   // plot centres (x, y, z)
export const BOARD_AT: V3 = [0, 1.25, -1.9];
export const LIANG: V3 = [30, 0, 0];   // centre of the dark burrow scene ("inside": where the pests come from)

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
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const useSubak = () => useMemo(() => {
  const crop = (base: string, row: string) => toon('#ffffff', {map: cv(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.fillStyle = row; for (let i = 0; i < 8; i++) g.fillRect(0, i * 32 + 10, 256, 12); }, [1, 1])});
  const water = cv(128, 256, (g) => { g.fillStyle = '#4aa8d8'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#8fd0f0'; for (let i = 0; i < 6; i++) g.fillRect(20 + (i % 2) * 50, i * 42, 28, 10); }, [1, 4]);
  const waterM = new THREE.MeshBasicMaterial({map: water});
  const plate = (lines: [string, number, string][], bg: string, w = 512, h = 360) => new THREE.MeshBasicMaterial({map: cv(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); label(g, lines, w, h); })});
  const cell = (c: string) => new THREE.MeshBasicMaterial({color: c});
  const sim = (lit: number) => new THREE.MeshBasicMaterial({map: cv(512, 400, (g) => {
    g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 512, 400); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, 498, 386);
    g.font = `34px ${FONT}`; g.fillStyle = INK; g.textAlign = 'center'; g.fillText('SIMULASI', 256, 50);
    g.fillStyle = '#e9dcc0'; g.fillRect(18, 18, 118, 26); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(18, 18, 118, 26); g.font = `15px ${FONT}`; g.fillStyle = INK; g.fillText('ILUSTRASI', 77, 32);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { const k = y * 6 + x; g.fillStyle = k % 3 === 0 ? '#e0c14a' : k % 3 === 1 ? '#5fbf3a' : '#8a6a3f'; if (lit > 0.5 && k % 6 < 3) g.fillStyle = '#5fbf3a'; g.fillRect(40 + x * 70, 90 + y * 70, 64, 64); }
    if (lit > 0.5) { g.strokeStyle = '#2f9a8c'; g.lineWidth = 12; g.strokeRect(34, 84, 440, 290); }
  })});
  return {
    waterTex: water, water: waterM,
    grass: toon('#6dbb48'), soil: toon('#8a6a3f'), hill: toon('#7fc455'), wall: toon('#a8824f'), stone: toon('#b9b2a2'), thatch: toon('#4a3a2a'), white: toon('#f4efe2'),
    bamboo: toon('#d8b25a'), trunk: toon('#8a5a32'), leaf: toon('#3f9a3a'), rat: toon('#7a5a40'), hopper: toon('#9bd04a'), eye: new THREE.MeshBasicMaterial({color: INK}),
    crop: [crop('#5fbf3a', '#3f9a2a'), crop('#e0c14a', '#c9a02a'), crop('#8a6a3f', '#745432'), crop('#a8d890', '#82bf68')],
    jadwal: plate([['JADWAL', 70, INK], ['TANAM', 70, INK]], '#d9c08a'),
    rev: plate([['REVOLUSI', 64, '#ffffff'], ['HIJAU', 90, '#ffffff']], '#2f9a4a'),
    sim0: sim(0), sim1: sim(1), subak: plate([['SUBAK', 120, '#ffffff']], '#2f6f9a', 512, 200),
    stamp: new THREE.MeshBasicMaterial({map: cv(640, 260, (g) => { g.strokeStyle = '#c8432a'; g.lineWidth = 18; g.strokeRect(14, 14, 612, 232); label(g, [['WARISAN', 80, '#c8432a'], ['DUNIA', 80, '#c8432a']], 640, 260); }), transparent: true}),
    cellG: cell('#5fbf3a'),
    liangWall: toon('#4a3626'), liangFloor: toon('#33261b'), root: toon('#6a4a2e'), glow: new THREE.MeshBasicMaterial({color: '#ffe27a'}), dust: new THREE.MeshBasicMaterial({color: '#e8d6a8', transparent: true, opacity: 0.7}),
    stalk: toon('#4aa84f'),
    poleng: toon('#ffffff', {map: cv(128, 128, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? '#ffffff' : '#241726'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 1])}),
    canangLeaf: toon('#6aa84f'), flowerA: toon('#e0627a'), flowerB: toon('#f2d046'), flowerC: toon('#ffffff'),
  };
}, []);
export type Subak = ReturnType<typeof useSubak>;

const Bx: React.FC<{m: THREE.Material; p: V3; s: V3; sh?: boolean}> = ({m, p, s, sh = true}) => (<mesh material={m} position={p} scale={s} castShadow={sh} receiveShadow><boxGeometry args={[1, 1, 1]} /></mesh>);
const Cy: React.FC<{m: THREE.Material; p: V3; r: number; h: number; seg?: number; rot?: number}> = ({m, p, r, h, seg = 12, rot = 0}) => (<mesh material={m} position={p} rotation={[0, rot, 0]} castShadow><cylinderGeometry args={[r * 0.35, r, h, seg]} /></mesh>);
const Sp: React.FC<{m: THREE.Material; p: V3; s: V3}> = ({m, p, s}) => (<mesh material={m} position={p} scale={s} castShadow><sphereGeometry args={[1, 10, 8]} /></mesh>);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number]}> = ({m, p, s}) => (<mesh material={m} position={p}><planeGeometry args={s} /></mesh>);

const Palm: React.FC<{m: Subak; p: V3}> = ({m, p}) => (<group>
  <mesh material={m.trunk} position={[p[0], 1.1, p[2]]} castShadow><cylinderGeometry args={[0.1, 0.16, 2.2, 8]} /></mesh>
  {[0, 1, 2, 3, 4].map((i) => <mesh key={i} material={m.leaf} position={[p[0] + Math.cos(i * 1.26) * 0.55, 2.3, p[2] + Math.sin(i * 1.26) * 0.55]} rotation={[Math.sin(i * 1.26) * 0.6, 0, -Math.cos(i * 1.26) * 0.6]} scale={[0.25, 0.05, 0.9]} castShadow><boxGeometry args={[1, 1, 1]} /></mesh>)}
</group>);

/** the water temple (meru): stone base + 3 stacked thatch roofs */
const Pura: React.FC<{m: Subak; p: V3}> = ({m, p}) => (<group>
  <Bx m={m.stone} p={[p[0], p[1] + 0.4, p[2]]} s={[2.0, 0.8, 2.0]} /><Bx m={m.white} p={[p[0], p[1] + 1.2, p[2]]} s={[1.2, 0.8, 1.2]} />
  {[0, 1, 2].map((i) => <Cy key={i} m={m.thatch} p={[p[0], p[1] + 1.8 + i * 0.55, p[2]]} r={1.0 - i * 0.22} h={0.45} seg={4} rot={Math.PI / 4} />)}
</group>);
/** kain poleng (black-and-white checked cloth) wrapped round the temple base + canang sari (small banana-leaf offering with flowers) */
const Poleng: React.FC<{m: Subak; p: V3}> = ({m, p}) => <Bx m={m.poleng} p={[p[0], p[1] + 0.2, p[2]]} s={[2.06, 0.34, 2.06]} sh={false} />;
const Canang: React.FC<{m: Subak; p: V3}> = ({m, p}) => (<group>
  <Bx m={m.canangLeaf} p={[p[0], p[1] + 0.02, p[2]]} s={[0.22, 0.04, 0.22]} sh={false} />
  <Sp m={m.flowerA} p={[p[0] - 0.05, p[1] + 0.07, p[2]]} s={[0.05, 0.04, 0.05]} /><Sp m={m.flowerB} p={[p[0] + 0.05, p[1] + 0.07, p[2] - 0.03]} s={[0.05, 0.04, 0.05]} /><Sp m={m.flowerC} p={[p[0], p[1] + 0.08, p[2] + 0.05]} s={[0.045, 0.04, 0.045]} />
</group>);

const Pests: React.FC<{m: Subak; f: number; n: number; K?: number}> = ({m, f, n, K = 1}) => {
  const out: React.ReactNode[] = [], count = Math.round(14 * n);
  for (let i = 0; i < count; i++) {
    const pc = PLOT_C[i % 8], bx = pc[0] + (rnd(i) - 0.5) * 1.7, bz = pc[2] + (rnd(i + 9) - 0.5) * 1.2;
    if (i % 2 === 0) out.push(<group key={i} position={[bx + Math.sin(f / 18 + i) * 0.12, 0.1 * K, bz]} scale={K}><Sp m={m.rat} p={[0, 0, 0]} s={[0.12, 0.09, 0.16]} /><Sp m={m.eye} p={[0.03, 0.04, 0.12]} s={[0.02, 0.02, 0.02]} /><Sp m={m.eye} p={[-0.03, 0.04, 0.12]} s={[0.02, 0.02, 0.02]} /></group>);
    else out.push(<group key={i} position={[bx + Math.cos(f / 9 + i) * 0.25, 0.35 + Math.sin(f / 7 + i) * 0.12, bz + Math.sin(f / 9 + i) * 0.25]} scale={K}><Sp m={m.hopper} p={[0, 0, 0]} s={[0.05, 0.04, 0.08]} /></group>);
  }
  return <>{out}</>;
};

export const Field: React.FC<{m: Subak; f: number; p: SubakProps}> = ({m, f, p}) => {
  m.waterTex.offset.y = -(f * 0.018 * (0.15 + 0.85 * p.flow)) % 1;
  const bp = Math.max(0.001, p.boardPop), board = p.board === 'jadwal' ? m.jadwal : p.board === 'rev' ? m.rev : p.board === 'sim' ? (p.simLit > 0.5 ? m.sim1 : m.sim0) : null;
  return (<group>
    <mesh material={m.grass} position={[0, 0, -6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 34]} /></mesh>
    <Bx m={m.soil} p={[0, 0.01, -3.5]} s={[8.6, 0.02, 7.6]} sh={false} />
    {/* channel + weir */}
    <mesh material={m.water} position={[0, 0.035, -3.4]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.7, 7.6]} /></mesh>
    {[-0.45, 0.45].map((x, i) => <Cy key={i} m={m.bamboo} p={[x, 0.55, -7.2]} r={0.07} h={1.1} />)}
    <Bx m={m.bamboo} p={[0, 0.25 + 0.7 * (1 - p.gate), -7.2]} s={[0.9, 0.12, 0.08]} />
    {/* plots */}
    {PLOT_C.map((c, i) => <mesh key={i} material={m.crop[p.plots[i] ?? 0]} position={[c[0], c[1], c[2]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.3, 1.5]} /></mesh>)}
    {/* terraced hill + temple + palms */}
    {[0, 1, 2, 3, 4].map((k) => <Bx key={k} m={k % 2 ? m.hill : m.wall} p={[0, 0.25 + k * 0.5, -8.6 - k * 1.6]} s={[16, 0.5 + k * 0.5, 1.6]} />)}
    {[0, 1, 2, 3, 4].map((k) => <Bx key={'t' + k} m={m.hill} p={[0, 0.5 + k * 0.5, -8.6 - k * 1.6 + 0.0]} s={[15.8, 0.04, 1.5]} sh={false} />)}
    <Pura m={m} p={[3.6, 2.5, -14.9]} /><Poleng m={m} p={[3.6, 2.5, -14.9]} />
    <Canang m={m} p={[3.2, 2.5, -13.55]} /><Canang m={m} p={[0.65, 0.02, -6.8]} /><Canang m={m} p={[-1.7, 0.02, -2.2]} />
    {[[-4.6, -2.4], [-5.2, -5.6], [4.8, -3.0], [5.4, -6.2], [-6.5, -1.0], [6.4, 0.0]].map((c, i) => <Palm key={i} m={m} p={[c[0], 0, c[1]]} />)}
    {p.sign && <Pl m={m.subak} p={[-2.6, 1.6, -4.2]} s={[1.6, 0.64]} />}
    {board && <group position={BOARD_AT} scale={bp}><Pl m={board} p={[0, 0, 0]} s={[1.5, p.board === 'sim' ? 1.2 : 1.05]} /></group>}
    {p.stamp > 0 && <group position={[0, 1.3, -1.4]} scale={Math.max(0.001, p.stamp)}><Pl m={m.stamp} p={[0, 0, 0]} s={[1.3, 0.53]} /></group>}
    <Pests m={m} f={f} n={p.pests} K={p.pestK} />
  </group>);
};

/** DARK "inside" scene (reference: the secret mechanism seen from inside): a burrow with a giant rat (glowing eyes) coming toward a rice stalk with a planthopper */
export const Liang: React.FC<{m: Subak; f: number; p: SubakProps}> = ({m, f, p}) => {
  const [cx, , cz] = LIANG, open = 0.15 + 0.85 * p.eyes, dust: React.ReactNode[] = [];
  for (let i = 0; i < 30; i++) dust.push(<Sp key={i} m={m.dust} s={[0.014 + rnd(i) * 0.012, 0.014 + rnd(i) * 0.012, 0.014 + rnd(i) * 0.012]} p={[cx - 2 + rnd(i + 3) * 4 + Math.sin(f / 40 + i) * 0.08, 0.15 + ((rnd(i + 9) * 2 + f * 0.004 * (0.4 + rnd(i))) % 2.0), cz - 4 + rnd(i + 7) * 3.4]} />);
  const wob = Math.sin(f / 20) * 0.03;
  return (<group>
    <Bx m={m.liangFloor} p={[cx, -0.05, cz - 2.5]} s={[6, 0.1, 6]} /><Bx m={m.liangWall} p={[cx, 1.5, cz - 5.1]} s={[6, 3, 0.2]} />
    <Bx m={m.liangWall} p={[cx - 3.1, 1.5, cz - 2.5]} s={[0.2, 3, 6]} /><Bx m={m.liangWall} p={[cx + 3.1, 1.5, cz - 2.5]} s={[0.2, 3, 6]} /><Bx m={m.liangWall} p={[cx, 3.1, cz - 2.5]} s={[6, 0.2, 6]} />
    {[-2, -0.9, 0.4, 1.7, 2.5].map((x, i) => <Bx key={i} m={m.root} p={[cx + x, 2.6 - (i % 2) * 0.25, cz - 3.6 + (i % 3) * 0.7]} s={[0.07, 0.9 + (i % 2) * 0.4, 0.07]} sh={false} />)}
    {/* the rat, big and low, looking at the camera */}
    <group position={[cx - 0.4, 0.42 + wob, cz - 2.6]}>
      <Sp m={m.rat} p={[0, 0, 0]} s={[0.7, 0.42, 0.95]} /><Sp m={m.rat} p={[0, 0.08, 0.7]} s={[0.36, 0.3, 0.36]} />
      <Sp m={m.rat} p={[-0.2, 0.34, 0.66]} s={[0.12, 0.14, 0.05]} /><Sp m={m.rat} p={[0.2, 0.34, 0.66]} s={[0.12, 0.14, 0.05]} />
      <Sp m={m.glow} p={[-0.13, 0.16, 0.99]} s={[0.085, 0.085 * open, 0.05]} /><Sp m={m.glow} p={[0.13, 0.16, 0.99]} s={[0.085, 0.085 * open, 0.05]} />
      <Sp m={m.eye} p={[-0.13, 0.16, 1.03]} s={[0.035, 0.035 * open, 0.02]} /><Sp m={m.eye} p={[0.13, 0.16, 1.03]} s={[0.035, 0.035 * open, 0.02]} />
      <Sp m={m.eye} p={[0, 0.02, 1.05]} s={[0.05, 0.04, 0.04]} />
      <Cy m={m.rat} p={[0, 0.0, -0.95]} r={0.04} h={0.9} rot={0} />
    </group>
    {/* stalk + planthopper (right) */}
    <Cy m={m.stalk} p={[cx + 1.7, 0.6, cz - 2.2]} r={0.05} h={1.2} /><Cy m={m.stalk} p={[cx + 1.35, 0.5, cz - 2.0]} r={0.04} h={1.0} />
    <Sp m={m.hopper} p={[cx + 1.7, 0.9 + Math.sin(f / 9) * 0.03, cz - 2.0]} s={[0.12, 0.09, 0.2]} /><Sp m={m.glow} p={[cx + 1.7, 0.95, cz - 1.85]} s={[0.025, 0.025, 0.025]} />
    {dust}
    <pointLight position={[cx - 0.4, 1.4, cz - 0.6]} intensity={7} distance={7} decay={1.5} color="#ffcf6a" />
    <pointLight position={[cx + 1.0, 2.2, cz - 4.0]} intensity={3} distance={6} decay={1.5} color="#b8c6ff" />
  </group>);
};
