import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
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
import { FooterWaveCanvas } from "./FooterWaveCanvas";
import { InstagramIcon, WhatsAppIcon } from "./InstagramIcon";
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

function FooterMonogram() {
  return (
    <Link to="/" aria-label="Praveen Artistry home" className="inline-flex items-center gap-3 group">
      <svg
        viewBox="0 0 110 52"
        className="h-11 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="paGoldSlash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F5B841" />
            <stop offset="100%" stopColor="#C88A1E" />
          </linearGradient>
        </defs>
        {/* Bold white P */}
        <path
          d="M10 44V12H27C34.5 12 39 16 39 22.5C39 29 34.5 33 27 33H17.5V44H10ZM17.5 26.8H26.2C29.8 26.8 31.8 25.1 31.8 22.5C31.8 19.9 29.8 18.2 26.2 18.2H17.5V26.8Z"
          fill="#FFFFFF"
        />
        {/* Interlocking gold ribbon slash */}
        <path
          d="M36 44L52 12H60.5L44.5 44H36Z"
          fill="url(#paGoldSlash)"
        />
        {/* Bold white A / Studio crest */}
        <path
          d="M52 44L66 12H74.5L88.5 44H80.2L77.3 36.8H63.2L60.3 44H52ZM65.6 30.6H74.9L70.25 19.2L65.6 30.6Z"
          fill="#FFFFFF"
        />
        {/* Top-right 4-point star sparkle */}
        <path
          d="M93 5L94.7 10.3L100 12L94.7 13.7L93 19L91.3 13.7L86 12L91.3 10.3L93 5Z"
          fill="#FDE047"
        />
      </svg>
    </Link>
  );
}

function SolidPhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function SolidMailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Zm0 3.2V18h16V7.2l-8 5.2-8-5.2Zm8 3.4 7.7-5H4.3l7.7 5Z" />
    </svg>
  );
}

function GooglePinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function FooterColumnHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
        {title}
      </h3>
      <div className="mt-2.5 h-[2px] w-4 rounded-full bg-[#F5B841]" />
    </div>
  );
}

export function SiteFooter() {
  const s = useSettings();
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <footer className="relative overflow-hidden bg-[#030816] text-white">
        {/* Top gradient line: gold on left transitioning to emerald/teal on right */}
        <div
          aria-hidden
          className="h-[1.5px] w-full bg-gradient-to-r from-[#F5B841] via-[#FACC15] via-45% to-[#10B981]"
        />

        {/* Ambient bottom glow fallback for SSR before canvas mounts */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#9E762A]/20 via-[#10B981]/5 to-transparent"
        />

        {/* 60fps Animated Multi-Ribbon Waves, Constellation & Traveling Light Flares */}
        <FooterWaveCanvas />

        {/* Main Footer Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-14 md:px-10 md:pt-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Column 1: Logo, Tagline, Phone, Mail/Google Link, Social Pills */}
            <div className="lg:col-span-4">
              <FooterMonogram />
              <p className="mt-5 max-w-[275px] text-[13.5px] leading-[1.65] text-slate-300/80">
                Praveen Artistry Makeup School &amp; Studio — hands-on bridal, HD, party makeup, and professional hairstyling training.
              </p>

              <ul className="mt-6 space-y-3 text-[13.5px] text-slate-200/95">
                <li className="flex items-center gap-3">
                  <SolidPhoneIcon className="h-4 w-4 shrink-0 text-[#F5B841]" />
                  <a
                    href={telLink(STUDIO_PHONE)}
                    className="transition-colors hover:text-[#F5B841]"
                  >
                    {STUDIO_PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <SolidMailIcon className="h-4 w-4 shrink-0 text-[#F5B841]" />
                  <a
                    href={GOOGLE_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all transition-colors hover:text-[#F5B841]"
                  >
                    {GOOGLE_SHARE_URL}
                  </a>
                </li>
                {s.email && (
                  <li className="flex items-center gap-3">
                    <SolidMailIcon className="h-4 w-4 shrink-0 text-[#F5B841]" />
                    <a
                      href={`mailto:${s.email}`}
                      className="transition-colors hover:text-[#F5B841]"
                    >
                      {s.email}
                    </a>
                  </li>
                )}
              </ul>

              {/* 3 Circular Glass Social Buttons */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={whatsappLink(s.whatsapp, "Hello Praveen Artistry!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Praveen Artistry"
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={s.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry on Instagram"
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={GOOGLE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry Google Profile"
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
                >
                  <GooglePinIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Columns 2, 3, 4: Navigation Link Groups */}
            <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-6">
              {/* Column 2: CORE COURSES */}
              <div>
                <FooterColumnHeading title="Core Courses" />
                <ul className="mt-6 space-y-3 text-[13.5px] text-slate-300/85">
                  {COURSE_LINKS.map((item) => (
                    <li key={item.hash}>
                      <Link
                        to="/classes"
                        hash={item.hash}
                        className="transition-colors hover:text-[#F5B841]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: STUDIO & WORK */}
              <div>
                <FooterColumnHeading title="Studio & Work" />
                <ul className="mt-6 space-y-3 text-[13.5px] text-slate-300/85">
                  <li>
                    <Link
                      to="/classes"
                      hash="bridal-makeup"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      Bridal Artistry <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/classes"
                      hash="hd-makeup"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      HD Camera Looks <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </Link>
                  </li>
                  <li>
                    <a
                      href={s.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      Instagram (@mana_praveen) <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={GOOGLE_SHARE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      Google Studio Profile <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappLink(s.whatsapp, "Hello Praveen Artistry, I'd like to enquire about classes.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      WhatsApp Admissions <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 4: ACADEMY */}
              <div>
                <FooterColumnHeading title="Academy" />
                <ul className="mt-6 space-y-3 text-[13.5px] text-slate-300/85">
                  <li>
                    <Link to="/" className="transition-colors hover:text-[#F5B841]">
                      Home Platform
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="transition-colors hover:text-[#F5B841]">
                      About Praveen
                    </Link>
                  </li>
                  <li>
                    <Link to="/classes" className="transition-colors hover:text-[#F5B841]">
                      Beauty Classes
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setEnquiryOpen(true)}
                      className="cursor-pointer text-left transition-colors hover:text-[#F5B841]"
                    >
                      Quick Enquiry
                    </button>
                  </li>
                  <li>
                    <a
                      href={telLink(STUDIO_PHONE)}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5B841]"
                    >
                      Schedule Call <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copyright row sitting cleanly inside the bottom golden wave zone */}
          <div className="mt-20 pt-2 text-[12px] text-slate-300/75">
            <p>© {new Date().getFullYear()} Praveen Artistry. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Left-Edge Gold "QUICK ENQUIRY" Tab */}
      <button
        type="button"
        onClick={() => setEnquiryOpen(true)}
        aria-label="Open Quick Enquiry"
        className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 cursor-pointer items-center gap-2 rounded-r-md bg-gradient-to-b from-[#FDE047] via-[#F5B841] to-[#E59E1B] px-2 py-4 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0A0F1E] shadow-[0_0_24px_rgba(245,184,65,0.45)] transition-transform duration-300 hover:translate-x-0.5 sm:flex"
        style={{ writingMode: "vertical-rl" }}
      >
        <Mail className="h-3.5 w-3.5 rotate-90 stroke-[2.2]" />
        <span>Quick Enquiry</span>
      </button>

      {/* Quick Enquiry Dialog */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="max-w-xl border-[#F5B841]/30 bg-surface text-foreground">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-foreground">Quick Enquiry</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Send us your details and our academy team will call you back, or call{" "}
              <a href={telLink(STUDIO_PHONE)} className="text-[#F5B841] underline-offset-4 hover:underline">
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
