// SCENES - the whole video happens in the hearing room (pure data; no engine imports that loop back to @story/look).
import {O, type Scene} from '../../engine/kits/london/london';
export const sceneOf = (_f: number): Scene => 'hearing';
export const lightAt = (_f: number): [number, number] => [O.hearing, 0];
