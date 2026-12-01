import { createContext, useContext } from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';

const AudioPlayerContext = createContext(null);

export function AudioPlayerProvider({ children }) {
  const player = useAudioPlayer();
  return <AudioPlayerContext.Provider value={player}>{children}</AudioPlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('usePlayer must be used within an AudioPlayerProvider');
  }
  return ctx;
}
