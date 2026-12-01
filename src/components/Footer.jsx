import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { BOOK_INFO, CHAPTERS } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';

export default function Footer() {
  const { hasSavedHistory, resetAllProgress, hasActivatedChapter } = usePlayer();

  return (
    <footer
      className={`border-t border-neutral-200 bg-neutral-50 text-neutral-600 ${
        hasActivatedChapter ? 'pb-20' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold tracking-wider text-neutral-950 uppercase">
              {BOOK_INFO.title}
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              {BOOK_INFO.author} · {CHAPTERS.length} Audio Sections
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link to="/" className="hover:text-neutral-950 transition-colors">
              Home
            </Link>
            <Link to="/chapters" className="hover:text-neutral-950 transition-colors">
              Chapters
            </Link>
            <Link to="/player/introduction" className="hover:text-neutral-950 transition-colors">
              Audio Player
            </Link>
            {hasSavedHistory && (
              <button
                type="button"
                onClick={resetAllProgress}
                className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Progress</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200/80 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-neutral-400">
          <p>{BOOK_INFO.subtitle}</p>
          <p>Playback progress saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
