// 02_kembalian_permen solids for the checkers: shop shell, counter, shelves. Format x0,x1,y0,y1,z0,z1,name. The drawer chamber (x ~ 30) is its own closed box.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-4.2, -4.0, 0, 3.2, -6, 4, 'wall L'], [4.0, 4.2, 0, 3.2, -6, 4, 'wall R'], [-4.2, 4.2, 0, 3.2, -5.2, -5.0, 'wall back'],
  [-1.0, 1.6, 0, 0.62, -1.7, -1.1, 'counter'],
  [-3.6, -0.6, 0, 1.7, -4.9, -4.5, 'shelf back L'], [0.6, 3.6, 0, 1.7, -4.9, -4.5, 'shelf back R'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0 || b[6].startsWith('shelf'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
