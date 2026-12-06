import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import bridalImg from "@/assets/course-bridal.jpg";
import hdImg from "@/assets/course-hd.jpg";
import professionalImg from "@/assets/course-professional.jpg";
import masterclassLookGoldImg from "@/assets/masterclass-look-gold.jpg";
import masterclassLookOrangeImg from "@/assets/masterclass-look-orange.jpg";
import alankarBlueImg from "@/assets/alankar-blue.jpg";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | "masterclass" | "academy" | "upcoming";
type CityFilter =
  "all" | "Vijayawada" | "Warangal" | "Rajamahendravaram" | "Box Pleating" | "Bridal & HD";

interface FeaturedEventCard {
  id: string;
  image: string;
  imageAlt: string;
  imagePos: string;
  cityTag: string;
  badge: string;
  title: string;
  schedule: string;
  locationLabel: string;
  highlightNote: string;
  priceNote: string;
  ctaLabel: string;
  to: "/masterclass" | "/warangal" | "/register";
  search?: { course: string };
  hash?: string;
  featured?: boolean;
  statusTags: Exclude<StatusFilter, "all">[];
  cityTags: Exclude<CityFilter, "all">[];
}

const EVENT_CARDS: FeaturedEventCard[] = [
  {
    id: "vijayawada-saridha",
    image: masterclassLookGoldImg,
    imageAlt: "Pleats By Saridha Vijayawada Master Class bridal saree draping look",
    imagePos: "object-[center_12%]",
    cityTag: "VIJAYAWADA",
    badge: "PLEATS BY SARIDHA",
    title: "One-Day Look & Learn Vijayawada Master Class",
    schedule: "Full-Day Saree Draping Workshop • Limited Seats",
    locationLabel: "Vijayawada • Diamond / Gold / Silver",
    highlightNote: "Box Pre Pleating • Puffy Pleats • Certificate",
    priceNote: "From ₹499/-",
    ctaLabel: "Book Now",
    to: "/masterclass",
    featured: true,
    statusTags: ["masterclass", "upcoming"],
    cityTags: ["Vijayawada", "Box Pleating"],
  },
  {
    id: "warangal-alankar",
    image: alankarBlueImg,
    imageAlt: "Alankar One Day Seminar in Warangal with Padmaja Sundeep Mam",
    imagePos: "object-[center_12%]",
    cityTag: "WARANGAL",
    badge: "ALANKAR SEMINAR",
    title: "Alankar One-Day Seminar — Warangal",
    schedule: "3 January 2027 • Padmaja Sundeep Mam",
    locationLabel: "Warangal, Telangana • VIP / Gold / Silver / Bronze",
    highlightNote: "Pro Makeup Hacks • Video Allowed • Lunch & Certificate",
    priceNote: "From ₹1,500/-",
    ctaLabel: "Book Now",
    to: "/warangal",
    featured: true,
    statusTags: ["masterclass", "upcoming"],
    cityTags: ["Warangal"],
  },
  {
    id: "saridha-tiers",
    image: masterclassLookOrangeImg,
    imageAlt: "Traditional bridal box pre-pleating look by Saridha",
    imagePos: "object-[center_12%]",
    cityTag: "BOX PLEATING",
    badge: "SAREE DRAPING",
    title: "Box Pre Pleating, Hanger & Client Measurements",
    schedule: "4 Core Techniques • Photography & Certificate",
    locationLabel: "Diamond ₹1,599 • Gold ₹999 • Silver ₹499",
    highlightNote: "Includes Certificate + Photography with Saridha Mam",
    priceNote: "Seats Filling Fast",
    ctaLabel: "View Tiers",
    to: "/masterclass",
    hash: "tiers",
    statusTags: ["masterclass", "upcoming"],
    cityTags: ["Vijayawada", "Box Pleating"],
  },
  {
    id: "pro-makeup",
    image: professionalImg,
    imageAlt: "Professional makeup artist batch at Praveen Artistry",
    imagePos: "object-[center_20%]",
    cityTag: "RAJAMAHENDRAVARAM",
    badge: "ACADEMY BATCH",
    title: "Professional Makeup Artist & Studio Course",
    schedule: "Mon – Sun • Small Personal Attention Batches",
    locationLabel: "Venkateswara Nagar, Rajamahendravaram",
    highlightNote: "Hands-on Live Model Training + Portfolio",
    priceNote: "Admissions Open",
    ctaLabel: "Book Now",
    to: "/register",
    search: { course: "professional-makeup" },
    statusTags: ["academy", "upcoming"],
    cityTags: ["Rajamahendravaram", "Bridal & HD"],
  },
  {
    id: "bridal-mastery",
    image: bridalImg,
    imageAlt: "South Indian bridal makeup and draping class",
    imagePos: "object-[center_18%]",
    cityTag: "BRIDAL & HD",
    badge: "SIGNATURE BATCH",
    title: "South Indian Bridal & Muhurtham Artistry",
    schedule: "Live Model Demos • Draping & Jewellery Styling",
    locationLabel: "Praveen Artistry Studio, Rajamahendravaram",
    highlightNote: "Traditional & Contemporary Bridal Looks",
    priceNote: "Hands-on Batch",
    ctaLabel: "Book Now",
    to: "/register",
    search: { course: "bridal-makeup" },
    statusTags: ["academy"],
    cityTags: ["Rajamahendravaram", "Bridal & HD"],
  },
  {
    id: "hd-bootcamp",
    image: hdImg,
    imageAlt: "HD & airbrush bridal glow course",
    imagePos: "object-[center_18%]",
    cityTag: "CAMERA-READY",
    badge: "STUDIO COURSE",
    title: "HD, Airbrush & Reception Glam Training",
    schedule: "Day & Flexible Studio Slots • Certified",
    locationLabel: "Opp. Temple Street Park, Rajamahendravaram",
    highlightNote: "Long-Wear Base Blending & Skin Prep",
    priceNote: "Next Batch Soon",
    ctaLabel: "Book Now",
    to: "/register",
    search: { course: "hd-makeup" },
    statusTags: ["academy"],
    cityTags: ["Rajamahendravaram", "Bridal & HD"],
  },
];

const STATUS_TABS: { id: StatusFilter; label: string; count: number; dot?: string }[] = [
  { id: "all", label: "All Events", count: EVENT_CARDS.length },
  {
    id: "masterclass",
    label: "Master Class",
    count: EVENT_CARDS.filter((c) => c.statusTags.includes("masterclass")).length,
    dot: "bg-rose-400",
  },
  {
    id: "upcoming",
    label: "Upcoming",
    count: EVENT_CARDS.filter((c) => c.statusTags.includes("upcoming")).length,
    dot: "bg-emerald-400",
  },
  {
    id: "academy",
    label: "Academy",
    count: EVENT_CARDS.filter((c) => c.statusTags.includes("academy")).length,
    dot: "bg-[#FBC44B]",
  },
];

const CITY_FILTERS: CityFilter[] = [
  "all",
  "Vijayawada",
  "Warangal",
  "Rajamahendravaram",
  "Box Pleating",
  "Bridal & HD",
];

/**
 * Interactive horizontal workshops, masterclasses & batches strip placed
 * directly beneath the hero fold with status/city filter chips and quick booking CTAs.
 */
export function UpcomingEventsStrip() {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [city, setCity] = useState<CityFilter>("all");
  const railRef = useRef<HTMLDivElement>(null);

  const visibleCards = useMemo(() => {
    return EVENT_CARDS.filter((card) => {
      const matchStatus = status === "all" || card.statusTags.includes(status);
      const matchCity = city === "all" || card.cityTags.includes(city);
      return matchStatus && matchCity;
    });
  }, [status, city]);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="relative z-20 border-b border-slate-200 bg-white py-7 md:py-9">
      <div className="mx-auto max-w-330 px-4 md:px-6">
        {/* Top Filter Header */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
              {STATUS_TABS.map((tab) => {
                const active = status === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatus(tab.id)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 font-display text-[11px] font-bold tracking-[0.04em] transition-all sm:text-xs",
                      active
                        ? "bg-linear-to-r from-[#FFE599] to-[#FBC44B] text-[#040D1E] shadow-[0_2px_10px_rgba(251,196,75,0.4)]"
                        : "text-slate-700 hover:bg-white hover:text-[#040D1E]",
                    )}
                  >
                    {tab.dot && (
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          active ? "bg-[#040D1E]" : tab.dot,
                        )}
                      />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={cn("text-[10px]", active ? "text-[#040D1E]/80" : "text-slate-500")}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/masterclass"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B47C25]/45 bg-[#FEF6DF] px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#7D5311] transition-colors hover:bg-[#FBC44B] hover:text-[#040D1E] sm:text-[11px]"
              >
                <Sparkles className="h-3 w-3 text-[#B47C25]" />
                Vijayawada Master Class <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/warangal"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B47C25]/45 bg-[#FEF6DF] px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#7D5311] transition-colors hover:bg-[#FBC44B] hover:text-[#040D1E] sm:text-[11px]"
              >
                <Sparkles className="h-3 w-3 text-[#B47C25]" />
                Warangal Seminar <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* City & Topic Pills Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CITY_FILTERS.map((tag) => {
                const active = city === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setCity(tag)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 font-display text-[10.5px] font-semibold tracking-[0.04em] transition-all sm:text-xs",
                      active
                        ? "border-[#071B38] bg-[#071B38] text-[#FBC44B] shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-[#040D1E]",
                    )}
                  >
                    {tag === "all" ? "All Locations & Topics" : tag}
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll events left"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#071B38] shadow-sm transition-colors hover:border-[#FBC44B] hover:bg-[#071B38] hover:text-[#FBC44B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll events right"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#071B38] shadow-sm transition-colors hover:border-[#FBC44B] hover:bg-[#071B38] hover:text-[#FBC44B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Event & Batch Cards Rail */}
        <div
          ref={railRef}
          className="nvj-no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {visibleCards.length > 0 ? (
            visibleCards.map((card) => (
              <article
                key={card.id}
                className={cn(
                  "nvj-bento-card group flex w-68 shrink-0 snap-start flex-col justify-between sm:w-72",
                  card.featured && "border-[#FBC44B]/60 shadow-[0_12px_34px_rgba(251,196,75,0.16)]",
                )}
              >
                <div>
                  {/* Card Poster */}
                  <div className="relative h-40 overflow-hidden bg-[#040D1E] sm:h-44">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="eager"
                      decoding="async"
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                        card.imagePos,
                      )}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-[#040D1E]/95 via-[#040D1E]/25 to-transparent"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-[#FBC44B]/50 bg-[#040D1E]/85 px-2.5 py-0.5 font-display text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#FBC44B] backdrop-blur-md">
                      {card.cityTag}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-4">
                    <span className="inline-flex items-center rounded-full bg-linear-to-r from-[#FBC44B] to-[#FFE599] px-2.5 py-0.5 font-display text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-[#040D1E]">
                      {card.badge}
                    </span>
                    <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#FBC44B] sm:text-base">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] font-medium text-slate-300">{card.schedule}</p>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/25 bg-[#FBC44B]/10 px-2.5 py-1 text-[10.5px] font-medium text-[#FFE599]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#FBC44B]" />
                      <span className="truncate">{card.locationLabel}</span>
                    </div>

                    <p className="mt-2 text-[11px] font-medium text-[#FBC44B]/90 line-clamp-1">
                      {card.highlightNote}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
                  <span className="font-display text-[11px] font-semibold text-slate-300">
                    {card.priceNote}
                  </span>
                  <Link
                    to={card.to}
                    {...(card.search ? { search: card.search } : {})}
                    {...(card.hash ? { hash: card.hash } : {})}
                    className="inline-flex items-center gap-1 rounded-full bg-linear-to-r from-[#FFD56B] to-[#FBC44B] px-3.5 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#040D1E] shadow-[0_4px_14px_rgba(251,196,75,0.35)] transition-transform hover:-translate-y-0.5"
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="nvj-bento-card w-full p-6 text-center text-sm text-slate-300">
              No workshops match that filter —{" "}
              <button
                type="button"
                onClick={() => {
                  setStatus("all");
                  setCity("all");
                }}
                className="font-semibold text-[#FBC44B] underline underline-offset-4"
              >
                show all events
              </button>
              .
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
