import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/masterclass", label: "Master Class" },
  { to: "/warangal", label: "Warangal" },
  { to: "/classes", label: "Beauty Classes" },
  { to: "/courses", label: "Courses" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo({ className, imgClassName }: { className?: string; imgClassName?: string }) {
  return (
    <Link
      to="/"
      className={cn("group inline-flex items-center", className)}
      aria-label="Praveen Artistry home"
    >
      <img
        src={logoImg}
        alt="Praveen Artistry — Make-up School & Studio"
        className={cn(
          "h-9 w-auto select-none border-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] md:h-11",
          imgClassName,
        )}
      />
    </Link>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-md",
        scrolled
          ? "border-white/10 bg-[#071B38]/95 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
          : "border-white/8 bg-[#071B38]/88 py-4",
      )}
    >
      <div className="mx-auto flex max-w-330 items-center justify-between px-5 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="relative py-2 text-[14px] font-medium text-slate-300 transition-colors hover:text-white data-[status=active]:text-[#FBC44B]"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="gold" size="lg" className="hidden md:inline-flex">
            <Link to="/register">Enquire Now</Link>
          </Button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/4 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#040D1E]/98 lg:hidden"
          >
            <nav className="flex flex-col px-5 py-6" aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    to={n.to}
                    activeOptions={{ exact: n.to === "/" }}
                    className="block border-b border-white/8 py-3.5 font-display text-lg font-semibold uppercase tracking-wider text-slate-200 data-[status=active]:text-[#FBC44B]"
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <Button asChild variant="gold" size="xl" className="mt-6">
                <Link to="/register">Enquire Now</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
