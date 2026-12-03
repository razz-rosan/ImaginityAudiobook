import { Sparkles } from 'lucide-react';

export default function KeyTakeaways({ chapter }) {
  const takeaways = chapter.keyTakeaways || [];

  return (
    <section
      aria-labelledby="key-takeaways-heading"
      className="mt-8 border-t border-white/10 pt-8 sm:mt-10 sm:pt-10"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#E8E655] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{chapter.numberLabel}</span>
          </div>
          <h2
            id="key-takeaways-heading"
            className="mt-1.5 font-editorial text-2xl text-white sm:text-3xl"
          >
            Key Takeaways from This Chapter
          </h2>
        </div>

        {takeaways.length > 0 && (
          <p className="text-xs font-medium text-white/50">
            {takeaways.length} core insights from the summary
          </p>
        )}
      </div>

      {chapter.summaryPending || takeaways.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center">
          <p className="text-sm text-white/60">
            Key takeaways for {chapter.title} will appear once its summary PDF is uploaded.
          </p>
        </div>
      ) : (
        <ol className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {takeaways.map((item, idx) => (
            <li
              key={`${chapter.slug}-takeaway-${idx}`}
              className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8E655]/15 text-xs font-bold tabular-nums text-[#E8E655] ring-1 ring-[#E8E655]/30">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-odia min-w-0 break-words text-[15px] font-semibold leading-snug text-white">
                  {item.title}
                </h3>
              </div>
              <p className="font-odia mt-3 break-words text-[14px] leading-[1.82] text-white/75 sm:text-[13.5px]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
