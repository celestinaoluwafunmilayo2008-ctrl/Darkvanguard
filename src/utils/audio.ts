/**
 * Web Audio API tactical sound synthesizer & Call of Duty / Free Fire Tactical OST engine
 * Provides immediate, zero-latency military audio effects, deployment sounds, vehicle audio, and OST themes.
 */

class TacticalAudioSystem {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;
  private currentMusicInterval: number | null = null;
  public isMusicPlaying: boolean = false;
  public currentTrackId: string = 'track_mw';
  public musicVolume: number = 0.25;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleSound(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playClick();
    } else {
      this.stopMusic();
    }
    return this.enabled;
  }

  // Tactical click / HUD tap
  public playClick() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  // Tactical subtle UI tick
  public playTick() {
    this.playClick();
  }

  // Gun reload sound (magazine slap + bolt pull)
  public playReload() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Mag drop / insert click
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(400, t);
    osc1.frequency.exponentialRampToValueAtTime(150, t + 0.08);
    gain1.gain.setValueAtTime(0.15, t);
    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.start(t);
    osc1.stop(t + 0.08);

    // Bolt slide rack
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(900, t + 0.15);
    osc2.frequency.exponentialRampToValueAtTime(300, t + 0.28);
    gain2.gain.setValueAtTime(0.2, t + 0.15);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.start(t + 0.15);
    osc2.stop(t + 0.28);
  }

  // Simple customizable tone beep
  public playBeep(freq = 440, duration = 0.1) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
  }

  // Radio beep / Comms ping
  public playRadioBeep() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(1800, t);
    osc.frequency.setValueAtTime(2400, t + 0.03);

    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.07);
  }

  // Gunshot sounds with specific character/weapon profiles
  public playGunshot(type: 'rifle' | 'sniper' | 'shotgun' | 'suppressed' | 'godzilla_beam' | 'goku_ki' | 'killer_bean' | 'bad_boys' = 'rifle') {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    if (type === 'godzilla_beam') {
      // Deep subatomic roar + laser pulse
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, t);
      osc.frequency.linearRampToValueAtTime(350, t + 0.2);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.6);

      gain.gain.setValueAtTime(0.4, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
      return;
    }

    if (type === 'goku_ki') {
      // Golden Ki laser zip + blast
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.25);

      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
      return;
    }

    if (type === 'killer_bean' || type === 'bad_boys') {
      // Double gunshot crack
      this.triggerBulletCrack(t, 220, 0.15);
      this.triggerBulletCrack(t + 0.08, 260, 0.15);
      return;
    }

    this.triggerBulletCrack(t, type === 'sniper' ? 120 : 180, type === 'sniper' ? 0.4 : 0.2);
  }

  private triggerBulletCrack(t: number, punchFreq: number, dur: number) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * dur;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, t);

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(punchFreq, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(t);
    osc.start(t);
    noise.stop(t + dur);
    osc.stop(t + dur);
  }

  // Hitmarker crunch
  public playHitmarker(isHeadshot = false) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = isHeadshot ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isHeadshot ? 1800 : 1000, t);
    osc.frequency.exponentialRampToValueAtTime(isHeadshot ? 2800 : 500, t + 0.08);

    gain.gain.setValueAtTime(isHeadshot ? 0.35 : 0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.08);
  }

  // Parachute deploy snap & wind rushing
  public playParachuteDeploy() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Heavy canvas snap
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.3);
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  // Skydive wind effect
  public playSkydiveWind() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const dur = 1.2;
    const bufferSize = this.ctx.sampleRate * dur;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, t);
    filter.frequency.linearRampToValueAtTime(900, t + 0.6);
    filter.frequency.linearRampToValueAtTime(300, t + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(t);
    noise.stop(t + dur);
  }

  // Vehicle Sound Simulator
  public playVehicleSound(type: 'supercar' | 'truck' | 'horse' | 'heli' | 'jet' | 'nitro') {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    if (type === 'nitro') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, t);
      osc.frequency.exponentialRampToValueAtTime(1200, t + 0.4);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
      return;
    }

    if (type === 'heli') {
      // Helicopter rotor chop (pulse burst)
      for (let i = 0; i < 4; i++) {
        const time = t + i * 0.1;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(60, time);
        gain.gain.setValueAtTime(0.25, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + 0.08);
      }
      return;
    }

    if (type === 'horse') {
      // Gallop cadence
      [0, 0.08, 0.22, 0.30].forEach((offset) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180, t + offset);
        gain.gain.setValueAtTime(0.2, t + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(t + offset);
        osc.stop(t + offset + 0.05);
      });
      return;
    }

    // Default engine rev
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type === 'truck' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(type === 'truck' ? 80 : 180, t);
    osc.frequency.exponentialRampToValueAtTime(type === 'truck' ? 220 : 450, t + 0.4);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  // Operator Voice / Special Sound Trigger
  public playOperatorSpecial(key: string) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    if (key === 'godzilla_roar') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(60, t);
      osc.frequency.linearRampToValueAtTime(140, t + 0.4);
      osc.frequency.linearRampToValueAtTime(45, t + 1.2);
      gain.gain.setValueAtTime(0.45, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.2);
    } else if (key === 'goku_quote') {
      // High energy Saiyan powerup sweep
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, t);
      osc.frequency.exponentialRampToValueAtTime(1400, t + 0.6);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    } else {
      // Tactical comms chime
      this.playRadioBeep();
    }
  }

  // Level up / Reward Claim fanfare
  public playClaimReward() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + i * 0.07);

      gain.gain.setValueAtTime(0.18, t + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(t + i * 0.07);
      osc.stop(t + i * 0.07 + 0.25);
    });
  }

  // Tactical Music Synth Engine (Synthesizes real Call of Duty & Free Fire melodies)
  public startMusic(trackId: string = 'track_mw') {
    this.stopMusic();
    this.currentTrackId = trackId;
    this.isMusicPlaying = true;
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    let step = 0;
    const intervalMs = trackId === 'track_ff' ? 120 : trackId === 'track_bo' ? 140 : 160;

    // Scale patterns for different themes
    const mwScale = [110, 130.81, 146.83, 164.81, 196.00, 220.00, 146.83, 110]; // D-minor military motif
    const boScale = [98.0, 123.47, 146.83, 185.0, 196.0, 246.94, 185.0, 98.0]; // G-minor cyberpunk motif
    const ffScale = [130.81, 164.81, 196.00, 261.63, 196.00, 164.81, 220.00, 130.81]; // C-major electro dance
    const wzScale = [73.42, 87.31, 98.00, 110.00, 130.81, 98.00, 87.31, 73.42]; // D-sub heavy action
    const vicScale = [261.63, 329.63, 392.00, 523.25, 659.25, 523.25, 392.00, 523.25]; // Victory brass

    this.currentMusicInterval = window.setInterval(() => {
      if (!this.ctx || !this.enabled) return;
      const t = this.ctx.currentTime;
      const index = step % 8;

      let freq = mwScale[index];
      if (trackId === 'track_bo') freq = boScale[index];
      if (trackId === 'track_ff') freq = ffScale[index];
      if (trackId === 'track_wz') freq = wzScale[index];
      if (trackId === 'track_victory') freq = vicScale[index];

      // Bass / Lead Synth note
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = trackId === 'track_ff' ? 'sawtooth' : trackId === 'track_bo' ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      const noteVol = this.musicVolume * 0.5;
      gain.gain.setValueAtTime(noteVol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (intervalMs / 1000) * 0.9);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + (intervalMs / 1000) * 0.9);

      // Drum beat (Kick on 0 & 4, Snare on 2 & 6)
      if (index === 0 || index === 4) {
        const kick = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kick.frequency.setValueAtTime(120, t);
        kick.frequency.exponentialRampToValueAtTime(35, t + 0.08);
        kickGain.gain.setValueAtTime(this.musicVolume * 0.8, t);
        kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        kick.connect(kickGain);
        kickGain.connect(this.ctx.destination);
        kick.start(t);
        kick.stop(t + 0.08);
      } else if (index === 2 || index === 6) {
        const snare = this.ctx.createOscillator();
        const snareGain = this.ctx.createGain();
        snare.type = 'triangle';
        snare.frequency.setValueAtTime(320, t);
        snareGain.gain.setValueAtTime(this.musicVolume * 0.4, t);
        snareGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
        snare.connect(snareGain);
        snareGain.connect(this.ctx.destination);
        snare.start(t);
        snare.stop(t + 0.06);
      }

      step++;
    }, intervalMs);
  }

  public stopMusic() {
    if (this.currentMusicInterval !== null) {
      clearInterval(this.currentMusicInterval);
      this.currentMusicInterval = null;
    }
    this.isMusicPlaying = false;
  }

  public setMusicVol(vol: number) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
  }
}

export const soundFx = new TacticalAudioSystem();
