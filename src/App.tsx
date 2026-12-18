import { Keyboard } from './components/Keyboard';
import { Controls } from './components/Controls';

export default function App() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1 style={{ marginBottom: 4, letterSpacing: 2 }}>SYNTHESIS</h1>
      <p style={{ marginTop: 0, fontSize: 14, color: '#555' }}>
        Мельников Н. БФМО-01-26
      </p>
      <Controls />
      <Keyboard />
    </main>
  );
}