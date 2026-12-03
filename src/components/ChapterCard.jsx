import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Disc3, FileText, Pause, Play } from 'lucide-react';
import { usePlayer } from '../context/AudioPlayerContext';
import { formatTime } from '../utils/formatTime';

export default function ChapterCard({ chapter, index }) {
  const navigate = useNavigate();
  const { getChapterStatus, playChapter, togglePlayPause } = usePlayer();
  const status = getChapterStatus(chapter.slug);

  const handleCardClick = () => {
    if (status.isCurrent) {
      navigate(`/player/${chapter.slug}`);
      return;
    }
    playChapter(chapter.slug, { useSavedPosition: !status.completed });
    navigate(`/player/${chapter.slug}`);
  };

  const handlePlayButtonClick = (e) => {
    e.stopPropagation();
    if (status.isCurrent) {
      togglePlayPause();
      navigate(`/player/${chapter.slug}`);
      return;
    }
    playChapter(chapter.slug, { useSavedPosition: !status.completed });
    navigate(`/player/${chapter.slug}`);
  };

  const remainingSeconds = Math.max(0, (status.duration || chapter.durationSeconds) - status.savedTime);

  return (
    <article
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${chapter.title} audio player`}
      className={`group relative flex flex-col gap-4 rounded-2xl border p-4 transition-all duration-200 sm:flex-row sm:items-center sm:gap-6 sm:p-5 cursor-pointer ${
        status.isCurrent
          ? 'border-neutral-950 bg-[#FAF9F5] shadow-md'
          : 'border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/70 hover:shadow-sm'
      }`}
    >
      {/* Chapter Artwork */}
      <div className="flex items-center gap-4 sm:gap-5">
        <span className="hidden w-6 text-center text-xs font-semibold tabular-nums text-neutral-400 sm:block">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100 ring-1 ring-neutral-200 sm:h-24 sm:w-24">
          <img
            src={chapter.image}
            alt={chapter.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {status.isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/45">
              <Disc3 className="h-6 w-6 animate-spin text-[#E8E655]" />
            </div>
          )}
        </div>
      </div>

      {/* Chapter Details */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="uppercase tracking-wider text-neutral-500">
            {chapter.numberLabel}
          </span>

          {status.isPlaying && (
            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-950 px-2.5 py-0.5 text-[11px] font-semibold text-[#E8E655]">
              Playing
            </span>
          )}

          {!status.isPlaying && status.isCurrent && (
            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-900">
              Current
            </span>
          )}

          {status.completed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3 w-3" />
              Completed
            </span>
          )}

          {!status.completed && status.inProgress && (
            <span className="inline-flex items-center rounded-full bg-[#E8E655]/45 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-900">
              {formatTime(remainingSeconds)} left
            </span>
          )}

          {chapter.summaryPdf && (
            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
              <FileText className="h-3 w-3" />
              Summary + PDF
            </span>
          )}
        </div>

        <h3 className="mt-1.5 text-lg font-bold text-neutral-950 group-hover:text-neutral-700 transition-colors">
          {chapter.title}
        </h3>

        {chapter.description && (
          <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{chapter.description}</p>
        )}

        {/* Inline subtle progress bar if started */}
        {status.inProgress && !status.completed && (
          <div className="mt-3 max-w-sm">
            <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-neutral-950 transition-all"
                style={{ width: `${status.progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Duration & Dedicated Play Button */}
      <div className="flex items-center justify-between gap-4 border-t border-neutral-100 pt-3 sm:border-t-0 sm:pt-0 sm:justify-end">
        <span className="text-xs font-medium tabular-nums text-neutral-500 sm:text-sm">
          {formatTime(status.duration || chapter.durationSeconds)}
        </span>

        <button
          type="button"
          onClick={handlePlayButtonClick}
          aria-label={status.isPlaying ? `Pause ${chapter.title}` : `Play ${chapter.title}`}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer ${
            status.isCurrent
              ? 'bg-neutral-950 text-[#E8E655] shadow-md hover:scale-105'
              : 'bg-neutral-100 text-neutral-900 group-hover:bg-neutral-950 group-hover:text-white'
          }`}
        >
          {status.isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current translate-x-0.5" />
          )}
        </button>
      </div>
    </article>
  );
}
