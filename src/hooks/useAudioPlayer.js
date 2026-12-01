import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, getChapterBySlug } from '../data/chapters';
import { clearPlaybackState, loadPlaybackState, savePlaybackState } from '../utils/storage';

export const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

function getAudioErrorMessage(mediaError) {
  if (!mediaError) {
    return 'Unable to load this audio chapter. Please try again.';
  }
  switch (mediaError.code) {
    case 1:
      return 'Audio loading was interrupted.';
    case 2:
      return 'A network error interrupted audio loading. Check your connection and retry.';
    case 3:
      return 'This audio file could not be decoded. It may be corrupted.';
    case 4:
      return 'Audio file not found or unsupported format. Verify the file exists in public/audio/.';
    default:
      return 'An unexpected audio playback error occurred.';
  }
}

export function useAudioPlayer() {
  const initialStored = useMemo(() => loadPlaybackState(), []);

  const audioRef = useRef(null);
  const pendingSeekRef = useRef(null);
  const shouldAutoPlayRef = useRef(false);
  const lastSavedTickRef = useRef(0);

  const [storedState, setStoredState] = useState(initialStored);
  const [activeSlug, setActiveSlug] = useState(() => {
    if (initialStored.lastChapterSlug && getChapterBySlug(initialStored.lastChapterSlug)) {
      return initialStored.lastChapterSlug;
    }
    return CHAPTERS[0].slug;
  });
  const [hasActivatedChapter, setHasActivatedChapter] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => {
    const slug =
      initialStored.lastChapterSlug && getChapterBySlug(initialStored.lastChapterSlug)
        ? initialStored.lastChapterSlug
        : CHAPTERS[0].slug;
    const saved = initialStored.chapters?.[slug];
    return saved && Number.isFinite(saved.currentTime) ? saved.currentTime : 0;
  });
  const [duration, setDuration] = useState(() => {
    const ch =
      (initialStored.lastChapterSlug && getChapterBySlug(initialStored.lastChapterSlug)) ||
      CHAPTERS[0];
    return ch.durationSeconds;
  });
  const [error, setError] = useState(null);
  const [bookCompleted, setBookCompleted] = useState(false);
  const [resumedFromTime, setResumedFromTime] = useState(null);

  const activeChapter = useMemo(
    () => getChapterBySlug(activeSlug) || CHAPTERS[0],
    [activeSlug]
  );

  const activeIndex = useMemo(
    () => CHAPTERS.findIndex((c) => c.slug === activeChapter.slug),
    [activeChapter.slug]
  );

  const persistState = useCallback((updater) => {
    setStoredState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      savePlaybackState(next);
      return next;
    });
  }, []);

  const updateChapterProgress = useCallback(
    (slug, time, dur, completed = false) => {
      if (!slug) return;
      const safeTime = Number.isFinite(time) && time >= 0 ? time : 0;
      const safeDur = Number.isFinite(dur) && dur > 0 ? dur : 0;

      persistState((prev) => {
        const existing = prev.chapters?.[slug] || {};
        return {
          ...prev,
          lastChapterSlug: slug,
          chapters: {
            ...prev.chapters,
            [slug]: {
              currentTime: safeTime,
              duration: safeDur || existing.duration || 0,
              completed: completed || Boolean(existing.completed && safeTime >= (safeDur || 1) - 3),
              updatedAt: Date.now(),
            },
          },
        };
      });
    },
    [persistState]
  );

  // Lazily ensure single <audio> instance exists
  const getAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'metadata';
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  // Load a chapter into the single audio element
  const loadChapter = useCallback(
    (slug, { autoPlay = false, startAt = null, useSavedPosition = true } = {}) => {
      const chapter = getChapterBySlug(slug);
      if (!chapter) return;

      const audio = getAudioElement();
      const savedEntry = storedState.chapters?.[chapter.slug];

      let targetTime = 0;
      if (typeof startAt === 'number' && Number.isFinite(startAt) && startAt >= 0) {
        targetTime = startAt;
      } else if (
        useSavedPosition &&
        savedEntry &&
        Number.isFinite(savedEntry.currentTime) &&
        savedEntry.currentTime > 2 &&
        !savedEntry.completed
      ) {
        targetTime = savedEntry.currentTime;
      }

      setBookCompleted(false);
      setError(null);
      setActiveSlug(chapter.slug);
      setHasActivatedChapter(true);
      setDuration(savedEntry?.duration || chapter.durationSeconds);
      setCurrentTime(targetTime);
      setResumedFromTime(targetTime > 5 ? targetTime : null);

      persistState((prev) => ({
        ...prev,
        lastChapterSlug: chapter.slug,
      }));

      shouldAutoPlayRef.current = autoPlay;
      pendingSeekRef.current = targetTime;

      const resolvedSrc = new URL(chapter.audioSrc, window.location.origin).href;
      const isSameSource = audio.src === resolvedSrc;

      if (!isSameSource) {
        setIsLoading(true);
        setIsPlaying(false);
        audio.pause();
        audio.src = chapter.audioSrc;
        audio.load();
      } else {
        // Already loaded in audio element
        const maxDur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : chapter.durationSeconds;
        const clamped = Math.max(0, Math.min(targetTime, maxDur));
        if (Math.abs(audio.currentTime - clamped) > 0.5) {
          try {
            audio.currentTime = clamped;
          } catch {
            pendingSeekRef.current = clamped;
          }
        }
        pendingSeekRef.current = null;
        if (autoPlay) {
          audio.playbackRate = storedState.playbackRate;
          audio.volume = storedState.isMuted ? 0 : storedState.volume;
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              setIsLoading(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setIsLoading(false);
            });
        }
      }
    },
    [getAudioElement, persistState, storedState.chapters, storedState.isMuted, storedState.playbackRate, storedState.volume]
  );

  // Attach audio element listeners once and clean up on unmount
  useEffect(() => {
    const audio = getAudioElement();

    const handleLoadStart = () => {
      setIsLoading(true);
      setError(null);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleLoadedMetadata = () => {
      const actualDuration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      if (actualDuration > 0) {
        setDuration(actualDuration);
      }

      audio.playbackRate = storedState.playbackRate;
      audio.volume = storedState.isMuted ? 0 : storedState.volume;

      if (pendingSeekRef.current !== null) {
        const clamped = Math.max(
          0,
          Math.min(pendingSeekRef.current, actualDuration > 0 ? actualDuration : pendingSeekRef.current)
        );
        try {
          audio.currentTime = clamped;
          setCurrentTime(clamped);
        } catch {
          // Ignore if browser rejects seek before buffered
        }
        pendingSeekRef.current = null;
      }

      setIsLoading(false);

      if (shouldAutoPlayRef.current) {
        shouldAutoPlayRef.current = false;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    const handleTimeUpdate = () => {
      const time = audio.currentTime;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
      setCurrentTime(time);

      const now = Date.now();
      if (now - lastSavedTickRef.current >= 2000) {
        lastSavedTickRef.current = now;
        updateChapterProgress(activeChapter.slug, time, dur, false);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
      audio.playbackRate = storedState.playbackRate;
    };

    const handlePause = () => {
      setIsPlaying(false);
      if (audio.src) {
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
        updateChapterProgress(activeChapter.slug, audio.currentTime, dur, false);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
      updateChapterProgress(activeChapter.slug, dur, dur, true);

      const idx = CHAPTERS.findIndex((c) => c.slug === activeChapter.slug);
      if (idx >= 0 && idx < CHAPTERS.length - 1) {
        const nextChapter = CHAPTERS[idx + 1];
        loadChapter(nextChapter.slug, { autoPlay: true, startAt: 0, useSavedPosition: false });
      } else {
        setBookCompleted(true);
      }
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      shouldAutoPlayRef.current = false;
      setError(getAudioErrorMessage(audio.error));
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [
    activeChapter.slug,
    duration,
    getAudioElement,
    loadChapter,
    storedState.isMuted,
    storedState.playbackRate,
    storedState.volume,
    updateChapterProgress,
  ]);

  // Save progress reliably before tab closes or hides
  useEffect(() => {
    const flushProgress = () => {
      const audio = audioRef.current;
      if (audio && audio.src && hasActivatedChapter) {
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
        updateChapterProgress(activeChapter.slug, audio.currentTime, dur, false);
      }
    };

    window.addEventListener('beforeunload', flushProgress);
    return () => {
      window.removeEventListener('beforeunload', flushProgress);
    };
  }, [activeChapter.slug, duration, hasActivatedChapter, updateChapterProgress]);

  // Clean up audio element only when provider unmounts completely
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
      }
    };
  }, []);

  const togglePlayPause = useCallback(() => {
    const audio = getAudioElement();
    if (!audio.src) {
      loadChapter(activeChapter.slug, { autoPlay: true, useSavedPosition: true });
      return;
    }

    if (audio.paused) {
      setError(null);
      setBookCompleted(false);
      audio.playbackRate = storedState.playbackRate;
      audio.volume = storedState.isMuted ? 0 : storedState.volume;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setError('Unable to start playback. Tap play again or check audio file availability.');
        });
    } else {
      audio.pause();
    }
  }, [
    activeChapter.slug,
    getAudioElement,
    loadChapter,
    storedState.isMuted,
    storedState.playbackRate,
    storedState.volume,
  ]);

  const playChapter = useCallback(
    (slug, options = {}) => {
      loadChapter(slug, { autoPlay: true, useSavedPosition: true, ...options });
    },
    [loadChapter]
  );

  const cueChapter = useCallback(
    (slug) => {
      const audio = audioRef.current;
      const chapter = getChapterBySlug(slug);
      if (!chapter) return;

      // Avoid reloading if already loaded on this exact chapter
      if (audio && audio.src && activeChapter.slug === slug && hasActivatedChapter) {
        return;
      }
      loadChapter(slug, { autoPlay: false, useSavedPosition: true });
    },
    [activeChapter.slug, hasActivatedChapter, loadChapter]
  );

  const seekTo = useCallback(
    (targetSeconds) => {
      if (!Number.isFinite(targetSeconds)) return;
      const audio = getAudioElement();
      const maxDur =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration
          : duration || activeChapter.durationSeconds;
      const clamped = Math.max(0, Math.min(targetSeconds, maxDur));

      setCurrentTime(clamped);
      setBookCompleted(false);

      if (audio.readyState >= 1) {
        try {
          audio.currentTime = clamped;
        } catch {
          pendingSeekRef.current = clamped;
        }
      } else {
        pendingSeekRef.current = clamped;
      }

      updateChapterProgress(activeChapter.slug, clamped, maxDur, false);
    },
    [activeChapter.durationSeconds, activeChapter.slug, duration, getAudioElement, updateChapterProgress]
  );

  const skipBackward = useCallback(
    (seconds = 15) => {
      seekTo(currentTime - seconds);
    },
    [currentTime, seekTo]
  );

  const skipForward = useCallback(
    (seconds = 15) => {
      seekTo(currentTime + seconds);
    },
    [currentTime, seekTo]
  );

  const restartChapter = useCallback(() => {
    setResumedFromTime(null);
    seekTo(0);
    const audio = getAudioElement();
    if (audio.src && audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [getAudioElement, seekTo]);

  const goToPreviousChapter = useCallback(() => {
    if (activeIndex <= 0) return;
    const prev = CHAPTERS[activeIndex - 1];
    loadChapter(prev.slug, { autoPlay: true, startAt: 0, useSavedPosition: false });
  }, [activeIndex, loadChapter]);

  const goToNextChapter = useCallback(() => {
    if (activeIndex >= CHAPTERS.length - 1) return;
    const next = CHAPTERS[activeIndex + 1];
    loadChapter(next.slug, { autoPlay: true, startAt: 0, useSavedPosition: false });
  }, [activeIndex, loadChapter]);

  const setPlaybackRate = useCallback(
    (rate) => {
      if (!PLAYBACK_SPEEDS.includes(rate)) return;
      const audio = getAudioElement();
      audio.playbackRate = rate;
      persistState((prev) => ({
        ...prev,
        playbackRate: rate,
      }));
    },
    [getAudioElement, persistState]
  );

  const setVolume = useCallback(
    (val) => {
      const clamped = Math.max(0, Math.min(1, Number(val)));
      const audio = getAudioElement();
      audio.volume = clamped;
      persistState((prev) => ({
        ...prev,
        volume: clamped,
        isMuted: clamped === 0,
      }));
    },
    [getAudioElement, persistState]
  );

  const toggleMute = useCallback(() => {
    const audio = getAudioElement();
    persistState((prev) => {
      const nextMuted = !prev.isMuted;
      const fallbackVolume = prev.volume > 0 ? prev.volume : 0.8;
      audio.volume = nextMuted ? 0 : fallbackVolume;
      return {
        ...prev,
        isMuted: nextMuted,
        volume: nextMuted ? prev.volume : fallbackVolume,
      };
    });
  }, [getAudioElement, persistState]);

  const retryLoad = useCallback(() => {
    const audio = getAudioElement();
    audio.removeAttribute('src');
    loadChapter(activeChapter.slug, { autoPlay: true, startAt: currentTime, useSavedPosition: false });
  }, [activeChapter.slug, currentTime, getAudioElement, loadChapter]);

  const resetAllProgress = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    clearPlaybackState();
    setStoredState({
      lastChapterSlug: null,
      playbackRate: 1,
      volume: 1,
      isMuted: false,
      chapters: {},
    });
    setActiveSlug(CHAPTERS[0].slug);
    setHasActivatedChapter(false);
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    setDuration(CHAPTERS[0].durationSeconds);
    setBookCompleted(false);
    setResumedFromTime(null);
    setError(null);
  }, []);

  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < CHAPTERS.length - 1;

  const getChapterStatus = useCallback(
    (slug) => {
      const entry = storedState.chapters?.[slug];
      const ch = getChapterBySlug(slug);
      const savedTime = entry && Number.isFinite(entry.currentTime) ? entry.currentTime : 0;
      const totalDur = entry?.duration || ch?.durationSeconds || 0;
      const completed = Boolean(entry?.completed);
      const isCurrent = activeChapter.slug === slug && hasActivatedChapter;
      const liveTime = isCurrent ? currentTime : savedTime;
      const liveDur = isCurrent ? duration || totalDur : totalDur;
      const progressPercent = liveDur > 0 ? Math.min(100, (liveTime / liveDur) * 100) : 0;

      return {
        savedTime: liveTime,
        duration: liveDur,
        completed,
        inProgress: !completed && liveTime > 3,
        isCurrent,
        isPlaying: isCurrent && isPlaying,
        progressPercent,
      };
    },
    [activeChapter.slug, currentTime, duration, hasActivatedChapter, isPlaying, storedState.chapters]
  );

  // Determine best chapter for "Continue Listening"
  const continueChapter = useMemo(() => {
    const slug = storedState.lastChapterSlug;
    if (slug) {
      const ch = getChapterBySlug(slug);
      if (ch) return ch;
    }
    return CHAPTERS[0];
  }, [storedState.lastChapterSlug]);

  const hasSavedHistory = useMemo(() => {
    return Object.values(storedState.chapters || {}).some(
      (item) => item && (item.completed || item.currentTime > 3)
    );
  }, [storedState.chapters]);

  const completedCount = useMemo(() => {
    return CHAPTERS.filter((ch) => storedState.chapters?.[ch.slug]?.completed).length;
  }, [storedState.chapters]);

  return {
    activeChapter,
    activeIndex,
    hasActivatedChapter,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    playbackRate: storedState.playbackRate,
    volume: storedState.volume,
    isMuted: storedState.isMuted,
    error,
    bookCompleted,
    resumedFromTime,
    hasPrevious,
    hasNext,
    continueChapter,
    hasSavedHistory,
    completedCount,
    togglePlayPause,
    playChapter,
    cueChapter,
    seekTo,
    skipBackward,
    skipForward,
    restartChapter,
    goToPreviousChapter,
    goToNextChapter,
    setPlaybackRate,
    setVolume,
    toggleMute,
    retryLoad,
    resetAllProgress,
    getChapterStatus,
    dismissResumeNotice: () => setResumedFromTime(null),
  };
}
