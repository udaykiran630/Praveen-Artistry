import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import heroImg from "@/assets/hero-bride.jpg";
import academyPortraitImg from "@/assets/course-hd.jpg";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/site/CourseCard";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { usePreloaderReady } from "@/components/site/PagePreloader";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { UpcomingEventsStrip } from "@/components/site/UpcomingEventsStrip";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { StudioServicesSection } from "@/components/site/StudioServicesSection";
import { GoogleReviewsSection } from "@/components/site/GoogleReviewsSection";
import { StudioLocationSection } from "@/components/site/StudioLocationSection";
import { coursesQuery, galleryQuery, testimonialsQuery } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Praveen Artistry | Makeup School & Studio | Master the Art of Beauty" },
      {
        name: "description",
        content:
          "Learn professional, bridal, HD and party makeup and hairstyling at Praveen Artistry Makeup School & Studio. Hands-on training with personal guidance.",
      },
      { property: "og:title", content: "Praveen Artistry Makeup School & Studio" },
      {
        property: "og:description",
        content: "Professional makeup and hairstyling courses at Praveen Artistry Makeup School & Studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesQuery),
  component: Home,
});

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = usePreloaderReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative z-20 flex min-h-0 items-center overflow-hidden border-b border-white/10 bg-[#040D1E] pb-8 pt-4 md:h-[calc(100svh-77px)] md:min-h-135 md:py-8 lg:py-10"
    >
      {/* Desktop full-bleed hero image */}
      <motion.img
        src={heroImg}
        alt="Bride with luxurious bridal makeup and gold jewellery"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        style={{ y, scale }}
        className="absolute inset-0 hidden h-full w-full object-cover object-[74%_15%] opacity-100 md:block"
      />
      {/* Left-side editorial gradient behind headline while keeping the bride portrait 100% clear */}
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-linear-to-r from-[#040D1E]/90 via-[#040D1E]/45 via-38% to-transparent to-62% md:block"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-linear-to-t from-[#040D1E]/90 via-transparent via-22% to-transparent md:block"
      />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-330 px-4 sm:pl-12 md:px-6 md:pl-14 2xl:pl-6">
        {/* Compact mobile hero portrait so image + copy + buttons fit cleanly in a single screen */}
        <div className="relative mb-4 overflow-hidden rounded-2xl border border-[#FBC44B]/30 shadow-[0_12px_32px_rgba(0,0,0,0.45)] md:hidden">
          <img
            src={heroImg}
            alt="Bride with luxurious bridal makeup and gold jewellery"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-48 w-full object-cover object-[68%_18%] sm:h-60"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-[#040D1E]/75 via-transparent to-transparent"
          />
        </div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
          Praveen Artistry · Makeup School &amp; Studio
        </motion.span>
        <h1 className="mt-3 max-w-4xl font-display text-[1.6rem] font-extrabold uppercase leading-[1.12] tracking-[0.03em] text-white sm:text-5xl md:mt-7 lg:text-[4.25rem]">
          <RevealText text="MASTER THE" ready={ready} delay={0.1} />
          <br />
          <RevealText text="ART OF" ready={ready} delay={0.2} />{" "}
          <span className="text-gold-gradient">
            <RevealText text="Beauty" ready={ready} delay={0.3} />
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm md:mt-6 md:text-lg md:leading-[1.8]"
        >
          Discover Your Passion. Learn Professional Makeup. Create Your Future.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.65, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-row sm:gap-4 md:mt-9"
        >
          <Button asChild variant="gold" size="xl" className="h-11 px-5 text-xs md:h-14 md:px-9 md:text-[13px]">
            <Link to="/classes">Explore Beauty Classes</Link>
          </Button>
          <Button asChild variant="goldOutline" size="xl" className="h-11 px-5 text-xs md:h-14 md:px-9 md:text-[13px]">
            <Link to="/register">Join Our Academy</Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Home() {
  const { data } = useSuspenseQuery(coursesQuery);
  const { data: gallery } = useQuery(galleryQuery);
  const { data: testimonials } = useQuery(testimonialsQuery);

  return (
    <>
      <UpcomingEventsStrip />
      <Hero />

      {/* Intro */}
      <section className="relative overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-330 items-center gap-7 px-4 md:grid-cols-12 md:gap-12 md:px-6">
          <Reveal className="min-w-0 md:col-span-5">
            <div className="frame-gold relative z-20">
              <img src={academyPortraitImg} alt="HD bridal makeup and pearl jewellery styling at Praveen Artistry" loading="eager" decoding="async" className="aspect-4/3 w-full object-cover object-[center_18%] sm:aspect-4/5" />
            </div>
          </Reveal>
          <div className="min-w-0 md:col-span-6 md:col-start-7">
            <SectionHeading
              eyebrow="The Academy"
              title="Beauty Is An Art."
              accent="Master It With Passion."
              intro="At Praveen Artistry Makeup School & Studio, students learn the craft the way professionals work — hands-on, on real faces, with personal correction at every step. From your very first brush stroke to your first bridal client, we guide you all the way."
            />
            <Reveal delay={0.2} className="mt-5 sm:mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-md border border-[#FBC44B]/40 bg-[#FBC44B]/10 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B] transition-all hover:bg-[#FBC44B] hover:text-[#040D1E] sm:px-6 sm:py-3 sm:text-xs"
              >
                Meet Praveen Artistry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#071B38]/65 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-0 h-110 w-110 rounded-full bg-[#1D1A8B]/25 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8">
            <SectionHeading eyebrow="Beauty Classes" title="Courses crafted for" accent="every ambition." />
            <Reveal>
              <Button asChild variant="goldOutline" size="lg">
                <Link to="/courses">All courses &amp; fees</Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-7 md:mt-10 lg:grid-cols-3">
            {data.courses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.03} className="h-full">
                <CourseCard course={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <StudioServicesSection />

      {gallery && gallery.length > 0 && (
        <section className="relative overflow-hidden bg-transparent py-10 md:py-16">
          <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8">
              <SectionHeading eyebrow="Portfolio" title="Recent" accent="work." />
              <Button asChild variant="goldOutline" size="lg">
                <Link to="/gallery">View full gallery</Link>
              </Button>
            </div>
            <div className="mt-8 md:mt-10">
              <GalleryGrid items={gallery.slice(0, 6)} />
            </div>
          </div>
        </section>
      )}

      <GoogleReviewsSection items={testimonials ?? []} />

      {testimonials && testimonials.length > 0 && (
        <section
          className="relative overflow-hidden border-y border-[#FBC44B]/20 py-10 md:py-16"
          style={{
            background: "radial-gradient(circle at 50% 15%, rgba(13, 35, 76, 0.72) 0%, rgba(7, 27, 56, 0.65) 45%, rgba(4, 13, 30, 0.45) 100%)",
          }}
        >
          <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
            <div className="text-center">
              <span className="nvj-pill-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FBC44B]" />
                Student Stories
              </span>
            </div>
            <div className="mt-10">
              <TestimonialSlider items={testimonials} />
            </div>
          </div>
        </section>
      )}

      <StudioLocationSection />

      {/* CTA */}
      <section className="relative z-20 overflow-hidden bg-[#040D1E] px-4 py-10 md:px-6 md:py-16">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover object-[80%_25%] opacity-40" />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-[#040D1E]/85 via-[#071B38]/80 to-[#040D1E]"
        />
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <Reveal className="nvj-bento-card relative z-10 mx-auto max-w-4xl px-5 py-9 text-center md:px-14 md:py-16">
          <span className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4.5 sm:py-1.5 sm:text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
            Admissions Open
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-white sm:mt-6 sm:text-3xl md:text-5xl">
            Your journey into <span className="text-gold-gradient">artistry</span> begins here.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-slate-300 sm:mt-5 sm:text-[15.5px]">
            Reserve your seat in the next batch. Our team will call you to guide you to the right course.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <Button asChild variant="gold" size="xl" className="h-11 text-xs md:h-14 md:text-[13px]">
              <Link to="/register">Register Now</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl" className="h-11 text-xs md:h-14 md:text-[13px]">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
