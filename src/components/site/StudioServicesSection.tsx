import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Camera, Crown, GraduationCap, Scissors, Sparkles, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STUDIO_SERVICES = [
  {
    Icon: Crown,
    badge: "Signature",
    title: "Bridal & Muhurtham Makeup",
    description:
      "Long-wear South Indian, North Indian, and contemporary bridal makeovers with traditional saree draping and jewellery styling.",
    to: "/classes" as const,
    hash: "bridal-makeup",
  },
  {
    Icon: Camera,
    badge: "Camera-Ready",
    title: "HD & Airbrush Makeovers",
    description:
      "Lightweight, seamless complexion artistry engineered to look radiant in person and under 4K wedding photography and cinema lighting.",
    to: "/classes" as const,
    hash: "hd-makeup",
  },
  {
    Icon: Sparkles,
    badge: "Occasions",
    title: "Party & Reception Looks",
    description:
      "Glamorous soft-glam and bold evening makeovers for receptions, engagements, sangeet nights, and family celebrations.",
    to: "/classes" as const,
    hash: "party-makeup",
  },
  {
    Icon: Scissors,
    badge: "Hair Artistry",
    title: "Bridal & Party Hairstyling",
    description:
      "Traditional poola jada, sculpted bridal buns, modern textured waves, extensions, and custom floral accessory placement.",
    to: "/classes" as const,
    hash: "hairstyling",
  },
  {
    Icon: Star,
    badge: "Personalised",
    title: "Bridal Trials & Styling",
    description:
      "One-on-one pre-bridal skin preparation guidance and custom look planning tailored to your outfit, undertones, and event schedule.",
    to: "/contact" as const,
    hash: undefined,
  },
  {
    Icon: GraduationCap,
    badge: "Academy",
    title: "Professional Courses & Workshops",
    description:
      "Certified hands-on makeup school training from zero to bridal artistry, plus industry masterclasses across Andhra Pradesh.",
    to: "/courses" as const,
    hash: undefined,
  },
];

export function StudioServicesSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#071B38]/65 py-12 md:py-32">
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8">
          <SectionHeading
            eyebrow="Studio Services"
            title="Artistry for brides,"
            accent="events & professionals."
            intro="Visit Praveen Artistry Makeup School & Studio in Rajamahendravaram for luxury bridal makeovers, occasion styling, and certified training."
          />
          <Reveal>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#FBC44B]/45 bg-[#FBC44B]/10 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B] transition-all hover:bg-[#FBC44B] hover:text-[#040D1E] sm:px-6 sm:py-3 sm:text-xs"
            >
              Book a Service <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 md:mt-14 lg:grid-cols-3">
          {STUDIO_SERVICES.map(({ Icon, badge, title, description, to, hash }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className="nvj-bento-card group flex flex-col justify-between p-4 sm:p-7 md:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#FBC44B]/30 bg-[#FBC44B]/12 text-[#FBC44B] shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:-translate-y-1 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <span className="rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-2.5 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.12em] text-[#FBC44B] sm:px-3 sm:py-1 sm:text-[10px]">
                    {badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold uppercase tracking-[0.03em] text-white sm:mt-6 sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-[14.5px] sm:leading-[1.75]">{description}</p>
              </div>
              <Link
                to={to}
                {...(hash ? { hash } : {})}
                className="mt-4 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B] transition-opacity hover:opacity-85 sm:mt-6 sm:text-[11.5px]"
              >
                Explore details <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
