import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { GOOGLE_SHARE_URL, STUDIO_HOURS } from "@/lib/brand";
import type { Testimonial } from "@/lib/site.functions";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STUDIO_REVIEW_HIGHLIGHTS = [
  {
    title: "Bridal & HD Finish",
    category: "Bridal Makeovers",
    quote:
      "Clients highlight the long-lasting, natural HD skin finish, traditional South Indian bridal detailing, and calm, punctual studio preparation for Muhurtham mornings.",
  },
  {
    title: "Hands-On Academy Guidance",
    category: "Makeup School",
    quote:
      "Students value personal one-on-one attention, practical live-model practice sessions, and step-by-step guidance from fundamentals to complete bridal styling.",
  },
  {
    title: "Welcoming Studio & Location",
    category: "Rajamahendravaram",
    quote:
      "Praised for a clean, professional studio environment conveniently located opposite Temple Street Park in Venkateswara Nagar, open daily 7:00 AM – 9:00 PM.",
  },
] as const;

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function GoogleReviewsSection({ items = [] }: { items?: Testimonial[] }) {
  return (
    <section
      className="relative overflow-hidden border-y border-[#FBC44B]/20 py-24 md:py-28"
      style={{
        background:
          "radial-gradient(circle at 50% 15%, rgba(13, 35, 76, 0.72) 0%, rgba(7, 27, 56, 0.65) 45%, rgba(4, 13, 30, 0.45) 100%)",
      }}
    >
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/12 px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
              <GoogleGIcon className="h-4 w-4 shrink-0" />
              <span>Google Business Reviews</span>
            </div>
            <SectionHeading
              eyebrow="Verified Feedback"
              title="Trusted by"
              accent="brides & students."
            />
          </div>

          <Reveal className="flex flex-wrap items-center gap-5 rounded-[14px] border border-[#FBC44B]/25 bg-[#0B2246]/75 px-6 py-4 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.45),0_0_25px_rgba(251,196,75,0.1)]">
            <div className="flex flex-col">
              <span className="font-display text-3xl font-extrabold leading-none text-white drop-shadow-[0_0_16px_rgba(251,196,75,0.35)]">
                4.7
              </span>
              <div className="my-1.5 flex items-center gap-0.5 text-[#FBBC04]" aria-label="4.7 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                ))}
              </div>
              <span className="text-[11px] font-medium text-slate-400">Rated on Local Listings</span>
            </div>
            <div className="h-12 w-px bg-white/12" />
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Studio Profile
              </span>
              <span className="text-[11px] text-slate-400">{STUDIO_HOURS}</span>
              <a
                href={GOOGLE_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#FBC44B] hover:underline"
              >
                Read &amp; Review on Google <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.length > 0
            ? items.slice(0, 3).map((t, i) => (
                <Reveal key={t.id} delay={i * 0.08} className="nvj-bento-card flex flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[#FBBC04]">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                        ))}
                      </div>
                      <GoogleGIcon className="h-4 w-4" />
                    </div>
                    <p className="mt-4 text-[14.5px] leading-[1.75] text-slate-200">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-bold uppercase tracking-wider text-white">{t.name}</p>
                    {t.course && <p className="mt-0.5 text-xs text-[#FBC44B]">{t.course}</p>}
                  </div>
                </Reveal>
              ))
            : STUDIO_REVIEW_HIGHLIGHTS.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08} className="nvj-bento-card flex flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[#FBBC04]">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                        ))}
                      </div>
                      <GoogleGIcon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold uppercase tracking-[0.03em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.75] text-slate-300">{item.quote}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#FBC44B]">
                      {item.category}
                    </span>
                    <a
                      href={GOOGLE_SHARE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-300 transition-colors hover:text-[#FBC44B]"
                    >
                      Google <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
