// The music player (SPEC §16.2): one track at a time, looping, crossfading over 1.5 s when the screen
// changes, through the site's mixer (which waits for the viewer's first click or key, as browsers ask).
// The viewer's on/off and volume are kept in this browser.
import { useEffect, useState } from "react";
import { mixer, streamedMusic, type CustomMusic } from "../../engine/audio";
import { TRACKS, trackUrl, type TrackId } from "./tracks";

const KEY = "sovereign-pact:music";
const FADE_S = 1.5;

export interface MusicSettings {
  on: boolean;
  volume: number;
  /** Battle sound effects (§16.1), and their volume. */
  sfx: boolean;
  sfxVolume: number;
  /** The low boom as one of your Scions comes up to act (Josh 2026-12-04: "a toggle ... per player"). */
  chime: boolean;
}

const DEFAULTS: MusicSettings = { on: true, volume: 0.5, sfx: true, sfxVolume: 0.7, chime: true };

function read(): MusicSettings {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    return raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<MusicSettings>) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function useMusicSettings(): [MusicSettings, (next: MusicSettings) => void] {
  const [settings, setSettings] = useState(read);
  const set = (next: MusicSettings) => {
    setSettings(next);
    try {
      globalThis.localStorage?.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage blocked: the choice lasts this visit.
    }
  };
  return [settings, set];
}

/** The music's own level under the site's Sound control: every track playing follows it at once. */
let level = DEFAULTS.volume;
const levels = new Set<GainNode>();
function setLevel(volume: number): void {
  level = volume;
  for (const node of levels) node.gain.setTargetAtTime(volume, node.context.currentTime, 0.1);
}

const pieces = new Map<TrackId, CustomMusic>();
/** A track as the mixer's music, made once so the same track asked for again plays on. */
function piece(id: TrackId): CustomMusic {
  let music = pieces.get(id);
  if (!music) {
    const recorded = streamedMusic({ name: `sovereign-pact:${id}`, url: () => Promise.resolve(trackUrl(id)), fadeSeconds: FADE_S });
    music = {
      name: recorded.name,
      create: (end) => {
        const inner = recorded.create(end);
        let node: GainNode | null = null;
        return {
          start(ctx, destination, fadeIn) {
            node = ctx.createGain();
            node.gain.value = level;
            node.connect(destination);
            levels.add(node);
            inner.start(ctx, node, fadeIn);
          },
          stop(fade) {
            inner.stop(fade);
            const was = node;
            if (was) setTimeout(() => (levels.delete(was), was.disconnect()), ((fade || FADE_S) + 0.2) * 1000);
          },
        };
      },
    };
    pieces.set(id, music);
  }
  return music;
}
const ours = (music: unknown) => [...pieces.values()].includes(music as CustomMusic);

/** Plays `track` (null: silence), crossfading from whatever played before. */
export function useMusic(track: TrackId | null, { on, volume }: MusicSettings): void {
  useEffect(() => setLevel(volume), [volume]);
  useEffect(() => {
    const want = on ? track : null;
    if (want) mixer.playMusic(piece(want), { crossfade: FADE_S });
    else if (ours(mixer.music)) mixer.stopMusic();
  }, [track, on]);
  useEffect(
    () => () => {
      if (ours(mixer.music)) mixer.stopMusic();
    },
    [],
  );
}

export default function MusicPanel({ track, settings, set }: { track: TrackId | null; settings: MusicSettings; set: (next: MusicSettings) => void }) {
  const info = track ? TRACKS[track] : null;
  return (
    <div className="sp-music" aria-label="Music">
      <label className="sp-check">
        <input type="checkbox" checked={settings.on} onChange={(e) => set({ ...settings, on: e.target.checked })} /> Music
      </label>
      <input type="range" min={0} max={1} step={0.05} value={settings.volume} aria-label="Music volume" disabled={!settings.on} onChange={(e) => set({ ...settings, volume: Number(e.target.value) })} />
      <label className="sp-check">
        <input type="checkbox" checked={settings.sfx} onChange={(e) => set({ ...settings, sfx: e.target.checked })} /> Sound effects
      </label>
      <input type="range" min={0} max={1} step={0.05} value={settings.sfxVolume} aria-label="Sound effects volume" disabled={!settings.sfx} onChange={(e) => set({ ...settings, sfxVolume: Number(e.target.value) })} />
      <label className="sp-check" title="A low boom when one of your Scions comes up to act in battle">
        <input type="checkbox" checked={settings.chime} disabled={!settings.sfx} onChange={(e) => set({ ...settings, chime: e.target.checked })} /> Turn chime
      </label>
      {info && settings.on ? (
        <small>
          ♪ {info.title}, {info.author}
        </small>
      ) : null}
    </div>
  );
}
