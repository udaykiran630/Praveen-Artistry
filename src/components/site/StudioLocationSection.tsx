import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_SHARE_URL,
  STUDIO_ADDRESS,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  STUDIO_PHONE,
  telLink,
} from "@/lib/brand";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useSettings } from "./useSettings";

export function StudioLocationSection() {
  const s = useSettings();

  return (
    <section className="relative overflow-hidden bg-transparent py-12 md:py-28">
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 space-y-4 lg:col-span-5 lg:space-y-6">
            <SectionHeading
              eyebrow="Visit Our Studio"
              title="Find us in"
              accent="Rajamahendravaram."
            />
            <div className="nvj-bento-card space-y-3.5 p-4 text-xs text-slate-300 sm:space-y-5 sm:p-6 sm:text-sm md:p-7">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs">
                    Studio Address
                  </p>
                  <p className="mt-1 wrap-break-word leading-relaxed text-slate-300">
                    {s.address || STUDIO_ADDRESS}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs">
                    Working Hours
                  </p>
                  <p className="mt-1 text-slate-300">{STUDIO_HOURS}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs">
                    Phone
                  </p>
                  <a href={telLink(STUDIO_PHONE)} className="mt-1 block hover:text-[#FBC44B]">
                    {STUDIO_PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs">
                    Email
                  </p>
                  <a href={`mailto:${s.email || STUDIO_EMAIL}`} className="mt-1 block break-all hover:text-[#FBC44B]">
                    {s.email || STUDIO_EMAIL}
                  </a>
                </div>
              </div>

              <div className="pt-1 sm:pt-2">
                <a
                  href={GOOGLE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-linear-to-br from-[#FFD56B] to-[#FBC44B] px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#040D1E] shadow-[0_4px_18px_rgba(251,196,75,0.35)] transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-5 sm:text-xs"
                >
                  Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="frame-gold w-full overflow-hidden">
              <iframe
                title="Praveen Artistry Makeup School & Studio Google Map"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-56 w-full border-0 sm:h-72 lg:h-112"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
