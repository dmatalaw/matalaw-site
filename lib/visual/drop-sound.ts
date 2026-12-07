/**
 * Soft "water drop" sound for the neural-network impulses (version 2).
 *
 * - Synthesized with the Web Audio API: no audio files, nothing to license or download.
 * - OFF by default. It starts only after the visitor presses the sound button (browsers also require a user gesture).
 * - Throttled so overlapping impulses never pile up into noise; quiet master volume.
 * - The on/off preference is kept on the visitor's device (localStorage) only after they choose it.
 */
const PREF_KEY = 'matalaw-sound';
export const SOUND_CHANGE_EVENT = 'matalaw:sound-change';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = false;
let lastAt = 0;

/** Minimum gap between two drops, in seconds (plus a little random jitter). */
const MIN_GAP = 0.45;

export function isSoundOn(): boolean {
  return enabled;
}

/** Preference saved earlier (does not start audio by itself: a user gesture is still required). */
export function savedSoundPreference(): boolean {
  try {
    return localStorage.getItem(PREF_KEY) === 'on';
  } catch {
    return false;
  }
}

/** Call only from a user gesture (click / key press). */
export async function setSound(on: boolean): Promise<void> {
  enabled = on;
  try {
    localStorage.setItem(PREF_KEY, on ? 'on' : 'off');
  } catch {
    /* ignore */
  }
  if (on) {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) {
        enabled = false;
        return;
      }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.18;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') await ctx.resume();
  } else if (ctx && ctx.state === 'running') {
    await ctx.suspend();
  }
  window.dispatchEvent(new CustomEvent(SOUND_CHANGE_EVENT, { detail: enabled }));
}

/**
 * Play one drop. `pitch` 0..1 shifts the tone a little (e.g. by network layer), so drops don't all sound the same.
 * Returns false when skipped (sound off, or too soon after the previous drop).
 */
export function playDrop(pitch = Math.random()): boolean {
  if (!enabled || !ctx || !master || ctx.state !== 'running') return false;
  const now = ctx.currentTime;
  if (now - lastAt < MIN_GAP + Math.random() * 0.25) return false;
  lastAt = now;

  // A water drop is a short sine "bloop" whose pitch rises quickly, with a fast decay.
  const base = 520 + pitch * 380;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 2.6, now + 0.06);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.9, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  osc.connect(gain).connect(master);
  osc.start(now);
  osc.stop(now + 0.25);

  // A faint, lower "plip" a moment later gives the drop some body.
  const echo = ctx.createOscillator();
  const eg = ctx.createGain();
  echo.type = 'sine';
  echo.frequency.setValueAtTime(base * 0.75, now + 0.05);
  echo.frequency.exponentialRampToValueAtTime(base * 1.6, now + 0.1);
  eg.gain.setValueAtTime(0.0001, now + 0.05);
  eg.gain.exponentialRampToValueAtTime(0.25, now + 0.058);
  eg.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
  echo.connect(eg).connect(master);
  echo.start(now + 0.05);
  echo.stop(now + 0.22);
  return true;
}
