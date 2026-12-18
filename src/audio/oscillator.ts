export type Waveform = 'sine' | 'square' | 'sawtooth' | 'triangle';

export function midiToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12);
}

export function isValidWaveform(w: string): w is Waveform {
  return ['sine', 'square', 'sawtooth', 'triangle'].includes(w);
}