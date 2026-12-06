// 輕鬆愉快柔和的 Web Audio 背景音樂與課堂音效引擎
// 採用柔和木琴／電鋼琴音色（低通濾波＋平滑包絡），零外部版權依賴、支援 iPad Safari

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
};

// 16 步輕鬆愉快 C 大調五聲音階旋律（2 小節一循環，約 96 BPM）
const MELODY_PATTERN = [
  'E5', null, 'G5', 'E5', 'D5', null, 'C5', 'D5',
  'E5', null, 'G5', 'A5', 'G5', null, 'E5', null,
  'F5', null, 'E5', 'D5', 'C5', null, 'D5', 'E5',
  'D5', null, 'C5', 'A4', 'C5', null, null, null
];

// 溫暖柔和的和弦伴奏（每 8 步換一次和弦：Cmaj7 → Am7 → Fmaj7 → G6）
const CHORD_PROGRESSION = {
  0: ['C3', 'G3', 'B3', 'E4'],
  8: ['A3', 'E4', 'G4', 'C5'],
  16: ['F3', 'C4', 'E4', 'A4'],
  24: ['G3', 'D4', 'E4', 'B4']
};

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.bgmMaster = null;
    this.bgmFilter = null;
    this.bgmTimer = null;
    this.step = 0;
    this.bgmPlaying = false;
    this.sfxEnabled = true;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.bgmFilter = this.ctx.createBiquadFilter();
      this.bgmFilter.type = 'lowpass';
      this.bgmFilter.frequency.value = 1350;
      this.bgmFilter.Q.value = 0.7;

      this.bgmMaster = this.ctx.createGain();
      this.bgmMaster.gain.value = 0.16;

      this.bgmFilter.connect(this.bgmMaster);
      this.bgmMaster.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
  }

  playSoftNote(freq, startTime, duration, volume = 0.22, wave = 'triangle') {
    if (!this.ctx || !this.bgmFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(volume * 0.45, startTime + duration * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  playPadChord(notes, startTime, duration) {
    if (!this.ctx || !this.bgmFilter) return;
    notes.forEach((n) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.055, startTime + 0.22);
      gain.gain.setValueAtTime(0.05, startTime + duration - 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.bgmFilter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    });
  }

  startBgm() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.bgmPlaying) return;
    this.bgmPlaying = true;

    const stepMs = 312; // ~96 BPM 八分音符節奏，輕鬆愉快不急躁

    const tick = () => {
      if (!this.bgmPlaying || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.02;
      const idx = this.step % MELODY_PATTERN.length;

      // 柔和和弦墊底
      if (CHORD_PROGRESSION[idx]) {
        this.playPadChord(CHORD_PROGRESSION[idx], now, (stepMs * 8) / 1000);
      }

      // 輕快木琴／音樂盒旋律
      const noteName = MELODY_PATTERN[idx];
      if (noteName && NOTE_FREQ[noteName]) {
        this.playSoftNote(NOTE_FREQ[noteName], now, 0.42, 0.2, 'triangle');
        // 疊加極輕柔的高八度泛音增加清脆溫暖感
        this.playSoftNote(NOTE_FREQ[noteName] * 2, now, 0.22, 0.035, 'sine');
      }

      this.step += 1;
    };

    tick();
    this.bgmTimer = setInterval(tick, stepMs);
  }

  stopBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  isBgmPlaying() {
    return this.bgmPlaying;
  }

  // ==================== 溫和課堂互動音效 ====================

  playTone(freq, delay = 0, duration = 0.14, volume = 0.08, type = 'sine') {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  playJoin() {
    this.playTone(587.33, 0, 0.12, 0.06, 'triangle');
    this.playTone(880.0, 0.07, 0.16, 0.07, 'triangle');
  }

  playStart() {
    this.playTone(523.25, 0, 0.12, 0.07, 'triangle');
    this.playTone(659.25, 0.08, 0.12, 0.07, 'triangle');
    this.playTone(783.99, 0.16, 0.22, 0.08, 'triangle');
  }

  playCorrect() {
    this.playTone(523.25, 0, 0.12, 0.08, 'triangle');
    this.playTone(659.25, 0.08, 0.12, 0.08, 'triangle');
    this.playTone(783.99, 0.16, 0.22, 0.09, 'triangle');
  }

  playWrong() {
    this.playTone(311.13, 0, 0.15, 0.07, 'sine');
    this.playTone(261.63, 0.11, 0.22, 0.07, 'sine');
  }

  playSubmit() {
    this.playTone(659.25, 0, 0.1, 0.06, 'sine');
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, i * 0.1, i === 3 ? 0.45 : 0.16, 0.085, 'triangle');
    });
  }
}

export const soundEngine = new SoundEngine();
