import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Play } from 'lucide-react';
import { BOOK_INFO, CHAPTERS } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';
import Navbar from '../components/Navbar';
import ChapterList from '../components/ChapterList';
import Footer from '../components/Footer';

export default function Chapters() {
  const { continueChapter, playChapter, hasSavedHistory } = usePlayer();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar variant="light" />

      <main className="flex-1">
        {/* Editorial Book Banner */}
        <section className="border-b border-neutral-200 bg-[#FAF9F5]">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-neutral-500 uppercase hover:text-neutral-950 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Book</span>
            </Link>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              <img
                src={BOOK_INFO.coverImage}
                alt={`${BOOK_INFO.title} cover`}
                className="h-36 w-28 shrink-0 rounded-xl object-cover shadow-md ring-1 ring-neutral-200 sm:h-40 sm:w-32"
              />

              <div className="flex-1">
                <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                  {BOOK_INFO.author}
                </p>
                <h1 className="mt-1 font-editorial text-4xl text-neutral-950 sm:text-5xl">
                  {BOOK_INFO.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 max-w-xl">
                  {BOOK_INFO.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-500">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-neutral-800" />
                    <span>{CHAPTERS.length} Audio Parts</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-neutral-800" />
                    <span>5 hr 01 min</span>
                  </span>
                </div>

                <div className="mt-5">
                  <Link
                    to={`/player/${continueChapter.slug}`}
                    onClick={() => playChapter(continueChapter.slug)}
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>
                      {hasSavedHistory
                        ? `Continue: ${continueChapter.title}`
                        : `Start ${CHAPTERS[0].title}`}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Listings */}
        <ChapterList />
      </main>

      <Footer />
    </div>
  );
}
