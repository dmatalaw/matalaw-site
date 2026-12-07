/**
 * Calm, low "hum" for the neural-network impulses (version 2).
 *
 * - Each hum follows the light of the node it belongs to: the volume rises while the node's glow grows
 *   (as the impulse approaches) and fades exactly as the glow decays.
 * - Deep, warm tones from a pentatonic set (A1–A2), softened by a low-pass filter, with a slightly detuned
 *   partner tone for a gentle, slow beating – a meditative drone rather than a beep.
 * - Synthesized with the Web Audio API: no audio files, nothing to license or download.
 * - OFF by default. Starts only after the visitor presses the sound button (browsers require a user gesture).
 * - Gentle overlaps: at most a few voices at once, a minimum gap between new voices, and a compressor.
 * - The on/off preference is kept on the visitor's device (localStorage) only after they choose it.
 */
const PREF_KEY = 'matalaw-sound';
export const SOUND_CHANGE_EVENT = 'matalaw:sound-change';

/** Pentatonic, deep register (Hz): A1, C2, D2, E2, G2, A2. */
const NOTES = [55, 65.41, 73.42, 82.41, 98, 110];
const MAX_VOICES = 3;
const MIN_GAP = 1.6;

let ctx: AudioContext | null = null;
let bus: GainNode | null = null;
let enabled = false;
let lastAt = 0;
let voices = 0;

export function isSoundOn(): boolean {
  return enabled;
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
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -24;
      comp.ratio.value = 3;
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 420;
      lowpass.Q.value = 0.3;
      bus = ctx.createGain();
      bus.gain.value = 0.11;
      bus.connect(lowpass).connect(comp).connect(ctx.destination);
    }
    if (ctx.state === 'suspended') await ctx.resume();
  } else if (ctx && ctx.state === 'running') {
    await ctx.suspend();
  }
  window.dispatchEvent(new CustomEvent(SOUND_CHANGE_EVENT, { detail: enabled }));
}

/**
 * Play one hum shaped like a node's light.
 * @param attack  seconds for the glow to grow to full (the hum swells over the same time)
 * @param release seconds for the glow to fade out (the hum fades over the same time)
 * @param pitch   0..1 picks a note from the low pentatonic set (e.g. by network layer)
 * Returns false when skipped (sound off, too many voices, or too soon after the previous one).
 */
export function playHum(attack: number, release: number, pitch = Math.random()): boolean {
  if (!enabled || !ctx || !bus || ctx.state !== 'running') return false;
  const now = ctx.currentTime;
  if (voices >= MAX_VOICES || now - lastAt < MIN_GAP) return false;
  lastAt = now;
  voices++;

  const freq = NOTES[Math.min(NOTES.length - 1, Math.floor(pitch * NOTES.length))];
  const peak = 0.32;
  const end = now + attack + release;

  // Amplitude envelope: linear swell while the glow grows, linear fade while it decays (the glow decays linearly).
  const env = ctx.createGain();
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(peak, now + attack);
  env.gain.linearRampToValueAtTime(0, end);
  env.connect(bus);

  // Fundamental + a quieter octave for warmth, and a partner detuned by ~1.5 Hz for slow beating.
  const parts: [number, number][] = [
    [freq, 1],
    [freq + 0.6, 0.6],
    // Small laptop and phone speakers barely reproduce the deep fundamental, so the octave carries it there.
    [freq * 2, 0.35],
  ];
  parts.forEach(([f, level]) => {
    const osc = ctx!.createOscillator();
    const g = ctx!.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now);
    g.gain.value = level;
    osc.connect(g).connect(env);
    osc.start(now);
    osc.stop(end + 0.05);
  });
  setTimeout(() => (voices = Math.max(0, voices - 1)), (attack + release) * 1000 + 100);
  return true;
}
