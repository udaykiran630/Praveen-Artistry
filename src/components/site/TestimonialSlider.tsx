import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { Testimonial } from "@/lib/site.functions";

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const count = items.length;
  useEffect(() => {
    if (count < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % count), 7000);
    return () => clearInterval(t);
  }, [count]);
  const item = items[i];
  if (!item) return null;

  return (
    <div className="nvj-bento-card relative mx-auto max-w-3xl p-8 text-center md:p-12">
      <span className="block font-display text-6xl leading-none text-[#FBC44B]/70" aria-hidden>
        &ldquo;
      </span>
      <div className="relative min-h-[200px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6 }}
          >
            <blockquote className="text-xl leading-relaxed text-slate-200 md:text-2xl">
              {item.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-4">
              {item.photo_url && (
                <img src={item.photo_url} alt="" className="h-12 w-12 rounded-full border border-[#FBC44B]/50 object-cover" />
              )}
              <span className="text-left">
                <span className="block font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {item.name}
                </span>
                {item.course && <span className="mt-1 block text-xs font-medium text-[#FBC44B]">{item.course}</span>}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {count > 1 && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => setI((v) => (v - 1 + count) % count)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FBC44B]/40 bg-white/[0.04] text-[#FBC44B] transition-colors hover:bg-[#FBC44B] hover:text-[#040D1E]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {items.map((t, k) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-1 rounded-full transition-all ${k === i ? "w-8 bg-[#FBC44B]" : "w-4 bg-slate-500/40"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setI((v) => (v + 1) % count)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FBC44B]/40 bg-white/[0.04] text-[#FBC44B] transition-colors hover:bg-[#FBC44B] hover:text-[#040D1E]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
