export class Audio {
  constructor() {
    this.context = null;
    this.musicTimer = null;
    this.note = 0;
  }

  startMusic() {
    if (this.context) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.context = new AudioContext();
    const melody = [392, 494, 587, 494, 440, 523, 659, 523];
    this.musicTimer = window.setInterval(() => {
      if (this.context.state !== "running") return;
      this.playTone(melody[this.note++ % melody.length], 0.09, 0.035);
    }, 250);
  }

  playTone(frequency, duration = 0.12, volume = 0.12) {
    if (!this.context || this.context.state !== "running") return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(this.context.destination);
    oscillator.start();
    oscillator.stop(this.context.currentTime + duration);
  }

  coin() {
    this.playTone(880, 0.08);
    window.setTimeout(() => this.playTone(1175, 0.1, 0.1), 65);
  }

  stomp() {
    this.playTone(180, 0.1, 0.1);
  }
}

export const audio = new Audio();
