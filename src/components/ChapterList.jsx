import { useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';
import ChapterCard from './ChapterCard';

const FILTERS = [
  { id: 'all', label: 'All Sections' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

export default function ChapterList() {
  const [filter, setFilter] = useState('all');
  const { getChapterStatus, completedCount } = usePlayer();

  const filteredChapters = CHAPTERS.filter((chapter) => {
    const status = getChapterStatus(chapter.slug);
    if (filter === 'in_progress') return status.inProgress && !status.completed;
    if (filter === 'completed') return status.completed;
    return true;
  });

  const overallPercent = Math.round((completedCount / CHAPTERS.length) * 100);

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Filter & Progress Bar */}
      <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter chapters">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-neutral-950 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-neutral-500">
          <span className="tabular-nums">
            {completedCount}/{CHAPTERS.length} completed ({overallPercent}%)
          </span>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-neutral-950 transition-all"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapter Rows */}
      {filteredChapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-14 text-center">
          <p className="text-sm font-medium text-neutral-700">
            No sections match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-3 text-xs font-semibold text-neutral-950 underline underline-offset-4 cursor-pointer"
          >
            Show all {CHAPTERS.length} sections
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredChapters.map((chapter) => {
            const originalIndex = CHAPTERS.findIndex((c) => c.id === chapter.id);
            return <ChapterCard key={chapter.id} chapter={chapter} index={originalIndex} />;
          })}
        </div>
      )}
    </section>
  );
}
