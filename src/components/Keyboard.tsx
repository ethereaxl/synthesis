import { synth } from '../audio';

const NOTES = Array.from({ length: 24 }, (_, i) => 48 + i);
const NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

export function Keyboard() {
  return (
    <div data-testid="keyboard" style={{ display: 'flex', gap: 4, marginTop: 16 }}>
      {NOTES.map((n) => (
        <button
          key={n}
          onPointerDown={() => synth.noteOn(n)}
          style={{
            width: 32,
            height: 120,
            background: n % 12 === 1 || n % 12 === 3 || n % 12 === 6 || n % 12 === 8 || n % 12 === 10 ? '#222' : '#fff',
            color: n % 12 === 1 || n % 12 === 3 || n % 12 === 6 || n % 12 === 8 || n % 12 === 10 ? '#fff' : '#000',
            border: '1px solid #888',
            borderRadius: 4
          }}
        >
          {NAMES[n % 12]}
        </button>
      ))}
    </div>
  );
}