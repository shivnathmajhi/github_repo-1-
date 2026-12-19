// SOUND EFFECTS - "Feynman and the ice water": each cue starts on the exact frame of its on-screen event.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(0.2, 'pop', 'the date card pops up', 0.24),
  cue(R.hearing + 0.05, 'pop', 'the CHALLENGER HEARING card pops up', 0.24),
  cue(R.feynman + 0.05, 'pop', 'the name card pops up', 0.24),
  cue(t('holds', 'O-ring') - 0.1, 'pop', 'the O-RING label pops up', 0.22),
  cue(R.clamp + 0.05, 'pop', 'the CLAMP label pops up', 0.22),
  cue(t('glass', 'ice') - 0.05, 'pop', 'the ICE WATER label pops up', 0.22),
  cue(t('squeeze', 'squeezed') + 0.1, 'tick', 'the clamp tightens on the rubber', 0.26),
  cue(R.drop + 0.1, 'whoosh_soft', 'the clamped ring is carried to the glass', 0.24),
  cue(t('drop', 'in') + 0.05, 'pop', 'the ring drops into the ice water', 0.26),
  cue(t('drop', 'let') + 0.05, 'tick', 'the clamp is released', 0.24),
  cue(R.cold + 0.3, 'pop', 'the cold-night card pops up', 0.24),
  cue(t('found', 'failed') - 0.05, 'stamp', 'the FAILED O-RING SEAL card slams up', 0.28),
];
