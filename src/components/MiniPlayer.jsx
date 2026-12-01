import { Link, useLocation } from 'react-router-dom';
import { Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import { usePlayer } from '../context/AudioPlayerContext';
import { formatTime } from '../utils/formatTime';

export default function MiniPlayer() {
  const location = useLocation();
  const {
    activeChapter,
    hasActivatedChapter,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    togglePlayPause,
    skipBackward,
  } = usePlayer();

  // Do not show mini-player on the dedicated player screen or before a chapter is activated
  if (!hasActivatedChapter || location.pathname.startsWith('/player')) {
    return null;
  }

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-neutral-950/95 text-white backdrop-blur-xl shadow-2xl">
      {/* Hairline progress bar at top edge */}
      <div className="h-0.5 w-full bg-white/10">
        <div className="h-full bg-[#E8E655] transition-all duration-200" style={{ width: `${pct}%` }} />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          to={`/player/${activeChapter.slug}`}
          className="flex min-w-0 flex-1 items-center gap-3 group"
        >
          <img
            src={activeChapter.image}
            alt={activeChapter.title}
            className="h-10 w-10 shrink-0 rounded-md object-cover ring-1 ring-white/15"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white group-hover:text-[#E8E655] transition-colors">
              {activeChapter.title}
            </p>
            <p className="truncate text-xs text-neutral-400 tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => skipBackward(15)}
            aria-label="Rewind 15 seconds"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            title="Rewind 15s"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E8E655] text-neutral-950 hover:bg-[#f1ef72] transition-transform active:scale-95 cursor-pointer"
          >
            {isLoading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-950 border-t-transparent" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-0.5" />
            )}
          </button>

          <Link
            to={`/player/${activeChapter.slug}`}
            aria-label="Open full audio player"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
            title="Open Full Player"
          >
            <Maximize2 className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
