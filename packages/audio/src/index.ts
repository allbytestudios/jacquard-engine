export { synthesize, type Note } from "./synth";

/** Mono samples from -1 to 1, or an encoded audio file. Matches the assets package's `SoundSource`. */
export type SoundData = { samples: Float32Array; sampleRate: number } | { file: ArrayBuffer };

/** Plays sound effects and one looping music track. */
export class AudioPlayer {
  private context: AudioContext | undefined;
  private master: GainNode | undefined;
  private readonly buffers = new Map<string, Promise<AudioBuffer>>();
  private music: { name: string; volume: number } | undefined;
  private musicSource: AudioBufferSourceNode | undefined;
  private isMuted = false;
  private isPaused = false;

  constructor(private readonly sounds: Readonly<Record<string, SoundData>>) {}

  /** Browsers only allow sound after a click or tap: call this from one. Safe to call every time. */
  unlock(): void {
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = this.isMuted ? 0 : 1;
      this.master.connect(this.context.destination);
      if (this.music) void this.startMusic();
    }
    if (this.context.state === "suspended" && !this.isPaused) void this.context.resume();
  }

  /** Plays a sound effect once. Does nothing before `unlock`. */
  play(name: string, volume = 1): void {
    if (!this.context) return;
    void this.source(name, volume).then((source) => source?.start(), reportError);
  }

  /** Loops a track, starting as soon as audio is unlocked. */
  playMusic(name: string, volume = 0.4): void {
    this.stopMusic();
    this.music = { name, volume };
    if (this.context) void this.startMusic();
  }

  stopMusic(): void {
    this.music = undefined;
    this.musicSource?.stop();
    this.musicSource = undefined;
  }

  get muted(): boolean {
    return this.isMuted;
  }

  set muted(muted: boolean) {
    this.isMuted = muted;
    // A short fade avoids a click.
    if (this.context) this.master!.gain.setTargetAtTime(muted ? 0 : 1, this.context.currentTime, 0.02);
  }

  /** Holds all sound, including sounds played meanwhile, until it is unpaused. */
  setPaused(paused: boolean): void {
    this.isPaused = paused;
    if (this.context) void (paused ? this.context.suspend() : this.context.resume());
  }

  destroy(): void {
    this.stopMusic();
    void this.context?.close();
    this.context = undefined;
  }

  private async startMusic(): Promise<void> {
    const music = this.music!;
    try {
      const source = await this.source(music.name, music.volume);
      if (!source || this.music !== music) return; // stopped or changed while decoding
      source.loop = true;
      source.start();
      this.musicSource = source;
    } catch (error) {
      reportError(error);
    }
  }

  private async source(name: string, volume: number): Promise<AudioBufferSourceNode | undefined> {
    const buffer = await this.buffer(name);
    if (!this.context) return undefined; // destroyed while decoding
    const gain = this.context.createGain();
    gain.gain.value = volume;
    gain.connect(this.master!);
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(gain);
    return source;
  }

  private buffer(name: string): Promise<AudioBuffer> {
    let buffer = this.buffers.get(name);
    if (!buffer) {
      buffer = this.decode(name);
      this.buffers.set(name, buffer);
    }
    return buffer;
  }

  private async decode(name: string): Promise<AudioBuffer> {
    const sound = this.sounds[name];
    if (!sound) throw new Error(`No sound named "${name}"`);
    // decodeAudioData takes ownership of its input, so hand it a copy.
    if ("file" in sound) return this.context!.decodeAudioData(sound.file.slice(0));
    const buffer = this.context!.createBuffer(1, sound.samples.length, sound.sampleRate);
    buffer.getChannelData(0).set(sound.samples);
    return buffer;
  }
}
