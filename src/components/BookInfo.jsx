import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Headphones, Play, Sparkles } from 'lucide-react';
import { BOOK_INFO, CHAPTERS } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';
import { formatDurationLabel, formatTime } from '../utils/formatTime';

export default function BookInfo() {
  const navigate = useNavigate();
  const { continueChapter, getChapterStatus, playChapter, completedCount } = usePlayer();
  const continueStatus = getChapterStatus(continueChapter.slug);

  const highlightChapters = CHAPTERS.slice(0, 4);

  const handleContinueClick = () => {
    playChapter(continueChapter.slug, {
      useSavedPosition: !continueStatus.completed,
    });
    navigate(`/player/${continueChapter.slug}`);
  };

  return (
    <div className="bg-white">
      {/* 1. Featured Book Introduction & 2. Book Information */}
      <section id="about-book" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              About This Audiobook
            </span>
            <h2 className="mt-3 font-editorial text-3xl text-neutral-950 sm:text-4xl lg:text-5xl leading-tight">
              The curious science of turning logic upside down.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-neutral-600 sm:text-lg">
              {BOOK_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                <Sparkles className="h-4 w-4 text-neutral-900" />
                <span>Edition Specifications</span>
              </div>
              <dl className="mt-6 divide-y divide-neutral-200">
                {BOOK_INFO.details.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                    <dt className="text-sm text-neutral-500">{item.label}</dt>
                    <dd className="text-sm font-semibold text-neutral-950">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <Link
                  to="/chapters"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <span>Browse All {CHAPTERS.length} Sections</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured / Continue Listening Section */}
      <section className="border-y border-neutral-200/80 bg-[#FAF9F5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                {continueStatus.inProgress ? 'Continue Listening' : 'Featured Starting Point'}
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-neutral-950 sm:text-4xl">
                {continueStatus.inProgress
                  ? `Pick up where you left off`
                  : `Begin with the ${continueChapter.title}`}
              </h2>
            </div>
            {completedCount > 0 && (
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>
                  {completedCount} of {CHAPTERS.length} sections completed
                </span>
              </p>
            )}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <div className="grid items-center gap-6 p-5 sm:p-8 md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                <img
                  src={continueChapter.image}
                  alt={continueChapter.title}
                  loading="lazy"
                  className="aspect-square w-full max-w-[220px] mx-auto rounded-xl object-cover ring-1 ring-neutral-200"
                />
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                  <span className="rounded-full bg-[#E8E655]/50 px-2.5 py-1 text-neutral-950">
                    Part {continueChapter.id} of {CHAPTERS.length}
                  </span>
                  <span>·</span>
                  <span>{formatDurationLabel(continueChapter.durationSeconds)}</span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                  {continueChapter.title}
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {continueChapter.description}
                </p>

                {continueStatus.inProgress && (
                  <div className="mt-5 max-w-md">
                    <div className="flex justify-between text-xs font-medium text-neutral-500 tabular-nums mb-1.5">
                      <span>{formatTime(continueStatus.savedTime)} listened</span>
                      <span>{formatTime(continueStatus.duration)}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                      <div
                        className="h-full rounded-full bg-neutral-950"
                        style={{ width: `${continueStatus.progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleContinueClick}
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>
                      {continueStatus.inProgress
                        ? `Resume (${formatTime(continueStatus.savedTime)})`
                        : `Play ${continueChapter.title}`}
                    </span>
                  </button>

                  <Link
                    to="/chapters"
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
                  >
                    <span>All Chapters</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Chapter Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Chapter Highlights
            </span>
            <h2 className="mt-2 font-editorial text-3xl text-neutral-950 sm:text-4xl">
              Inside the Audiobook
            </h2>
          </div>
          <Link
            to="/chapters"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors"
          >
            <span>View all {CHAPTERS.length} parts</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlightChapters.map((chapter) => {
            const status = getChapterStatus(chapter.slug);
            return (
              <Link
                key={chapter.id}
                to={`/player/${chapter.slug}`}
                onClick={() => playChapter(chapter.slug)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-neutral-100">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white shadow-md transition-transform group-hover:scale-110">
                    <Play className="h-4 w-4 fill-current translate-x-0.5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-medium text-neutral-500">
                    <span className="uppercase tracking-wider">{chapter.numberLabel}</span>
                    <span className="tabular-nums">{formatTime(chapter.durationSeconds)}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-neutral-950 group-hover:text-neutral-700">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-neutral-600">
                    {chapter.description}
                  </p>
                  {status.completed && (
                    <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-neutral-950 p-8 text-white sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8E655] text-neutral-950">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Ready to start listening?</h3>
              <p className="mt-1 text-sm text-neutral-300">
                Explore the complete {CHAPTERS.length}-part audio tracklist and pick up anytime in your browser.
              </p>
            </div>
          </div>
          <Link
            to="/chapters"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#E8E655] px-6 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-[#f2f078]"
          >
            <span>Open Chapter List</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
