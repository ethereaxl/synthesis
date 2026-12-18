import { describe, it, expect } from 'vitest';
import { clamp, DEFAULT_ENVELOPE } from '../../src/audio/envelope';

describe('clamp', () => {
  it('clamps low', () => expect(clamp(-1)).toBe(0));
  it('clamps high', () => expect(clamp(2)).toBe(1));
  it('keeps mid', () => expect(clamp(0.5)).toBe(0.5));
});

describe('DEFAULT_ENVELOPE', () => {
  it('has sane defaults', () => {
    expect(DEFAULT_ENVELOPE.attack).toBeGreaterThan(0);
    expect(DEFAULT_ENVELOPE.sustain).toBeLessThanOrEqual(1);
  });
});