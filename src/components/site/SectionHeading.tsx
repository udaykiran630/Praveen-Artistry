import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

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
      <span className="nvj-pill-eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FBC44B] shadow-[0_0_8px_#FBC44B]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.25] tracking-[0.03em] text-white md:text-[2.375rem]">
        {title}{" "}
        {accent && <span className="text-gold-gradient">{accent}</span>}
      </h2>
      <div className={cn("gold-rule mt-5 w-20", align === "center" && "mx-auto")} />
      {intro && <p className="mt-5 text-[15.5px] leading-[1.8] text-slate-300">{intro}</p>}
    </Reveal>
  );
}
