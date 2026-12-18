import { Keyboard } from './components/Keyboard';
import { Controls } from './components/Controls';

export default function App() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1>Web Synth</h1>
      <Controls />
      <Keyboard />
    </main>
  );
}