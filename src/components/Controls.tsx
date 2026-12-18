import { useState } from 'react';
import { synth } from '../audio';
import type { Waveform } from '../audio';

const WAVES: Waveform[] = ['sine', 'square', 'sawtooth', 'triangle'];

export function Controls() {
  const [wave, setWave] = useState<Waveform>('sine');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <label>
        Wave:{' '}
        <select
          value={wave}
          onChange={(e) => {
            const w = e.target.value as Waveform;
            setWave(w);
            synth.waveform = w;
          }}
        >
          {WAVES.map((w) => <option key={w} value={w}>{w}</option>)}
        </select>
      </label>
    </div>
  );
}