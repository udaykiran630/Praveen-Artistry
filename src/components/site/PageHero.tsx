import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { usePreloaderReady } from "./PagePreloader";
import { RevealText } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const ready = usePreloaderReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  return (
    <section
      ref={ref}
      className="relative z-20 flex min-h-[54vh] items-center overflow-hidden border-b border-white/8 bg-[#040D1E] py-24 md:min-h-[60vh] md:py-28"
    >
      <motion.img
        src={image}
        alt=""
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        style={{ y }}
        className="absolute inset-0 h-[120%] w-full object-cover object-[center_25%] opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-[#040D1E]/65 via-[#071B38]/60 to-[#040D1E]/95"
      />
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -top-25 h-85 w-150 -translate-x-1/2 rounded-full bg-[#FBC44B]/12 blur-[100px]"
      />
      <div className="relative z-10 mx-auto w-full max-w-330 px-5 text-center md:px-6">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="nvj-pill-eyebrow"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
          {eyebrow}
        </motion.span>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.2] tracking-[0.03em] text-white md:text-6xl">
          <RevealText text={title} ready={ready} delay={0.08} />
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-slate-300"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
