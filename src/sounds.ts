// Sound effects using Web Audio API

let audioContext: AudioContext | null = null;
let isMuted = false;

export function setMuted(muted: boolean): void {
  isMuted = muted;
}

export function getMuted(): boolean {
  return isMuted;
}

function getAudioContext(): AudioContext | null {
  if (isMuted) return null;
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// Happy success sound - ascending notes
export function playCorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Play a happy ascending arpeggio
  const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6

  notes.forEach((freq, i) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(freq, now + i * 0.1);

    gainNode.gain.setValueAtTime(0, now + i * 0.1);
    gainNode.gain.linearRampToValueAtTime(0.3, now + i * 0.1 + 0.05);
    gainNode.gain.linearRampToValueAtTime(0, now + i * 0.1 + 0.2);

    oscillator.start(now + i * 0.1);
    oscillator.stop(now + i * 0.1 + 0.3);
  });

  // Add a cheerful "ding" at the end
  setTimeout(() => {
    const ctxDelayed = getAudioContext();
    if (!ctxDelayed) return;
    const oscillator = ctxDelayed.createOscillator();
    const gainNode = ctxDelayed.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctxDelayed.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(1318.51, ctxDelayed.currentTime); // E6

    gainNode.gain.setValueAtTime(0.4, ctxDelayed.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctxDelayed.currentTime + 0.5);

    oscillator.start();
    oscillator.stop(ctxDelayed.currentTime + 0.5);
  }, 400);
}

// Gentle wrong sound - descending tone
export function playIncorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Play a gentle descending sound
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(400, now);
  oscillator.frequency.linearRampToValueAtTime(250, now + 0.3);

  gainNode.gain.setValueAtTime(0.3, now);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.4);

  oscillator.start(now);
  oscillator.stop(now + 0.5);

  // Add a soft "boop"
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();

  osc2.connect(gain2);
  gain2.connect(ctx.destination);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(200, now + 0.15);

  gain2.gain.setValueAtTime(0.2, now + 0.15);
  gain2.gain.linearRampToValueAtTime(0, now + 0.4);

  osc2.start(now + 0.15);
  osc2.stop(now + 0.5);
}

// Button click sound
export function playClickSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(800, now);
  oscillator.frequency.linearRampToValueAtTime(600, now + 0.05);

  gainNode.gain.setValueAtTime(0.2, now);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.1);

  oscillator.start(now);
  oscillator.stop(now + 0.1);
}

// Bus moving sound
export function playBusSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Engine rumble
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = 'sawtooth';
  oscillator.frequency.setValueAtTime(80, now);
  oscillator.frequency.linearRampToValueAtTime(120, now + 0.3);
  oscillator.frequency.linearRampToValueAtTime(80, now + 0.7);

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.1, now + 0.1);
  gainNode.gain.setValueAtTime(0.1, now + 0.6);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.8);

  oscillator.start(now);
  oscillator.stop(now + 1);

  // Horn beep
  const horn = ctx.createOscillator();
  const hornGain = ctx.createGain();

  horn.connect(hornGain);
  hornGain.connect(ctx.destination);

  horn.type = 'square';
  horn.frequency.setValueAtTime(350, now + 0.2);

  hornGain.gain.setValueAtTime(0, now + 0.2);
  hornGain.gain.linearRampToValueAtTime(0.15, now + 0.22);
  hornGain.gain.setValueAtTime(0.15, now + 0.35);
  hornGain.gain.linearRampToValueAtTime(0, now + 0.4);

  horn.start(now + 0.2);
  horn.stop(now + 0.5);
}

// Game start fanfare
export function playStartSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5

  notes.forEach((freq, i) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(freq, now + i * 0.15);

    gainNode.gain.setValueAtTime(0, now + i * 0.15);
    gainNode.gain.linearRampToValueAtTime(0.3, now + i * 0.15 + 0.05);
    gainNode.gain.linearRampToValueAtTime(0.1, now + i * 0.15 + 0.15);
    gainNode.gain.linearRampToValueAtTime(0, now + i * 0.15 + 0.4);

    oscillator.start(now + i * 0.15);
    oscillator.stop(now + i * 0.15 + 0.5);
  });
}

// Victory fanfare for end screen
export function playVictorySound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Triumphant chord progression
  const chords = [
    [523.25, 659.25, 783.99], // C major
    [587.33, 739.99, 880.00], // D major
    [659.25, 783.99, 987.77], // E minor
    [523.25, 659.25, 783.99, 1046.50], // C major with octave
  ];

  chords.forEach((chord, chordIndex) => {
    chord.forEach((freq) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(freq, now + chordIndex * 0.3);

      gainNode.gain.setValueAtTime(0, now + chordIndex * 0.3);
      gainNode.gain.linearRampToValueAtTime(0.15, now + chordIndex * 0.3 + 0.05);
      gainNode.gain.setValueAtTime(0.15, now + chordIndex * 0.3 + 0.2);
      gainNode.gain.linearRampToValueAtTime(0, now + chordIndex * 0.3 + 0.35);

      oscillator.start(now + chordIndex * 0.3);
      oscillator.stop(now + chordIndex * 0.3 + 0.4);
    });
  });
}

// Food throwing sound (whoosh)
export function playFoodSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Create noise for whoosh effect
  const bufferSize = ctx.sampleRate * 0.3;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1000, now);
  filter.frequency.linearRampToValueAtTime(3000, now + 0.15);
  filter.frequency.linearRampToValueAtTime(500, now + 0.3);
  filter.Q.value = 1;

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.3, now);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.3);

  noise.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);

  noise.start(now);
}
