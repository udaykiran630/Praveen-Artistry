import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useAnimationControls, useSpring, useTransform } from "framer-motion";
import { CalendarCheck, GraduationCap, Home, Images, Phone } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MOBILE_NAV_ITEMS = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/classes", label: "Classes", Icon: GraduationCap },
  { to: "/register", label: "Book Now", Icon: CalendarCheck, isFeatured: true },
  { to: "/gallery", label: "Gallery", Icon: Images },
  { to: "/contact", label: "Contact", Icon: Phone },
] as const;

const BAR_HEIGHT = 80;
const DECK_Y = 20;
const NOTCH_DEPTH_Y = 50;
const NOTCH_HALF_W = 42;

function resolveTabIndex(pathname: string): number {
  if (pathname.startsWith("/classes") || pathname.startsWith("/courses")) return 1;
  if (pathname.startsWith("/register")) return 2;
  if (pathname.startsWith("/gallery")) return 3;
  if (pathname.startsWith("/contact")) return 4;
  return 0;
}

function buildNotchStrokePath(cx: number, width: number): string {
  const w = Math.max(width, 280);
  const left = cx - NOTCH_HALF_W;
  const right = cx + NOTCH_HALF_W;
  return [
    `M 0,${DECK_Y}`,
    `L ${left},${DECK_Y}`,
    `C ${cx - 28},${DECK_Y} ${cx - 24},${NOTCH_DEPTH_Y} ${cx},${NOTCH_DEPTH_Y}`,
    `C ${cx + 24},${NOTCH_DEPTH_Y} ${cx + 28},${DECK_Y} ${right},${DECK_Y}`,
    `L ${w},${DECK_Y}`,
  ].join(" ");
}

function buildNotchFillPath(cx: number, width: number): string {
  const w = Math.max(width, 280);
  return `${buildNotchStrokePath(cx, w)} L ${w},${BAR_HEIGHT} L 0,${BAR_HEIGHT} Z`;
}

/**
 * Curvy notched mobile bottom navigation bar with a centered Book Now highlight
 * and a spring-powered jumping active bubble (shown only on mobile/tablet < lg).
 */
export function MobileBottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const routeIndex = useMemo(() => resolveTabIndex(pathname), [pathname]);

  const navRef = useRef<HTMLElement>(null);
  const [barWidth, setBarWidth] = useState(375);
  const [activeIndex, setActiveIndex] = useState(routeIndex);
  const prevIndexRef = useRef(routeIndex);

  const hopControls = useAnimationControls();

  useEffect(() => {
    setActiveIndex(routeIndex);
  }, [routeIndex]);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) setBarWidth(next);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const targetCx = ((activeIndex + 0.5) * barWidth) / MOBILE_NAV_ITEMS.length;
  const springCx = useSpring(targetCx, { stiffness: 360, damping: 24, mass: 0.75 });

  useEffect(() => {
    springCx.set(targetCx);
  }, [springCx, targetCx]);

  useEffect(() => {
    if (prevIndexRef.current !== activeIndex) {
      prevIndexRef.current = activeIndex;
      void hopControls.start({
        y: [0, -16, 0],
        scale: [1, 1.14, 1],
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      });
    }
  }, [activeIndex, hopControls]);

  const fillPath = useTransform(springCx, (cx) => buildNotchFillPath(cx, barWidth));
  const strokePath = useTransform(springCx, (cx) => buildNotchStrokePath(cx, barWidth));

  const ActiveIcon = MOBILE_NAV_ITEMS[activeIndex]?.Icon ?? Home;

  return (
    <nav
      ref={navRef}
      aria-label="Mobile app navigation"
      className="fixed inset-x-0 bottom-0 z-50 lg:hidden"
      style={{ height: `${BAR_HEIGHT}px` }}
    >
      {/* Curvy Notched SVG Backdrop */}
      <svg
        width={barWidth}
        height={BAR_HEIGHT}
        viewBox={`0 0 ${barWidth} ${BAR_HEIGHT}`}
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_-8px_24px_rgba(0,0,0,0.55)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nvjMobileBarBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0D254D" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#040D1E" stopOpacity="0.99" />
          </linearGradient>
        </defs>
        <motion.path d={fillPath} fill="url(#nvjMobileBarBg)" />
        <motion.path d={strokePath} fill="none" stroke="rgba(251, 196, 75, 0.42)" strokeWidth="1.5" />
      </svg>

      {/* Hopping Floating Golden Active Orb */}
      <motion.div
        style={{ left: springCx, top: "3px" }}
        className="pointer-events-none absolute z-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={hopControls}
          className={cn(
            "flex items-center justify-center rounded-full border-2 border-[#040D1E] bg-linear-to-br from-[#FFE599] via-[#FBC44B] to-[#D99B26] text-[#040D1E] shadow-[0_6px_20px_rgba(251,196,75,0.55)]",
            activeIndex === 2 ? "nvj-slow-blink h-12 w-12" : "h-11 w-11",
          )}
        >
          <ActiveIcon className={cn("stroke-[2.3]", activeIndex === 2 ? "h-5.5 w-5.5" : "h-4.5 w-4.5")} />
        </motion.div>
      </motion.div>

      {/* 5 Navigation Slots */}
      <div
        className="relative z-10 grid h-full grid-cols-5 items-end pb-2"
        style={{ paddingTop: `${DECK_Y}px` }}
      >
        {MOBILE_NAV_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isFeatured = "isFeatured" in item && item.isFeatured;
          const Icon = item.Icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setActiveIndex(idx)}
              aria-current={isActive ? "page" : undefined}
              className="group relative flex h-full flex-col items-center justify-end gap-1 pb-0.5 text-center outline-none select-none focus:outline-none"
            >
              <span
                className={cn(
                  "flex items-center justify-center transition-all duration-200",
                  isActive
                    ? "translate-y-2 scale-75 opacity-0"
                    : isFeatured
                      ? "nvj-slow-blink -mt-2 h-10 w-10 rounded-full border border-[#FBC44B]/80 bg-[#0B2246] text-[#FBC44B]"
                      : "text-slate-300 group-hover:text-white",
                )}
              >
                <Icon className={cn(isFeatured && !isActive ? "h-5.5 w-5.5 stroke-[2.1]" : "h-4.5 w-4.5")} />
              </span>

              <span
                className={cn(
                  "whitespace-nowrap font-display text-[8.5px] font-bold uppercase leading-none tracking-[0.04em] transition-colors sm:text-[9.5px]",
                  isActive
                    ? "text-[#FBC44B]"
                    : isFeatured
                      ? "text-[#FFE599]"
                      : "text-slate-400 group-hover:text-slate-200",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
