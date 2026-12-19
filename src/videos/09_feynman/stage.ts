// STAGE - "Feynman and the ice water" (1986): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, HEAR, type LondonFx} from '../../engine/kits/london/london';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LondonFx};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], o: V3 = [O.hearing, 0, 0];
  const fx: LondonFx = {scene: 'hearing', cards: []};
  const card = (t: string, a: number, b: number, x: number, y: number, z: number, wd: number, h: number) => { if (f >= a && f < b) fx.cards!.push({t, k: k01(f, a, b > a + 10 ? a + 10 : b), x, y, z, w: wd, h}); };
  // the clamp + O-ring rig: squeeze on the table, carried to the glass, let go, the rubber slowly springs back
  const sqz = k01(f, w('squeeze', 'squeezed'), w('squeeze', 'squeezed') + 22), dropK = k01(f, F(R.drop), w('drop', 'in') + 4), rel = k01(f, w('drop', 'let'), w('drop', 'let') + 10);
  const spr = ease(k01(f, F(R.spring) + 6, F(R.cold) - 8));
  const clamp = f < F(R.drop) ? sqz : f < F(R.spring) ? 1 - rel : 0;
  const sy = f < F(R.spring) ? 1 - 0.55 * Math.max(sqz, dropK > 0 ? 1 : 0) : 0.45 + 0.55 * spr;
  fx.rig = {x: 1.25 * ease(dropK), y: 0.45 * Math.sin(Math.PI * dropK) + 0.05 * dropK, clamp, sy};
  const seats = HEAR.seats;
  P.push({who: 'mem1', p: add(o, seats[0]), sit: true, ...seq(f, [[0, 'idle', 'neutral'], [F(R.holds), 'think', 'neutral'], [F(R.found) - 2, 'present', 'neutral']]), gaze: 'cam'});
  P.push({who: 'mem2', p: add(o, seats[1]), sit: true, ...seq(f, [[0, 'idle', 'neutral'], [F(R.squeeze), 'think', 'surprised'], [F(R.cold), 'idle', 'worried']]), gaze: 'cam'});
  P.push({who: 'feynman', p: add(o, seats[2]), sit: true, ...seq(f, [[0, 'idle', 'neutral'], [F(R.feynman), 'present', 'happy'], [F(R.holds), 'point', 'happy'], [F(R.squeeze), 'present', 'proud'], [F(R.spring), 'point', 'proud'], [F(R.cold), 'talk', 'neutral']]), gaze: 'cam'});
  P.push({who: 'mem3', p: add(o, seats[3]), sit: true, ...seq(f, [[0, 'idle', 'neutral'], [F(R.squeeze), 'think', 'surprised'], [F(R.cold), 'idle', 'worried']]), gaze: 'cam'});
  card('FEBRUARY 11|1986', 3, F(R.hearing), 0, 3.1, -1.2, 2.8, 1.2);
  card('CHALLENGER|HEARING', F(R.hearing), F(R.feynman), 0, 3.1, -1.2, 3.2, 1.2);
  card('RICHARD FEYNMAN|PHYSICIST', F(R.feynman), F(R.holds), 0, 3.1, -1.2, 3.8, 1.2);
  card('O-RING', w('holds', 'O-ring') - 4, F(R.squeeze), -0.9, 2.4, -1.0, 1.0, 0.42); card('CLAMP', F(R.clamp), F(R.squeeze), 0.1, 2.4, -1.0, 1.0, 0.42); card('ICE WATER', w('glass', 'ice') - 2, F(R.squeeze), 1.2, 2.4, -1.0, 1.4, 0.42);
  card('@cold', F(R.cold) + 4, F(R.found), 0, 3.1, -1.2, 2.8, 1.05);
  card('FAILED|O-RING SEAL', w('found', 'failed') - 2, 99999, 0, 3.1, -1.2, 3.0, 1.2);
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
