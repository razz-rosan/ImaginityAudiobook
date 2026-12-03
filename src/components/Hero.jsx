import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Headphones, Play } from 'lucide-react';
import { BOOK_INFO, CHAPTERS } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';

export default function Hero() {
  const { hasSavedHistory, continueChapter } = usePlayer();

  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      {/* Dramatic blurred photographic/cover backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={BOOK_INFO.coverImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-110 object-cover opacity-20 blur-3xl saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/75 via-neutral-950/85 to-neutral-950" />
        <div
          className="absolute -top-24 right-0 h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]"
          style={{ background: '#E8E655' }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Book Cover (Clickable -> Chapter Listing) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <Link
              to="/chapters"
              aria-label={`Browse chapters for ${BOOK_INFO.title}`}
              className="group relative block w-64 sm:w-80 lg:w-full max-w-[360px]"
            >
              <div
                className="absolute -inset-3 rounded-2xl opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-55"
                style={{ background: '#E8E655' }}
              />
              <div className="relative overflow-hidden rounded-xl border border-white/15 bg-neutral-900 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-1.5">
                <img
                  src={BOOK_INFO.coverImage}
                  alt={`${BOOK_INFO.title} by ${BOOK_INFO.author} book cover`}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-xs font-medium tracking-wide text-white">
                    View all {CHAPTERS.length} parts
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#E8E655]" />
                </div>
              </div>
            </Link>
          </div>

          {/* Editorial Title & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#E8E655] uppercase backdrop-blur-sm">
              <Headphones className="h-3.5 w-3.5" />
              <span>Unabridged Audiobook Edition</span>
            </div>

            <h1 className="mt-6 font-editorial text-4xl min-[380px]:text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {BOOK_INFO.title}
            </h1>

            <p className="mt-4 text-lg font-medium leading-snug text-neutral-200 sm:text-xl">
              {BOOK_INFO.subtitle}
            </p>

            <p className="mt-4 text-sm font-medium tracking-wide text-neutral-400">
              By <span className="text-white">{BOOK_INFO.author}</span> · {BOOK_INFO.authorRole}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 mx-auto lg:mx-0">
              {BOOK_INFO.shortDescription}
            </p>

            {/* Quick metadata pills */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-300 lg:justify-start">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#E8E655]" />
                <span>{CHAPTERS.length} Audio Sections (Intro, Ch 1–7, Conclusion)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#E8E655]" />
                <span>5 hr 01 min total</span>
              </span>
            </div>

            {/* Primary CTA */}
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/chapters"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#E8E655] px-8 py-4 text-sm font-bold tracking-wide text-neutral-950 shadow-lg shadow-[#E8E655]/15 transition-all hover:bg-[#f2f078] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Listen Now</span>
              </Link>

              {hasSavedHistory && (
                <Link
                  to={`/player/${continueChapter.slug}`}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  <span>Resume: {continueChapter.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
