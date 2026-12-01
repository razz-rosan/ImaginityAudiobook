const STORAGE_KEY = 'alchemy_audiobook_state_v1';

const DEFAULT_STATE = {
  lastChapterSlug: null,
  playbackRate: 1,
  volume: 1,
  isMuted: false,
  chapters: {}, // { [slug]: { currentTime: number, duration: number, completed: boolean, updatedAt: number } }
};

function safeParse(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed;
    }
  } catch {
    // Ignore corrupted storage
  }
  return null;
}

export function loadPlaybackState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    if (!parsed) return { ...DEFAULT_STATE, chapters: {} };

    return {
      lastChapterSlug: typeof parsed.lastChapterSlug === 'string' ? parsed.lastChapterSlug : null,
      playbackRate:
        typeof parsed.playbackRate === 'number' && parsed.playbackRate >= 0.5 && parsed.playbackRate <= 3
          ? parsed.playbackRate
          : 1,
      volume:
        typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : 1,
      isMuted: Boolean(parsed.isMuted),
      chapters: parsed.chapters && typeof parsed.chapters === 'object' ? parsed.chapters : {},
    };
  } catch {
    return { ...DEFAULT_STATE, chapters: {} };
  }
}

export function savePlaybackState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or private browsing restricted
  }
}

export function clearPlaybackState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
