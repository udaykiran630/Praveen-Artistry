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
    <section className="relative overflow-hidden bg-transparent py-24 md:py-28">
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Visit Our Studio"
              title="Find us in"
              accent="Rajamahendravaram."
            />
            <div className="nvj-bento-card space-y-5 p-7 text-sm text-slate-300">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Studio Address
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-300">{s.address || STUDIO_ADDRESS}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Working Hours
                  </p>
                  <p className="mt-1 text-slate-300">{STUDIO_HOURS}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Phone
                  </p>
                  <a href={telLink(STUDIO_PHONE)} className="mt-1 block hover:text-[#FBC44B]">
                    {STUDIO_PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Email
                  </p>
                  <a href={`mailto:${s.email || STUDIO_EMAIL}`} className="mt-1 block hover:text-[#FBC44B]">
                    {s.email || STUDIO_EMAIL}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={GOOGLE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-linear-to-br from-[#FFD56B] to-[#FBC44B] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-[#040D1E] shadow-[0_4px_18px_rgba(251,196,75,0.35)] transition-transform hover:-translate-y-0.5"
                >
                  Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="frame-gold overflow-hidden">
              <iframe
                title="Praveen Artistry Makeup School & Studio Google Map"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-90 w-full border-0 md:h-112"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
