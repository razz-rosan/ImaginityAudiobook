import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ListMusic,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BOOK_INFO, CHAPTERS } from '../data/chapters';
import { PLAYBACK_SPEEDS } from '../hooks/useAudioPlayer';
import { usePlayer } from '../context/AudioPlayerContext';
import { formatTime } from '../utils/formatTime';
import ProgressBar from './ProgressBar';

export default function AudioPlayer() {
  const navigate = useNavigate();
  const [showChapterDrawer, setShowChapterDrawer] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  const {
    activeChapter,
    activeIndex,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    playbackRate,
    volume,
    isMuted,
    error,
    bookCompleted,
    resumedFromTime,
    hasPrevious,
    hasNext,
    togglePlayPause,
    playChapter,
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
    dismissResumeNotice,
  } = usePlayer();

  // Keyboard shortcuts while on player screen
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.code === 'Space' && tag !== 'button') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowLeft' && e.target?.getAttribute('role') !== 'slider') {
        e.preventDefault();
        skipBackward(15);
      } else if (e.code === 'ArrowRight' && e.target?.getAttribute('role') !== 'slider') {
        e.preventDefault();
        skipForward(15);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [skipBackward, skipForward, togglePlayPause]);

  const handlePrevious = () => {
    if (!hasPrevious) return;
    const prev = CHAPTERS[activeIndex - 1];
    goToPreviousChapter();
    navigate(`/player/${prev.slug}`, { replace: true });
  };

  const handleNext = () => {
    if (!hasNext) return;
    const next = CHAPTERS[activeIndex + 1];
    goToNextChapter();
    navigate(`/player/${next.slug}`, { replace: true });
  };

  const handleJumpToChapter = (slug) => {
    setShowChapterDrawer(false);
    playChapter(slug, { useSavedPosition: true });
    navigate(`/player/${slug}`, { replace: true });
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-neutral-950 text-white">
      {/* Dark Blurred Gradient Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={activeChapter.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-125 object-cover opacity-25 blur-3xl saturate-150 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/75 via-neutral-950/85 to-black" />
        <div
          className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[130px]"
          style={{ background: '#E8E655' }}
        />
      </div>

      {/* Top Navigation Row */}
      <header className="relative z-20 mx-auto flex w-full max-w-3xl items-center justify-between px-4 pt-5 pb-2 sm:px-6">
        <Link
          to="/chapters"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Chapters</span>
        </Link>

        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">
            Part {activeIndex + 1} of {CHAPTERS.length}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowChapterDrawer((v) => !v)}
          aria-label="Switch chapter"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <ListMusic className="h-4 w-4" />
          <span className="hidden sm:inline">Tracks</span>
        </button>
      </header>

      {/* Main Centered Player Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-6 sm:px-6">
        {/* Centered Artwork */}
        <div className="relative w-full max-w-[260px] sm:max-w-[310px]">
          <div
            className={`absolute -inset-4 rounded-3xl opacity-25 blur-2xl transition-opacity duration-700 ${
              isPlaying ? 'opacity-40' : 'opacity-20'
            }`}
            style={{ background: '#E8E655' }}
          />
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/15 bg-neutral-900 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)]">
            <img
              src={activeChapter.image}
              alt={`${activeChapter.title} artwork`}
              onError={(e) => {
                e.currentTarget.src = BOOK_INFO.coverImage;
              }}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Title & Book Info */}
        <div className="mt-7 w-full text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E8E655] uppercase">
            {BOOK_INFO.title} · {BOOK_INFO.author}
          </p>
          <h1 className="mt-2 font-editorial text-3xl tracking-tight text-white sm:text-4xl">
            {activeChapter.title}
          </h1>
          {activeChapter.description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/60 sm:text-sm">
              {activeChapter.description}
            </p>
          )}
        </div>

        {/* Saved Resume Prompt / Notice */}
        {resumedFromTime !== null && resumedFromTime > 5 && !error && !bookCompleted && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-white/90 backdrop-blur-md">
            <span>
              {isPlaying
                ? `Resumed at ${formatTime(resumedFromTime)}`
                : `Saved position at ${formatTime(resumedFromTime)}`}
            </span>
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlayPause}
                className="font-semibold text-[#E8E655] hover:underline cursor-pointer"
              >
                Resume
              </button>
            )}
            <span className="text-white/30">·</span>
            <button
              type="button"
              onClick={restartChapter}
              className="text-white/75 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Start Over
            </button>
            <button
              type="button"
              onClick={dismissResumeNotice}
              aria-label="Dismiss resume notice"
              className="ml-1 text-white/45 hover:text-white cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Audio Error Feedback */}
        {error && (
          <div
            role="alert"
            className="mt-5 flex w-full items-start gap-3 rounded-xl border border-red-400/30 bg-red-950/60 p-3.5 text-left text-xs text-red-100 backdrop-blur-md"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
            <div className="flex-1">
              <p className="font-medium">{error}</p>
            </div>
            <button
              type="button"
              onClick={retryLoad}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Book Completion Message */}
        {bookCompleted && (
          <div className="mt-5 w-full rounded-2xl border border-[#E8E655]/35 bg-[#E8E655]/10 p-4 text-center backdrop-blur-md">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#E8E655] uppercase">
              <CheckCircle2 className="h-4 w-4" />
              <span>Audiobook Complete</span>
            </div>
            <p className="mt-1.5 text-sm text-white/90">
              You have finished listening to <span className="font-semibold">{BOOK_INFO.title}</span> by{' '}
              {BOOK_INFO.author}.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => handleJumpToChapter(CHAPTERS[0].slug)}
                className="rounded-full bg-[#E8E655] px-4 py-1.5 text-xs font-bold text-neutral-950 hover:bg-[#f2f078] cursor-pointer"
              >
                Listen Again
              </button>
              <Link
                to="/chapters"
                className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                All Chapters
              </Link>
            </div>
          </div>
        )}

        {/* Progress / Seek Bar */}
        <div className="mt-7 w-full">
          <ProgressBar
            currentTime={currentTime}
            duration={duration}
            onSeek={seekTo}
            disabled={Boolean(error)}
          />
        </div>

        {/* Primary Transport Controls */}
        <div className="mt-5 flex w-full items-center justify-between gap-2 sm:justify-center sm:gap-6">
          {/* Previous Chapter */}
          <button
            type="button"
            onClick={handlePrevious}
            disabled={!hasPrevious}
            aria-label="Previous chapter"
            title={hasPrevious ? `Previous: ${CHAPTERS[activeIndex - 1].title}` : 'No previous chapter'}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-all hover:bg-white/10 hover:text-white disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
          >
            <SkipBack className="h-5 w-5 fill-current" />
          </button>

          {/* Rewind 15s */}
          <button
            type="button"
            onClick={() => skipBackward(15)}
            aria-label="Rewind 15 seconds"
            title="Rewind 15 seconds"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/90 transition-all hover:bg-white/15 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" />
            <span className="absolute text-[9px] font-bold tracking-tighter translate-y-[1px]">
              15
            </span>
          </button>

          {/* Large Circular Play / Pause */}
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            className="flex h-18 w-18 items-center justify-center rounded-full bg-white text-neutral-950 shadow-[0_12px_35px_rgba(255,255,255,0.22)] transition-all hover:scale-105 hover:bg-[#E8E655] active:scale-95 cursor-pointer sm:h-20 sm:w-20"
          >
            {isLoading ? (
              <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-neutral-950 border-t-transparent" />
            ) : isPlaying ? (
              <Pause className="h-8 w-8 fill-current" />
            ) : (
              <Play className="h-8 w-8 fill-current translate-x-0.5" />
            )}
          </button>

          {/* Forward 15s */}
          <button
            type="button"
            onClick={() => skipForward(15)}
            aria-label="Forward 15 seconds"
            title="Forward 15 seconds"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/90 transition-all hover:bg-white/15 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <RotateCw className="h-5 w-5" />
            <span className="absolute text-[9px] font-bold tracking-tighter translate-y-[1px]">
              15
            </span>
          </button>

          {/* Next Chapter */}
          <button
            type="button"
            onClick={handleNext}
            disabled={!hasNext}
            aria-label="Next chapter"
            title={hasNext ? `Next: ${CHAPTERS[activeIndex + 1].title}` : 'Final chapter'}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-all hover:bg-white/10 hover:text-white disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
          >
            <SkipForward className="h-5 w-5 fill-current" />
          </button>
        </div>

        {/* Secondary Controls: Playback Speed & Volume */}
        <div className="mt-8 flex w-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          {/* Speed Selector */}
          <div className="relative flex items-center justify-between sm:justify-start gap-2">
            <span className="text-xs font-medium text-white/55">Speed</span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSpeedMenu((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={showSpeedMenu}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tabular-nums text-white hover:bg-white/20 cursor-pointer"
              >
                <span>{playbackRate}x</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/70" />
              </button>

              {showSpeedMenu && (
                <div
                  role="listbox"
                  aria-label="Playback speed"
                  className="absolute bottom-full left-0 mb-2 flex flex-wrap gap-1 rounded-xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-xl min-w-[210px] z-30"
                >
                  {PLAYBACK_SPEEDS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      role="option"
                      aria-selected={playbackRate === rate}
                      onClick={() => {
                        setPlaybackRate(rate);
                        setShowSpeedMenu(false);
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        playbackRate === rate
                          ? 'bg-[#E8E655] text-neutral-950'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Volume Slider */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-white/60" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <div className="relative flex flex-1 items-center sm:w-28">
              <div className="pointer-events-none absolute inset-x-0 h-1 rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                />
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Volume"
                className="alchemy-range relative z-10 w-full"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Slide-up Chapter Switcher Drawer */}
      {showChapterDrawer && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center p-0 sm:p-4"
          onClick={() => setShowChapterDrawer(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-2xl border border-white/15 bg-neutral-900 p-5 text-white shadow-2xl max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-sm font-bold tracking-wide uppercase">All Audio Sections</h2>
                <p className="text-xs text-white/50">{BOOK_INFO.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowChapterDrawer(false)}
                className="rounded-full px-3 py-1 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="mt-3 space-y-1.5 overflow-y-auto pr-1">
              {CHAPTERS.map((ch) => {
                const isActive = ch.slug === activeChapter.slug;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleJumpToChapter(ch.slug)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E8E655] text-neutral-950 font-semibold'
                        : 'hover:bg-white/10 text-white/85'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isActive ? 'text-neutral-900' : 'text-white/45'
                        }`}
                      >
                        {String(ch.id).padStart(2, '0')}
                      </span>
                      <span className="truncate text-sm">{ch.title}</span>
                    </div>
                    <span
                      className={`text-xs tabular-nums ${
                        isActive ? 'text-neutral-900' : 'text-white/50'
                      }`}
                    >
                      {formatTime(ch.durationSeconds)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
