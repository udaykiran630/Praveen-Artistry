import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import heroImg from "@/assets/hero-bride.jpg";
import bridalImg from "@/assets/course-bridal.jpg";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/site/CourseCard";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { coursesQuery, galleryQuery, testimonialsQuery } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Praveen Artistry — Master the Art of Beauty | Makeup School & Studio" },
      {
        name: "description",
        content:
          "Learn professional, bridal, HD and party makeup and hairstyling at Praveen Artistry Makeup School & Studio. Hands-on training with personal guidance.",
      },
      { property: "og:title", content: "Praveen Artistry — Master the Art of Beauty" },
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[88svh] items-center overflow-hidden border-b border-white/10 py-24 md:py-28"
      style={{
        background: "linear-gradient(180deg, #071B38 0%, #071B38 50%, #040D1E 100%)",
      }}
    >
      <motion.img
        src={heroImg}
        alt="Bride with luxurious bridal makeup and gold jewellery"
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-45"
      />
      <div className="absolute inset-0 bg-veil" />
      <div className="absolute inset-0 bg-veil-bottom" />
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-24 h-[480px] w-[480px] rounded-full bg-[#1D1A8B]/40 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#FBC44B]/10 blur-[110px]"
      />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-6">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="nvj-pill-eyebrow"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
          Praveen Artistry · Makeup School &amp; Studio
        </motion.span>
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[1.14] tracking-[0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
          <RevealText text="MASTER THE" delay={0.15} />
          <br />
          <RevealText text="ART OF" delay={0.3} />{" "}
          <span className="text-gold-gradient">
            <RevealText text="Beauty" delay={0.45} />
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-6 max-w-xl text-base leading-[1.8] text-slate-300 md:text-lg"
        >
          Discover Your Passion. Learn Professional Makeup. Create Your Future.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mt-9 flex flex-col gap-4 sm:flex-row"
        >
          <Button asChild variant="gold" size="xl">
            <Link to="/classes">Explore Beauty Classes</Link>
          </Button>
          <Button asChild variant="goldOutline" size="xl">
            <Link to="/register">Join Our Academy</Link>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 md:flex"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-slate-400">Scroll</span>
        <motion.span
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="h-10 w-px origin-top bg-[#FBC44B]"
        />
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
      <Hero />

      {/* Intro */}
      <section className="relative overflow-hidden bg-[#040D1E] py-24 md:py-32">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-14 px-5 md:grid-cols-12 md:px-6">
          <Reveal className="md:col-span-5">
            <div className="frame-gold relative z-0">
              <img src={bridalImg} alt="South Indian bridal makeup with temple jewellery" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading
              eyebrow="The Academy"
              title="Beauty Is An Art."
              accent="Master It With Passion."
              intro="At Praveen Artistry Makeup School & Studio, students learn the craft the way professionals work — hands-on, on real faces, with personal correction at every step. From your very first brush stroke to your first bridal client, we guide you all the way."
            />
            <Reveal delay={0.2} className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-[4px] border border-[#FBC44B]/40 bg-[#FBC44B]/10 px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FBC44B] transition-all hover:bg-[#FBC44B] hover:text-[#040D1E]"
              >
                Meet Praveen Artistry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#071B38] py-24 md:py-32">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-0 h-[440px] w-[440px] rounded-full bg-[#1D1A8B]/25 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Beauty Classes" title="Courses crafted for" accent="every ambition." />
            <Reveal>
              <Button asChild variant="goldOutline" size="lg">
                <Link to="/courses">All courses &amp; fees</Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {data.courses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.08}>
                <CourseCard course={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {gallery && gallery.length > 0 && (
        <section className="relative overflow-hidden bg-[#040D1E] py-24 md:py-32">
          <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-6">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading eyebrow="Portfolio" title="Recent" accent="work." />
              <Button asChild variant="goldOutline" size="lg">
                <Link to="/gallery">View full gallery</Link>
              </Button>
            </div>
            <div className="mt-14">
              <GalleryGrid items={gallery.slice(0, 6)} />
            </div>
          </div>
        </section>
      )}

      {testimonials && testimonials.length > 0 && (
        <section
          className="relative overflow-hidden border-y border-[#FBC44B]/20 py-24"
          style={{
            background: "radial-gradient(circle at 50% 15%, #0D234C 0%, #071B38 45%, #040D1E 100%)",
          }}
        >
          <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-6">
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

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#040D1E] py-24 md:py-28">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover object-[80%_center] opacity-20" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-[#040D1E]/85 via-[#071B38]/80 to-[#040D1E]"
        />
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <Reveal className="nvj-bento-card relative z-10 mx-auto max-w-4xl px-6 py-14 text-center md:px-14 md:py-16">
          <span className="nvj-pill-eyebrow">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
            Admissions Open
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-white md:text-5xl">
            Your journey into <span className="text-gold-gradient">artistry</span> begins here.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
            Reserve your seat in the next batch. Our team will call you to guide you to the right course.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <Link to="/register">Register Now</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
