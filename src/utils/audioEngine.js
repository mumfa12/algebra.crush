// Web Audio API Sound Effects & Ambient Chiptune Music Synthesizer for ALGEBRA CRUSH
// Works 100% offline with zero external audio file dependencies and instant mute/unmute controls.

class AlgebraAudioEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.musicEnabled = false;
    this.musicInterval = null;
    this.musicStep = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  configure({ sfxEnabled, musicEnabled }) {
    if (typeof sfxEnabled === 'boolean') {
      this.sfxEnabled = sfxEnabled;
    }
    if (typeof musicEnabled === 'boolean') {
      const changed = this.musicEnabled !== musicEnabled;
      this.musicEnabled = musicEnabled;
      if (changed) {
        if (this.musicEnabled) {
          this.startBackgroundMusic();
        } else {
          this.stopBackgroundMusic();
        }
      }
    }
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0, slideTo = null) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(580, 0.06, 'triangle', 0.07, 0, 680);
  }

  playSelect() {
    this.playTone(523.25, 0.08, 'sine', 0.09, 0, 659.25);
  }

  playInvalidSwap() {
    this.playTone(220, 0.12, 'sawtooth', 0.07, 0, 175);
    this.playTone(185, 0.14, 'sawtooth', 0.07, 0.09, 145);
  }

  playMatch(cascade = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const baseIdx = Math.min(scale.length - 2, Math.max(0, cascade - 1));
    const f1 = scale[baseIdx];
    const f2 = scale[Math.min(scale.length - 1, baseIdx + 1)];
    this.playTone(f1, 0.13, 'triangle', 0.11, 0);
    this.playTone(f2, 0.18, 'sine', 0.12, 0.06);
  }

  playCombo(cascade = 2) {
    const base = 523.25 * Math.min(1.8, 1 + (cascade - 1) * 0.12);
    this.playTone(base, 0.11, 'triangle', 0.12, 0);
    this.playTone(base * 1.25, 0.12, 'triangle', 0.12, 0.06);
    this.playTone(base * 1.5, 0.2, 'sine', 0.14, 0.12);
  }

  playPowerUp() {
    this.playTone(440, 0.22, 'sine', 0.12, 0, 880);
    this.playTone(660, 0.24, 'triangle', 0.11, 0.07, 1320);
  }

  playCorrect() {
    // Cheerful C-E-G-C chord arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.12, idx * 0.065);
    });
  }

  playWrong() {
    this.playTone(311.13, 0.16, 'sawtooth', 0.08, 0, 277.18);
    this.playTone(261.63, 0.24, 'sawtooth', 0.08, 0.13, 207.65);
  }

  playLevelUnlocked() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.2, 'sine', 0.11, idx * 0.08);
    });
  }

  playVictory() {
    const fanfare = [
      { f: 523.25, d: 0.14, t: 0 },
      { f: 659.25, d: 0.14, t: 0.11 },
      { f: 783.99, d: 0.14, t: 0.22 },
      { f: 1046.5, d: 0.34, t: 0.34 },
      { f: 880.0, d: 0.14, t: 0.52 },
      { f: 1046.5, d: 0.42, t: 0.65 },
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, n.d, 'triangle', 0.13, n.t);
    });
  }

  playAchievement() {
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'sine', 0.12, idx * 0.075);
    });
  }

  startBackgroundMusic() {
    this.stopBackgroundMusic();
    if (!this.musicEnabled) return;
    // Gentle playful pentatonic study/puzzle loop
    const melody = [
      523.25, 659.25, 783.99, 659.25,
      587.33, 659.25, 880.0, 783.99,
      523.25, 587.33, 659.25, 783.99,
      659.25, 587.33, 523.25, 392.0,
    ];
    this.musicInterval = setInterval(() => {
      if (!this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const freq = melody[this.musicStep % melody.length];
      this.musicStep += 1;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.exponentialRampToValueAtTime(0.028, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    }, 420);
  }

  stopBackgroundMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audioEngine = new AlgebraAudioEngine();
