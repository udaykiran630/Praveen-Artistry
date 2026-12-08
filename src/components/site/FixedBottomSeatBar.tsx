import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FixedBottomSeatBarProps {
  title: string;
  subtitle: string;
  ctaLabel?: string;
  href?: string;
}

/**
 * Fixed bottom event booking bar that stays pinned while browsing sections
 * and smoothly hides once the footer enters the viewport.
 */
export function FixedBottomSeatBar({
  title,
  subtitle,
  ctaLabel = "Book My Seat",
  href = "#tiers",
}: FixedBottomSeatBarProps) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const footer = document.querySelector("footer");
    if (!footer) return;

    const checkFooter = () => {
      const rect = footer.getBoundingClientRect();
      setFooterVisible(rect.top < window.innerHeight);
    };

    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    window.addEventListener("resize", checkFooter, { passive: true });

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) {
                setFooterVisible(
                  entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight,
                );
              }
            },
            { threshold: 0 },
          )
        : null;
    observer?.observe(footer);

    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={footerVisible}
      className={cn(
        "fixed inset-x-0 bottom-20 z-30 border-t border-[#FBC44B]/60 bg-[#040D1E]/92 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 md:px-6 lg:bottom-0",
        footerVisible && "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div>
          <p className="font-display text-sm font-extrabold tracking-[0.02em] text-white sm:text-base">
            {title}
          </p>
          <p className="text-[11px] text-slate-300 sm:text-xs">{subtitle}</p>
        </div>

        <div className="relative inline-block shrink-0">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-1.5 -top-1.5 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-rose-600 shadow-sm"
          >
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
          </span>
          <a
            href={href}
            className="nvj-book-shine inline-flex items-center justify-center rounded-lg bg-linear-to-r from-[#FFE599] via-[#FBC44B] to-[#E5A93B] px-5 py-2.5 font-display text-xs font-extrabold tracking-[0.04em] text-[#040D1E] shadow-[0_6px_20px_rgba(251,196,75,0.4)] transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-sm"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
