import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<
  HTMLMotionProps<"div">,
  "children"
>;

export function Reveal({ children, delay = 0, y = 22, className, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "-20px 0px" }}
      transition={{ duration: 0.65, delay: Math.min(delay, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Splits a heading into words that rise into view one after another. */
export function RevealText({
  text,
  className,
  delay = 0,
  ready = true,
  onScroll = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  ready?: boolean;
  onScroll?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            {...(onScroll
              ? { whileInView: { y: 0 }, viewport: { once: true, amount: "some", margin: "-20px 0px" } }
              : { animate: ready ? { y: 0 } : { y: "110%" } })}
            transition={{ duration: 0.72, delay: delay + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
