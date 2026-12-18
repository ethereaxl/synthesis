export interface EnvelopeParams {
  attack: number;
  decay: number;
  sustain: number;
  release: number;
}

export const DEFAULT_ENVELOPE: EnvelopeParams = {
  attack: 0.01,
  decay: 0.1,
  sustain: 0.7,
  release: 0.3
};

export function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}