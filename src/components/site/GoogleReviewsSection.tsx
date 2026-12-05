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
  {
    title: "Traditional & Modern Looks",
    category: "Hair & Draping",
    quote:
      "Consistent appreciation for neat saree draping, authentic South Indian poola jada hairstyling, sculpted reception buns, and customized jewellery pairing.",
  },
  {
    title: "Personalised Trials & Care",
    category: "Bridal Consultations",
    quote:
      "Brides commend pre-bridal skin prep tips, calm shade matching, and attentive adjustments tailored cleanly to outfit colors and lighting.",
  },
  {
    title: "Career-Ready Confidence",
    category: "Alumni Support",
    quote:
      "Graduates leave ready for independent bridal bookings with kit guidance, speed-building practice, and ongoing mentor feedback from the studio team.",
  },
] as const;

type ReviewCardEntry = {
  id: string;
  heading?: string;
  quote: string;
  footerLabel: string;
  footerSub?: string | null;
  href?: string;
};

function ReviewMarqueeCard({ entry }: { entry: ReviewCardEntry }) {
  return (
    <article className="nvj-bento-card flex w-64 shrink-0 flex-col justify-between p-4 sm:w-80 sm:p-6 lg:w-95 lg:p-7">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5 text-[#FBBC04]">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="h-3 w-3 fill-[#FBBC04] text-[#FBBC04] sm:h-3.5 sm:w-3.5" />
            ))}
          </div>
          <GoogleGIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </div>
        {entry.heading && (
          <h3 className="mt-3 font-display text-sm font-bold uppercase tracking-[0.03em] text-white sm:mt-4 sm:text-base">
            {entry.heading}
          </h3>
        )}
        <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.75]">
          {entry.quote}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 sm:mt-6 sm:pt-4">
        <div className="min-w-0">
          <span className="block truncate font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#FBC44B] sm:text-[11px]">
            {entry.footerLabel}
          </span>
          {entry.footerSub && <p className="mt-0.5 truncate text-[11px] text-slate-400 sm:text-xs">{entry.footerSub}</p>}
        </div>
        {entry.href && (
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-300 transition-colors hover:text-[#FBC44B] sm:text-xs"
          >
            Google <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}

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
  const entries: ReviewCardEntry[] =
    items.length > 0
      ? [
          ...items.map((t) => ({
            id: `review-${t.id}`,
            quote: `“${t.quote}”`,
            footerLabel: t.name,
            footerSub: t.course,
          })),
          ...STUDIO_REVIEW_HIGHLIGHTS.slice(0, Math.max(0, 6 - items.length)).map((item) => ({
            id: `highlight-${item.title}`,
            heading: item.title,
            quote: item.quote,
            footerLabel: item.category,
            href: GOOGLE_SHARE_URL,
          })),
        ]
      : STUDIO_REVIEW_HIGHLIGHTS.map((item) => ({
          id: `highlight-${item.title}`,
          heading: item.title,
          quote: item.quote,
          footerLabel: item.category,
          href: GOOGLE_SHARE_URL,
        }));

  return (
    <section
      className="relative overflow-hidden border-y border-[#FBC44B]/20 py-12 md:py-28"
      style={{
        background:
          "radial-gradient(circle at 50% 15%, rgba(13, 35, 76, 0.72) 0%, rgba(7, 27, 56, 0.65) 45%, rgba(4, 13, 30, 0.45) 100%)",
      }}
    >
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-5 md:gap-8">
          <div className="min-w-0 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/12 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.08em] text-[#60A5FA] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <GoogleGIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>Google Business Reviews</span>
            </div>
            <SectionHeading
              eyebrow="Verified Feedback"
              title="Trusted by"
              accent="brides & students."
            />
          </div>

          <Reveal className="flex w-full items-center justify-between gap-3.5 rounded-xl border border-[#FBC44B]/25 bg-[#0B2246]/75 px-4 py-3 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.45),0_0_25px_rgba(251,196,75,0.1)] sm:w-auto sm:justify-start sm:gap-5 sm:px-6 sm:py-4">
            <div className="flex flex-col">
              <span className="font-display text-2xl font-extrabold leading-none text-white drop-shadow-[0_0_16px_rgba(251,196,75,0.35)] sm:text-3xl">
                4.7
              </span>
              <div className="my-1 flex items-center gap-0.5 text-[#FBBC04] sm:my-1.5" aria-label="4.7 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3 w-3 fill-[#FBBC04] text-[#FBBC04] sm:h-3.5 sm:w-3.5" />
                ))}
              </div>
              <span className="text-[10px] font-medium text-slate-400 sm:text-[11px]">Rated on Local Listings</span>
            </div>
            <div className="h-10 w-px bg-white/12 sm:h-12" />
            <div className="flex flex-col gap-1 sm:gap-1.5">
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold text-emerald-400 sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Studio Profile
              </span>
              <span className="text-[10px] text-slate-400 sm:text-[11px]">{STUDIO_HOURS}</span>
              <a
                href={GOOGLE_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#FBC44B] hover:underline sm:text-[11px]"
              >
                Read &amp; Review on Google <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div
          className="nvj-marquee-viewport mt-7 overflow-hidden py-2 md:mt-12 md:py-3"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
          }}
        >
          <div className="nvj-marquee-track">
            <div className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6">
              {entries.map((entry) => (
                <ReviewMarqueeCard key={entry.id} entry={entry} />
              ))}
            </div>
            <div className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6" aria-hidden="true">
              {entries.map((entry) => (
                <ReviewMarqueeCard key={`${entry.id}-dup`} entry={entry} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
