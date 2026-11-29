// A stand-in for Vibe Pulse's mixer (its client/src/engine/audio), for the standalone build: the part of its
// API the game uses, with the same names and types. Vibe Pulse plays every sound through its one mixer, so
// the header's Sound control reaches every game, and its tests refuse a game that makes an AudioContext or
// an <audio> of its own. The sync copies only the game's folders, so there the game's
// `../../engine/audio` is Vibe Pulse's own mixer and this file stays here.

/** A sound, built in the mixer's context into `out`, starting at `at` (the context's time). */
export type Effect = (ctx: BaseAudioContext, out: AudioNode, at: number) => void;

export interface TrackEnd {
  lead: number;
  onEnd: () => void;
}

/** Something that plays music on the bus it's given until stopped. */
export interface MusicPlayer {
  start(ctx: AudioContext, destination: AudioNode, fadeIn?: number): void;
  stop(fade?: number): void;
}

/** Music a game provides itself: `create` makes a fresh player each time it starts. */
export interface CustomMusic {
  name: string;
  create(end?: TrackEnd): MusicPlayer;
}

export interface MusicOptions {
  /** Seconds the track fades in over while the one before it fades out. */
  crossfade?: number;
}

class Mixer {
  private ctx: AudioContext | null = null;
  private track: CustomMusic | null = null;
  private player: MusicPlayer | null = null;
  private crossfade = 0;

  constructor() {
    // Browsers start sound only after a click or a key, so the context waits for the first.
    if (typeof window === "undefined") return;
    const go = () => {
      window.removeEventListener("pointerdown", go, true);
      window.removeEventListener("keydown", go, true);
      this.unlock();
    };
    window.addEventListener("pointerdown", go, true);
    window.addEventListener("keydown", go, true);
  }

  private unlock(): void {
    const Ctor = globalThis.AudioContext as typeof AudioContext | undefined;
    if (!Ctor || globalThis.navigator?.userAgent?.includes("jsdom")) return;
    try {
      this.ctx = new Ctor();
    } catch {
      return;
    }
    if (this.track) this.startMusic(0);
  }

  get unlocked(): boolean {
    return this.ctx !== null;
  }

  /** Plays `effect` now, or `delay` seconds from now. Nothing before the first gesture. */
  play(effect: Effect, delay = 0): void {
    const ctx = this.ctx;
    if (!ctx || globalThis.document?.hidden) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => undefined);
    effect(ctx, ctx.destination, ctx.currentTime + 0.01 + delay);
  }

  /** The track playing, or waiting for the first gesture to start. */
  get music(): CustomMusic | null {
    return this.track;
  }

  /** Loops `track` in place of what's playing; the same track again changes nothing. */
  playMusic(track: CustomMusic, options: MusicOptions = {}): void {
    if (this.track === track) return;
    this.crossfade = options.crossfade ?? 0;
    this.player?.stop(this.crossfade || undefined);
    this.player = null;
    this.track = track;
    this.startMusic(this.crossfade);
  }

  stopMusic(): void {
    this.player?.stop();
    this.player = null;
    this.track = null;
  }

  private startMusic(fade: number): void {
    if (!this.ctx || !this.track) return;
    this.player = this.track.create();
    this.player.start(this.ctx, this.ctx.destination, fade || undefined);
  }
}

export const mixer = new Mixer();

export interface StreamedMusicOptions {
  name: string;
  url: () => Promise<string>;
  gain?: number;
  fadeSeconds?: number;
}

/** A recorded track as mixer music, looping, streamed afresh each start. */
export function streamedMusic(options: StreamedMusicOptions): CustomMusic {
  return {
    name: options.name,
    create: () => {
      let audio: HTMLAudioElement | null = null;
      let bus: GainNode | null = null;
      let stopped = false;
      return {
        start(ctx, destination, fadeIn) {
          const fade = fadeIn || (options.fadeSeconds ?? 2);
          bus = ctx.createGain();
          bus.gain.setValueAtTime(0, ctx.currentTime);
          bus.gain.linearRampToValueAtTime(options.gain ?? 1, ctx.currentTime + fade);
          bus.connect(destination);
          const out = bus;
          void options.url().then((url) => {
            if (stopped) return;
            audio = new Audio(url);
            audio.loop = true;
            ctx.createMediaElementSource(audio).connect(out);
            return audio.play();
          }).catch(() => undefined);
        },
        stop(fadeOut) {
          stopped = true;
          if (!bus) return;
          const fade = fadeOut || (options.fadeSeconds ?? 2);
          const now = bus.context.currentTime;
          bus.gain.cancelScheduledValues(now);
          bus.gain.setValueAtTime(bus.gain.value, now);
          bus.gain.linearRampToValueAtTime(0, now + fade);
          const [a, b] = [audio, bus];
          setTimeout(() => {
            a?.pause();
            b.disconnect();
          }, fade * 1000 + 50);
        },
      };
    },
  };
}

export interface TakesOptions {
  gain?: number;
  /** Random spread of speed (and pitch) around 1 on each play: 0.05 is ±5%. */
  vary?: number;
}

/** An effect playing one of the takes at `paths` (each without its extension, Ogg here), or `fallback` where none loads. */
export function takes(paths: readonly string[], fallback: Effect, { gain = 1, vary = 0 }: TakesOptions = {}): Effect {
  type Take = { buffer?: AudioBuffer | null; loading: Promise<void> };
  const cache = new WeakMap<BaseAudioContext, Take[]>();
  const load = (ctx: BaseAudioContext): Take[] => {
    const known = cache.get(ctx);
    if (known) return known;
    const list = paths.map((path) => {
      const take: Take = {
        loading: fetch(`${path}.ogg`)
          .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(path))))
          .then((bytes) => ctx.decodeAudioData(bytes))
          .then(
            (buffer) => void (take.buffer = buffer),
            () => void (take.buffer = null),
          ),
      };
      return take;
    });
    cache.set(ctx, list);
    return list;
  };
  const play = (ctx: BaseAudioContext, out: AudioNode, at: number, known: readonly Take[]) => {
    const ready = known.flatMap((take, i) => (take.buffer ? [i] : []));
    if (ready.length === 0) return fallback(ctx, out, at);
    const source = ctx.createBufferSource();
    source.buffer = known[ready[Math.floor(Math.random() * ready.length)]!]!.buffer!;
    source.playbackRate.value = 1 + (Math.random() * 2 - 1) * vary;
    const amp = ctx.createGain();
    amp.gain.value = gain;
    source.connect(amp).connect(out);
    source.start(at);
  };
  return (ctx, out, at) => {
    const known = load(ctx);
    if (known.some((take) => take.buffer) || known.every((take) => take.buffer === null)) return play(ctx, out, at, known);
    // Asked for before its takes are in: it still plays if they come within 0.3 s.
    const asked = ctx.currentTime;
    void Promise.all(known.map((take) => take.loading)).then(() => {
      if (ctx.currentTime - Math.max(asked, at) <= 0.3) play(ctx, out, Math.max(at, ctx.currentTime), known);
    });
  };
}
