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
import { GOOGLE_SHARE_URL, STUDIO_EMAIL, STUDIO_PHONE, telLink, whatsappLink } from "@/lib/brand";
import { EnquiryForm } from "./EnquiryForm";
import { FooterWaveCanvas } from "./FooterWaveCanvas";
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
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden
    >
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
      <div className="mt-2.5 h-0.5 w-4 rounded-full bg-[#F5B841]" />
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
          className="h-[1.5px] w-full bg-linear-to-r from-[#F5B841] via-[#FACC15] via-45% to-[#10B981]"
        />

        {/* Ambient bottom glow fallback for SSR before canvas mounts */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#9E762A]/20 via-[#10B981]/5 to-transparent"
        />

        {/* 60fps Animated Multi-Ribbon Waves, Constellation & Traveling Light Flares */}
        <FooterWaveCanvas />

        {/* Main Footer Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-28 pt-12 md:px-10 md:pt-16 lg:pb-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Column 1: Logo, Tagline, Phone, Mail/Google Link, Social Pills */}
            <div className="lg:col-span-4">
              <Logo imgClassName="h-11 md:h-12" />
              <p className="mt-5 max-w-68.75 text-[13.5px] leading-[1.65] text-slate-300/80">
                Praveen Artistry Makeup School &amp; Studio — hands-on bridal, HD, party makeup, and
                professional hairstyling training.
              </p>

              <ul className="mt-6 space-y-3 text-[13.5px] text-slate-200/95">
                <li className="flex items-center gap-3">
                  <SolidPhoneIcon className="h-4 w-4 shrink-0 text-[#FBC44B]" />
                  <a
                    href={telLink(STUDIO_PHONE)}
                    className="transition-colors hover:text-[#FBC44B]"
                  >
                    {STUDIO_PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <SolidMailIcon className="h-4 w-4 shrink-0 text-[#FBC44B]" />
                  <a
                    href={`mailto:${s.email || STUDIO_EMAIL}`}
                    className="transition-colors hover:text-[#FBC44B]"
                  >
                    {s.email || STUDIO_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <GooglePinIcon className="h-4 w-4 shrink-0 text-[#FBC44B]" />
                  <a
                    href={GOOGLE_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all transition-colors hover:text-[#FBC44B]"
                  >
                    {GOOGLE_SHARE_URL}
                  </a>
                </li>
              </ul>

              {/* 3 Circular Glass Social Buttons */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={whatsappLink(s.whatsapp, "Hello Praveen Artistry!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Praveen Artistry"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/10 bg-white/6 text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={s.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry on Instagram"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/10 bg-white/6 text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={GOOGLE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Artistry Google Profile"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/10 bg-white/6 text-slate-200 transition-colors hover:border-[#F5B841]/60 hover:bg-[#F5B841]/15 hover:text-[#F5B841]"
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
                      href={whatsappLink(
                        s.whatsapp,
                        "Hello Praveen Artistry, I'd like to enquire about classes.",
                      )}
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
                    <Link to="/masterclass" className="transition-colors hover:text-[#F5B841]">
                      Vijayawada Master Class
                    </Link>
                  </li>
                  <li>
                    <Link to="/warangal" className="transition-colors hover:text-[#F5B841]">
                      Warangal Seminar
                    </Link>
                  </li>
                  <li>
                    <Link to="/bhimavaram" className="transition-colors hover:text-[#F5B841]">
                      Bhimavaram Seminar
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
        className="fixed left-0 top-[62%] z-40 hidden -translate-y-1/2 cursor-pointer items-center gap-2 rounded-r-md bg-linear-to-b from-[#FDE047] via-[#F5B841] to-[#E59E1B] px-1.5 py-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A0F1E] shadow-[0_0_24px_rgba(245,184,65,0.45)] transition-transform duration-300 hover:translate-x-0.5 sm:flex"
        style={{ writingMode: "vertical-rl" }}
      >
        <Mail className="h-3.5 w-3.5 rotate-90 stroke-[2.2]" />
        <span>Quick Enquiry</span>
      </button>

      {/* Quick Enquiry Dialog */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="max-w-xl border-[#F5B841]/30 bg-surface text-foreground">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-foreground">
              Quick Enquiry
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Send us your details and our academy team will call you back, or call{" "}
              <a
                href={telLink(STUDIO_PHONE)}
                className="text-[#F5B841] underline-offset-4 hover:underline"
              >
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
