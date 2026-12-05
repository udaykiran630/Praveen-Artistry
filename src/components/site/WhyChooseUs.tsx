import { IconAttention, IconCareer, IconGuidance, IconHands, IconPractical, IconTechnique } from "./GoldIcons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ITEMS = [
  { Icon: IconGuidance, title: "Professional Guidance", text: "Learn directly from working artists who bring real studio and bridal experience into every class." },
  { Icon: IconPractical, title: "Practical Training", text: "Every session is built around practice — techniques are demonstrated, then performed by you." },
  { Icon: IconAttention, title: "Personal Attention", text: "Small batches mean your work is reviewed and corrected individually, not just watched." },
  { Icon: IconHands, title: "Hands-on Experience", text: "Work on live models to build the confidence and speed that real clients demand." },
  { Icon: IconTechnique, title: "Industry Techniques", text: "HD, long-wear bridal and camera-ready methods used by today's leading makeup artists." },
  { Icon: IconCareer, title: "Career Development", text: "Guidance on building a portfolio, pricing your services and growing your own clientele." },
];

export function WhyChooseUs() {
  return (
    <section
      className="relative overflow-hidden border-y border-white/10 py-10 md:py-16"
      style={{
        background: "radial-gradient(circle at 85% 20%, rgba(14, 41, 84, 0.72) 0%, rgba(7, 27, 56, 0.65) 50%, rgba(4, 13, 30, 0.45) 100%)",
      }}
    >
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-115 w-115 rounded-full bg-[#FBC44B]/10 blur-[110px]"
      />
      <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
        <SectionHeading align="center" eyebrow="Why Choose Us" title="An education in" accent="excellence." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 md:mt-10 lg:grid-cols-3">
          {ITEMS.map(({ Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 0.08}
              className="nvj-bento-card group p-4 sm:p-7 md:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#FBC44B]/30 bg-[#FBC44B]/12 text-[#FBC44B] shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:-translate-y-1 sm:h-12 sm:w-12">
                <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold uppercase tracking-[0.03em] text-white sm:mt-6 sm:text-lg">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-[14.5px] sm:leading-[1.75]">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
