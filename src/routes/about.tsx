import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import hdImg from "@/assets/course-hd.jpg";
import trainingImg from "@/assets/course-basic.jpg";
import hairImg from "@/assets/course-hair.jpg";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { StudioServicesSection } from "@/components/site/StudioServicesSection";
import { GoogleReviewsSection } from "@/components/site/GoogleReviewsSection";
import { StudioLocationSection } from "@/components/site/StudioLocationSection";
import { useSettings } from "@/components/site/useSettings";
import { InstagramIcon } from "@/components/site/InstagramIcon";
import { testimonialsQuery } from "@/lib/queries";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Praveen Artistry — Makeup Artist & Beauty Educator" },
      {
        name: "description",
        content:
          "Meet Praveen Kumar and Praveen Artistry Makeup School & Studio — makeup artistry, workshops and hands-on beauty training.",
      },
      { property: "og:title", content: "About Praveen Artistry" },
      { property: "og:description", content: "Beauty is an art. Master it with passion — the story and teaching approach behind Praveen Artistry." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const PILLARS = [
  {
    title: "Professional expertise",
    text: "Bridal, HD, party and editorial makeup with professional hairstyling — the full range of looks students need to work confidently with real clients.",
  },
  {
    title: "Artistry philosophy",
    text: "Makeup should enhance, never mask. Every look starts with the person — their skin, features, outfit and occasion — and is built with precision and restraint.",
  },
  {
    title: "Training approach",
    text: "Demonstrate, practise, correct. Students work hands-on in every session and receive personal feedback until each technique becomes second nature.",
  },
];

function About() {
  const s = useSettings();
  const { data: testimonials } = useQuery(testimonialsQuery);
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Beauty Is An Art. Master It With Passion."
        subtitle="The story behind Praveen Artistry Makeup School & Studio."
        image={hairImg}
      />

      <section className="relative overflow-hidden bg-transparent py-24 md:py-32">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-330 items-start gap-14 px-5 md:grid-cols-12 md:px-6">
          <Reveal className="md:col-span-5">
            <div className="frame-gold relative z-20">
              <img
                src={s.artistPhoto ?? hdImg}
                alt={s.artistPhoto ? "Praveen Kumar, founder of Praveen Artistry" : "Flawless HD makeup finish"}
                className="aspect-4/5 w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading eyebrow="The Artist" title="Praveen" accent="Kumar." />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-[1.8] text-slate-300 md:text-lg">
              <p>
                Praveen Kumar is the founder of <span className="font-semibold text-white">Praveen Artistry Makeup School &amp; Studio</span> — a
                studio for professional makeup and a school for those who want to make beauty their career.
              </p>
              <p>
                Alongside regular courses, Praveen Artistry organises professional makeup workshops and masterclasses with
                renowned educators, including events in Vijayawada and Tirupati, giving students certified, hands-on
                exposure to the industry.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="gold" size="xl">
                <Link to="/classes">Explore classes</Link>
              </Button>
              <Button asChild variant="goldOutline" size="xl">
                <a href={s.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> Follow on Instagram
                </a>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[#071B38]/65 py-24 md:py-32">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Philosophy" title="How we" accent="teach & create." />
              <Reveal delay={0.1} className="frame-gold mt-10">
                <img src={trainingImg} alt="Trainee applying eyeshadow on a model during a class" loading="lazy" className="aspect-4/3 w-full object-cover" />
              </Reveal>
            </div>
            <div className="space-y-5 md:col-span-6 md:col-start-7">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08} className="nvj-bento-card p-7">
                  <div className="flex gap-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FBC44B]/30 bg-[#FBC44B]/12 font-display text-sm font-bold text-[#FBC44B]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-white">{p.title}</h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.75] text-slate-300">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <StudioServicesSection />

      <GoogleReviewsSection items={testimonials ?? []} />

      <StudioLocationSection />
    </>
  );
}
