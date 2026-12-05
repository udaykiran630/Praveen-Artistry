import { cn } from "@/lib/utils";
import { Reveal, RevealText } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <span className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4.5 sm:py-1.5 sm:text-[11px]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
        {eyebrow}
      </span>
      <h2 className="mt-3.5 font-display text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-white sm:mt-5 sm:text-3xl md:text-[2.375rem]">
        <RevealText text={title} onScroll delay={0.05} />{" "}
        {accent && (
          <span className="text-gold-gradient">
            <RevealText text={accent} onScroll delay={0.14} />
          </span>
        )}
      </h2>
      <div className={cn("gold-rule mt-3.5 w-16 sm:mt-5 sm:w-20", align === "center" && "mx-auto")} />
      {intro && <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-[15.5px] sm:leading-[1.8]">{intro}</p>}
    </Reveal>
  );
}
