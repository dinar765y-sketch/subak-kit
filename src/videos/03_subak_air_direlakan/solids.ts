// 03_subak solids: terraced hill + temple (camera must not enter). Plots are flat (people walk on the bunds).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-8, 8, 0, 0.5, -9.4, -7.8, 'hill 0'], [-8, 8, 0, 1.0, -11.0, -9.4, 'hill 1'], [-8, 8, 0, 1.5, -12.6, -11.0, 'hill 2'], [-8, 8, 0, 2.0, -14.2, -12.6, 'hill 3'], [-8, 8, 0, 2.5, -15.8, -14.2, 'hill 4'],
  [2.6, 4.6, 2.5, 4.9, -15.9, -13.9, 'pura'],
];
export const LOGIC_SOLIDS: Box[] = [[2.6, 4.6, 2.5, 4.9, -15.9, -13.9, 'pura']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'hulu12~', kind: 'CAMFACE', why: '1 frame (f75) mid-dolly weir->channel, camera passes 0.44m from hilir head; transition frame, verified in paket gates.txt 2026-12-10'},
  {key: 'hama0', kind: 'CROP', why: '1 frame (f244) dissolve into liang cutaway, hulu cheek exits frame left; transition frame, verified in paket gates.txt 2026-12-10'},
];
