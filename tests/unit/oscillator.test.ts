import { describe, it, expect } from 'vitest';
import { midiToFreq, isValidWaveform } from '../../src/audio/oscillator';

describe('midiToFreq', () => {
  it('A4 (69) = 440 Hz', () => expect(midiToFreq(69)).toBeCloseTo(440));
  it('A3 (57) = 220 Hz', () => expect(midiToFreq(57)).toBeCloseTo(220));
  it('C4 (60) ~ 261.63 Hz', () => expect(midiToFreq(60)).toBeCloseTo(261.63, 1));
});

describe('isValidWaveform', () => {
  it('accepts sine', () => expect(isValidWaveform('sine')).toBe(true));
  it('rejects noise', () => expect(isValidWaveform('noise')).toBe(false));
});