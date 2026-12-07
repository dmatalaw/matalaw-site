'use client';

import { useEffect, useState } from 'react';
import { SOUND_CHANGE_EVENT, isSoundOn, setSound } from '@/lib/visual/drop-sound';

/**
 * Visible on/off switch for the water-drop sounds of the neural network. Sound is off by default;
 * browsers only allow audio after a user gesture, which this button provides.
 */
export function SoundToggle({ labelOn, labelOff }: { labelOn: string; labelOff: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(isSoundOn());
    const sync = (e: Event) => setOn(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener(SOUND_CHANGE_EVENT, sync);
    return () => window.removeEventListener(SOUND_CHANGE_EVENT, sync);
  }, []);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      onClick={() => {
        void setSound(!on);
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        {on ? (
          <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        ) : (
          <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
      <span>{on ? labelOff : labelOn}</span>
    </button>
  );
}
