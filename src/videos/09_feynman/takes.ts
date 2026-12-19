// CAMERA - "Feynman and the ice water": one continuous take in the hearing room; close-ups on the props as they are named.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O} from '../../engine/kits/london/london';
export const PROPS: Props = {
  topcard: [[O.hearing, 3.1, -1.2], [1.5, 0.5, 0.1]], ringspot: [[O.hearing - 0.35, 1.2, -1.5], [0.6, 0.6, 0.3]], glassspot: [[O.hearing + 0.9, 1.4, -1.5], [0.75, 0.8, 0.35]], dropspot: [[O.hearing + 0.3, 1.4, -1.5], [1.25, 0.75, 0.35]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'date', why: 'one hearing room: the table, then close-ups of the O-ring, clamp and ice water', keys: [
    K(R.date, ['feynman', 'prop:topcard'], 'MS', -8, 5, 42, {push: 1.03}),
    K(R.hearing, ['feynman', 'prop:topcard'], 'MS', 8, 5, 42, {move: 'arc', lead: 0.2, dur: 0.9}),
    K(R.feynman, 'feynman', 'MCU', -6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(R.holds, 'prop:ringspot', 'MS', 0, 14, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03}),
    K(R.glass, 'prop:glassspot', 'MS', -8, 14, 38, {move: 'dolly', lead: 0.15, dur: 0.6}),
    K(R.squeeze, 'prop:ringspot', 'MCU', 0, 14, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(R.drop, 'prop:dropspot', 'MS', 0, 14, 38, {move: 'dolly', lead: 0.15, dur: 0.6}),
    K(R.spring, 'prop:glassspot', 'MCU', 0, 14, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(R.cold, ['feynman', 'prop:topcard'], 'MS', -8, 5, 42, {move: 'arc', lead: 0.2, dur: 0.9}),
    K(R.found, ['mem1', 'feynman', 'prop:topcard'], 'MS', 8, 5, 44, {push: 1.03})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
