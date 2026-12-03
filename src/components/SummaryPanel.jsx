import { useEffect, useRef } from 'react';
import { BookOpenText, ExternalLink, FileText } from 'lucide-react';

export default function SummaryPanel({ chapter }) {
  const scrollContainerRef = useRef(null);

  // Reset independent scroll position cleanly when switching chapters
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [chapter.slug]);

  return (
    <section
      aria-labelledby="chapter-summary-heading"
      className="flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-6"
    >
      {/* Header with View Original PDF action */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#E8E655] uppercase">
            <BookOpenText className="h-3.5 w-3.5 shrink-0" />
            <span>Reading Companion</span>
          </div>
          <h2 id="chapter-summary-heading" className="mt-1.5 font-editorial text-2xl text-white sm:text-3xl">
            Chapter Summary
          </h2>
          <p className="mt-0.5 break-words text-xs text-white/55">{chapter.title}</p>
        </div>

        {chapter.summaryPdf && (
          <a
            href={chapter.summaryPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E8E655]/50 hover:bg-[#E8E655] hover:text-neutral-950 sm:w-auto"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span>View Original PDF</span>
            <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
          </a>
        )}
      </div>

      {/* Scrollable Summary Content */}
      <div
        ref={scrollContainerRef}
        className="mt-4 flex-1 lg:max-h-[540px] lg:overflow-y-auto alchemy-scroll lg:pr-3"
      >
        {chapter.summaryPending || chapter.summary.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-center sm:p-6">
            <FileText className="mx-auto h-7 w-7 text-white/35" />
            <p className="mt-3 text-sm font-semibold text-white/90">
              Summary PDF not yet uploaded for {chapter.numberLabel}
            </p>
            <p className="mt-1.5 break-words text-xs leading-relaxed text-white/55 max-w-md mx-auto">
              Audio playback is available as normal. Once the summary PDF for{' '}
              <span className="text-white/80">{chapter.title}</span> is added to{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px]">public/summaries/</code> and linked in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px]">src/data/chapters.js</code>, the
              extracted summary and PDF link will appear here.
            </p>
          </div>
        ) : (
          <div className="font-odia space-y-4 break-words text-[15px] leading-[1.88] text-white/85">
            {chapter.summary.map((paragraph, idx) => (
              <p key={`${chapter.slug}-p-${idx}`}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
