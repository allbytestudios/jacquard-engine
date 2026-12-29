export interface Note {
  /** MIDI note number: 60 is middle C, 69 is A at 440 Hz. */
  pitch: number;
  /** Start time in seconds. */
  start: number;
  /** Length in seconds. */
  length: number;
  /** Loudness from 0 to 1. Default 0.5. */
  volume?: number;
  wave?: "sine" | "triangle" | "square";
}

const WAVES = {
  sine: (phase: number) => Math.sin(phase * 2 * Math.PI),
  triangle: (phase: number) => 1 - 4 * Math.abs((phase % 1) - 0.5),
  square: (phase: number) => (phase % 1 < 0.5 ? 0.5 : -0.5),
};

/**
 * Turns notes into audio samples. A note still ringing at the end of `length` carries over to the
 * beginning when `loop` is set, so looped music has no gap or click; otherwise it is cut off.
 */
export function synthesize(notes: Note[], length: number, sampleRate: number, loop = false): Float32Array {
  const out = new Float32Array(Math.round(length * sampleRate));
  for (const note of notes) {
    const frequency = 440 * 2 ** ((note.pitch - 69) / 12);
    const wave = WAVES[note.wave ?? "sine"];
    const first = Math.round(note.start * sampleRate);
    const count = Math.round(note.length * sampleRate);
    for (let i = 0; i < count; i++) {
      const at = loop ? (first + i) % out.length : first + i;
      if (at >= out.length) break;
      const t = i / sampleRate;
      const attack = Math.min(1, t / 0.008);
      const decay = (1 - i / count) ** 2;
      out[at]! += wave(frequency * t) * attack * decay * (note.volume ?? 0.5);
    }
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, out[i]!));
  return out;
}
