// Web Audio API Tactical Sound Engine & Official Persona OST Player

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.audioElement = null;
    this.audioSource = null;
    this.isPlaying = false;
    this.currentTrackIdx = 0;
    this.volume = 0.45;
    this.isMuted = false;
    this.sfxEnabled = true;
    this.listeners = new Set();

    // Real Persona In-Game OST Tracks (Stored in public/audio/)
    this.tracks = [
      {
        id: 'heartbeat',
        title: 'HEARTBEAT, HEARTBREAK',
        shortTitle: 'P4: HEARTBEAT',
        origin: 'PERSONA 4 // SHIHOKO HIRATA',
        file: '/audio/heartbeat.mp3',
        tag: 'ORIGINAL P4 INABA CLOUDY THEME',
        bpm: 104,
      },
      {
        id: 'beneaththemask',
        title: 'BENEATH THE MASK',
        shortTitle: 'P5: BENEATH MASK',
        origin: 'PERSONA 5 // LYN INAIZUMI',
        file: '/audio/beneath_the_mask.mp3',
        tag: 'ORIGINAL P5 TOKYO RAIN THEME',
        bpm: 116,
      },
      {
        id: 'coloryournight',
        title: 'COLOR YOUR NIGHT',
        shortTitle: 'P3R: COLOR NIGHT',
        origin: 'PERSONA 3 RELOAD // AZUMI TAKAHASHI',
        file: '/audio/color_your_night.mp3',
        tag: 'ORIGINAL P3R NIGHT WALK THEME',
        bpm: 92,
      },
      {
        id: 'life_will_change',
        title: 'LIFE WILL CHANGE',
        shortTitle: 'P5: LIFE WILL CHANGE',
        origin: 'PERSONA 5 // LYN INAIZUMI',
        file: '/audio/life_will_change.mp3',
        tag: 'ORIGINAL P5 PALACE HEIST THEME',
        bpm: 120,
      },
    ];

    this.cachedSnapshot = this.buildSnapshot();
  }

  buildSnapshot() {
    return {
      isPlaying: this.isPlaying,
      currentTrackIdx: this.currentTrackIdx,
      volume: this.volume,
      isMuted: this.isMuted,
      sfxEnabled: this.sfxEnabled,
    };
  }

  notify() {
    this.cachedSnapshot = this.buildSnapshot();
    this.listeners.forEach((fn) => {
      try {
        fn(this.cachedSnapshot);
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = () => {
    return this.cachedSnapshot;
  };

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 64;
        this.analyser.smoothingTimeConstant = 0.82;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  initAudioElement() {
    if (typeof window === 'undefined') return;
    if (!this.audioElement) {
      this.audioElement = new Audio();
      this.audioElement.preload = 'auto';
      this.audioElement.loop = true;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;

      try {
        this.init();
        if (this.ctx && !this.audioSource) {
          this.audioSource = this.ctx.createMediaElementSource(this.audioElement);
          this.audioSource.connect(this.analyser);
          this.analyser.connect(this.ctx.destination);
        }
      } catch {
        // Fallback if mediaElementSource cannot be attached
      }
    }
  }

  canPlaySfx() {
    return this.sfxEnabled && !this.isMuted;
  }

  // Tactical UI Sounds
  playHover() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1220, now + 0.045);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    } catch {}
  }

  playSelect() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now);
      osc1.frequency.setValueAtTime(659.25, now + 0.055);
      gain1.gain.setValueAtTime(0.11, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.2);

      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1046.5, now + 0.055);
      gain2.gain.setValueAtTime(0.075, now + 0.055);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(now + 0.055);
      osc2.stop(now + 0.24);
    } catch {}
  }

  playBack() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {}
  }

  playThemeSwitch() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [392, 523.25, 783.99].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.045);
        gain.gain.setValueAtTime(0.075, now + i * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.18);
      });
    } catch {}
  }

  playTVStatic() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.09);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1800, now);
      filter.Q.setValueAtTime(3.0, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.09);
    } catch {}
  }

  playCRTBootSound() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const flyback = this.ctx.createOscillator();
      const flybackGain = this.ctx.createGain();
      flyback.type = 'sine';
      flyback.frequency.setValueAtTime(12000, now);
      flyback.frequency.exponentialRampToValueAtTime(15734, now + 0.15);
      flybackGain.gain.setValueAtTime(0.035, now);
      flybackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      flyback.connect(flybackGain);
      flybackGain.connect(this.ctx.destination);
      flyback.start(now);
      flyback.stop(now + 0.35);

      const thump = this.ctx.createOscillator();
      const thumpGain = this.ctx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(120, now);
      thump.frequency.exponentialRampToValueAtTime(40, now + 0.25);
      thumpGain.gain.setValueAtTime(0.16, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      thump.connect(thumpGain);
      thumpGain.connect(this.ctx.destination);
      thump.start(now);
      thump.stop(now + 0.28);

      const bufferSize = Math.floor(this.ctx.sampleRate * 0.2);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now);
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.1, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.2);

      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.12 + i * 0.06);
        g.gain.setValueAtTime(0.09, now + 0.12 + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12 + i * 0.06 + 0.35);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now + 0.12 + i * 0.06);
        osc.stop(now + 0.12 + i * 0.06 + 0.35);
      });
    } catch {}
  }

  playUnlockFanfare() {
    if (!this.canPlaySfx()) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.11, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.28);
      });
    } catch {}
  }

  // Real Persona In-Game Music Playback
  playTrack(index) {
    this.init();
    this.initAudioElement();
    if (!this.audioElement) return;

    const targetIdx = (index + this.tracks.length) % this.tracks.length;
    const track = this.tracks[targetIdx];
    const isSameTrack = this.currentTrackIdx === targetIdx && this.audioElement.src.endsWith(track.file);
    this.currentTrackIdx = targetIdx;

    try {
      if (!isSameTrack) {
        this.audioElement.pause();
        this.audioElement.src = track.file;
        this.audioElement.currentTime = 0;
      }
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      const playPromise = this.audioElement.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.isPlaying = true;
            this.notify();
          })
          .catch(() => {
            this.isPlaying = false;
            this.notify();
          });
      } else {
        this.isPlaying = true;
        this.notify();
      }
    } catch {
      this.isPlaying = false;
      this.notify();
    }
  }

  startMusic() {
    this.playTrack(this.currentTrackIdx);
  }

  stopMusic() {
    this.isPlaying = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.notify();
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  nextTrack() {
    const nextIdx = (this.currentTrackIdx + 1) % this.tracks.length;
    this.playTrack(nextIdx);
    return this.tracks[nextIdx];
  }

  prevTrack() {
    const prevIdx = (this.currentTrackIdx - 1 + this.tracks.length) % this.tracks.length;
    this.playTrack(prevIdx);
    return this.tracks[prevIdx];
  }

  getCurrentTrack() {
    return this.tracks[this.currentTrackIdx];
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
    return this.isMuted;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    this.notify();
    return this.sfxEnabled;
  }

  getFrequencyData() {
    if (!this.analyser) return new Uint8Array(16).fill(0);
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }
}

export const sound = new SoundEngine();
