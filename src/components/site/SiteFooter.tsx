import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GOOGLE_SHARE_URL, STUDIO_PHONE, telLink, whatsappLink } from "@/lib/brand";
import { EnquiryForm } from "./EnquiryForm";
import { InstagramIcon, WhatsAppIcon } from "./InstagramIcon";
import { Logo } from "./SiteHeader";
import { useSettings } from "./useSettings";

const COURSE_LINKS = [
  { label: "Professional Makeup", hash: "professional-makeup" },
  { label: "Bridal Makeup", hash: "bridal-makeup" },
  { label: "HD Makeup", hash: "hd-makeup" },
  { label: "Party Makeup", hash: "party-makeup" },
  { label: "Hairstyling", hash: "hairstyling" },
  { label: "Basic To Advanced", hash: "basic-to-advanced" },
] as const;

const ENQUIRY_TOPICS = COURSE_LINKS.map((c) => c.label);

function FooterHeading({ title }: { title: string }) {
  return (
    <div>
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-foreground">{title}</p>
      <div className="mt-2.5 h-[2px] w-4 bg-gold" />
    </div>
  );
}

function GooglePinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function SiteFooter() {
  const s = useSettings();
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <footer className="relative overflow-hidden bg-[#040B1A] text-foreground">
        {/* Top gradient hairline */}
        <div
          aria-hidden
          className="h-[2px] w-full bg-gradient-to-r from-gold via-emerald-400/80 to-gold/40"
        />

        {/* Subtle architectural grid & constellation background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <svg
          aria-hidden
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <g stroke="rgba(214,183,121,0.16)" strokeWidth="0.7" fill="none">
            <path d="M120 70 L210 115 L310 60 L430 130" />
            <path d="M920 55 L1010 95 L1140 50 L1260 110" />
            <path d="M640 80 L735 45 L810 115" />
          </g>
          <g fill="rgba(243,229,190,0.45)">
            <circle cx="120" cy="70" r="1.4" />
            <circle cx="210" cy="115" r="1.1" />
            <circle cx="310" cy="60" r="1.5" />
            <circle cx="430" cy="130" r="1" />
            <circle cx="640" cy="80" r="1.2" />
            <circle cx="735" cy="45" r="1.5" />
            <circle cx="810" cy="115" r="1" />
            <circle cx="920" cy="55" r="1.4" />
            <circle cx="1010" cy="95" r="1.1" />
            <circle cx="1140" cy="50" r="1.5" />
            <circle cx="1260" cy="110" r="1.2" />
          </g>
        </svg>

        {/* Bottom glowing ambient wave layers */}
        <svg
          aria-hidden
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full"
        >
          <defs>
            <linearGradient id="footerWaveGoldFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D6B779" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#040B1A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="footerWaveTealFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#040B1A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="footerWaveGoldStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D6B779" stopOpacity="0.2" />
              <stop offset="28%" stopColor="#F3E5BE" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#D6B779" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F3E5BE" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="footerWaveTealStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#34D399" stopOpacity="0.7" />
              <stop offset="85%" stopColor="#14B8A6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.2" />
            </linearGradient>
            <filter id="footerNodeGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft teal ambient wave */}
          <path
            d="M0,150 C260,115 480,175 760,138 C1020,104 1230,118 1440,86 L1440,220 L0,220 Z"
            fill="url(#footerWaveTealFill)"
          />
          <path
            d="M0,150 C260,115 480,175 760,138 C1020,104 1230,118 1440,86"
            fill="none"
            stroke="url(#footerWaveTealStroke)"
            strokeWidth="1.5"
          />

          {/* Soft gold luminous wave */}
          <path
            d="M0,172 C220,140 340,95 540,138 C760,185 1040,165 1440,112 L1440,220 L0,220 Z"
            fill="url(#footerWaveGoldFill)"
          />
          <path
            d="M0,172 C220,140 340,95 540,138 C760,185 1040,165 1440,112"
            fill="none"
            stroke="url(#footerWaveGoldStroke)"
            strokeWidth="1.75"
          />

          {/* Glowing light nodes along the wave curves */}
          <g filter="url(#footerNodeGlow)">
            <circle cx="465" cy="126" r="3" fill="#FFF3D1" />
            <circle cx="655" cy="156" r="2.5" fill="#FDE68A" />
            <circle cx="870" cy="166" r="3" fill="#FFF3D1" />
            <circle cx="1095" cy="120" r="2.8" fill="#6EE7B7" />
            <circle cx="1310" cy="128" r="3" fill="#FFF3D1" />
          </g>
        </svg>

        {/* Main footer content */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left column: Brand + phone + Google address/mail + social icons */}
            <div className="lg:col-span-4">
              <Logo />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-300/80">
                Praveen Artistry Makeup School &amp; Studio — hands-on bridal, HD, party makeup, and professional hairstyling training.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200/90">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={telLink(STUDIO_PHONE)}
                    className="transition-colors hover:text-gold"
                  >
                    {STUDIO_PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={GOOGLE_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all transition-colors hover:text-gold"
                  >
                    <span>share.google/OsI2twceYCNYPvWOy</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </a>
                </li>
                {s.email && (
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-gold" />
                    <a href={`mailto:${s.email}`} className="transition-colors hover:text-gold">
                      {s.email}
                    </a>
                  </li>
                )}
              </ul>

              {/* Circular social icon buttons */}
              <div className="mt-7 flex items-center gap-3">
                <a
                  href={whatsappLink(s.whatsapp, "Hello Praveen Artistry!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Praveen Artistry"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={s.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={GOOGLE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry Google Profile & Location"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
                >
                  <GooglePinIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right 3 navigation columns */}
            <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
              {/* Column 1: Courses */}
              <div>
                <FooterHeading title="Courses" />
                <ul className="mt-6 space-y-3 text-sm text-slate-300/80">
                  {COURSE_LINKS.map((item) => (
                    <li key={item.hash}>
                      <Link
                        to="/classes"
                        hash={item.hash}
                        className="transition-colors hover:text-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Studio & Work */}
              <div>
                <FooterHeading title="Studio & Work" />
                <ul className="mt-6 space-y-3 text-sm text-slate-300/80">
                  <li>
                    <Link
                      to="/classes"
                      hash="bridal-makeup"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      Bridal Artistry <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/classes"
                      hash="hd-makeup"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      HD Camera Looks <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  </li>
                  <li>
                    <a
                      href={s.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      Instagram (@mana_praveen) <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={GOOGLE_SHARE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      Google Studio Profile <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappLink(s.whatsapp, "Hello Praveen Artistry, I'd like to enquire about classes.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      WhatsApp Admissions <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Academy */}
              <div>
                <FooterHeading title="Academy" />
                <ul className="mt-6 space-y-3 text-sm text-slate-300/80">
                  <li>
                    <Link to="/" className="transition-colors hover:text-gold">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="transition-colors hover:text-gold">
                      About Praveen
                    </Link>
                  </li>
                  <li>
                    <Link to="/classes" className="transition-colors hover:text-gold">
                      Beauty Classes
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setEnquiryOpen(true)}
                      className="cursor-pointer text-left transition-colors hover:text-gold"
                    >
                      Quick Enquiry
                    </button>
                  </li>
                  <li>
                    <a
                      href={telLink(STUDIO_PHONE)}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                    >
                      Call Studio <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom copyright bar */}
          <div className="mt-16 flex flex-col items-start justify-between gap-3 pt-4 text-xs text-slate-400/80 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Praveen Artistry. All Rights Reserved.</p>
            <p className="text-[0.7rem] tracking-[0.15em] uppercase text-slate-400/70">
              Makeup School &amp; Studio
            </p>
          </div>
        </div>
      </footer>

      {/* Left-edge sticky Quick Enquiry gold tab */}
      <button
        type="button"
        onClick={() => setEnquiryOpen(true)}
        aria-label="Open quick enquiry form"
        className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 cursor-pointer items-center gap-2 rounded-r-md bg-gradient-to-b from-gold-soft via-gold to-gold-deep px-2.5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground shadow-[0_8px_28px_rgba(214,183,121,0.38)] transition-transform duration-300 hover:translate-x-0.5 sm:flex"
        style={{ writingMode: "vertical-rl" }}
      >
        <Mail className="h-3.5 w-3.5 rotate-90" />
        <span>Quick Enquiry</span>
      </button>

      {/* Quick Enquiry Modal */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="max-w-xl border-gold/30 bg-surface text-foreground">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-foreground">Quick Enquiry</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Send us your details and our academy team will call you back, or reach us at{" "}
              <a href={telLink(STUDIO_PHONE)} className="text-gold underline-offset-4 hover:underline">
                {STUDIO_PHONE}
              </a>
              .
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <EnquiryForm topics={ENQUIRY_TOPICS} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
