/** Generative ambient soundscape for the "Audio" header control. */
class AmbientAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.playing = false;
    this.voices = [];
  }

  ensure() {
    if (this.ctx || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 760;
    filter.Q.value = 0.6;
    filter.connect(this.master);

    // Warm open chord (D minor 9 spread)
    const freqs = [73.42, 110.0, 146.83, 174.61, 220.0, 261.63, 329.63];
    this.voices = freqs.map((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (i % 2 ? 1 : -1) * (3 + i * 1.3);
      const g = ctx.createGain();
      const base = 0.085 / (1 + i * 0.32);
      g.gain.value = base;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.045 + i * 0.017;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = base * 0.72;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
      return { osc, g };
    });

    // Soft airy noise bed
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.4;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 440;
    nf.Q.value = 0.45;
    const ng = ctx.createGain();
    ng.gain.value = 0.4;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(this.master);
    noise.start();

    // Slow filter drift
    const sweep = ctx.createOscillator();
    sweep.frequency.value = 0.028;
    const sg = ctx.createGain();
    sg.gain.value = 210;
    sweep.connect(sg);
    sg.connect(filter.frequency);
    sweep.start();
  }

  async enable() {
    this.ensure();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.playing = true;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0.55, t + 1.4);
    return true;
  }

  disable() {
    if (!this.ctx) return;
    this.playing = false;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0.0001, t + 0.55);
  }

  async toggle() {
    if (this.playing) {
      this.disable();
      return false;
    }
    return await this.enable();
  }

  /** Tiny glassy tick for UI interactions (silent while audio is off). */
  blip(freq = 540, dur = 0.09, vol = 0.045) {
    if (!this.ctx || !this.playing) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 1.45, t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }
}

export const ambient = new AmbientAudio();
