import { midiToFreq, Waveform } from './oscillator';
import { EnvelopeParams, DEFAULT_ENVELOPE } from './envelope';

export class Synth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  waveform: Waveform = 'sine';
  envelope: EnvelopeParams = { ...DEFAULT_ENVELOPE };

  private ensure() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.2;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return { ctx: this.ctx!, master: this.master! };
  }

  noteOn(midi: number) {
    const { ctx, master } = this.ensure();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = this.waveform;
    osc.frequency.value = midiToFreq(midi);

    const now = ctx.currentTime;
    const duration = 1.0;
    const release = Math.min(this.envelope.release, 0.15);

    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(1, now + this.envelope.attack);
    g.gain.linearRampToValueAtTime(
      this.envelope.sustain,
      now + this.envelope.attack + this.envelope.decay
    );
    g.gain.setValueAtTime(this.envelope.sustain, now + duration - release);
    g.gain.linearRampToValueAtTime(0, now + duration);

    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + duration);
  }
}

export const synth = new Synth();