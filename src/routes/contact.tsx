import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/course-party.jpg";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/InstagramIcon";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StudioLocationSection } from "@/components/site/StudioLocationSection";
import { useSettings } from "@/components/site/useSettings";
import { GOOGLE_SHARE_URL, STUDIO_ADDRESS, STUDIO_EMAIL, STUDIO_PHONE, telLink, whatsappLink } from "@/lib/brand";
import { coursesQuery } from "@/lib/queries";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Praveen Artistry Makeup School & Studio" },
      {
        name: "description",
        content: "Get in touch with Praveen Artistry Makeup School & Studio for courses, workshops, and bookings.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesQuery),
  component: ContactPage,
});

function ContactPage() {
  const s = useSettings();
  const { data } = useSuspenseQuery(coursesQuery);
  const topics = data.courses.map((c) => c.title);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Praveen Artistry."
        subtitle="Have questions about course fees, batch timings or bridal bookings? Send us an enquiry."
        image={heroImg}
      />

      <section className="relative overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto grid max-w-330 gap-8 px-4 lg:grid-cols-12 lg:gap-12 md:px-6">
          <div className="min-w-0 space-y-5 lg:col-span-5 lg:space-y-6">
            <SectionHeading eyebrow="Get in touch" title="Visit or" accent="reach out." />
            <div className="nvj-bento-card space-y-4 p-4 text-xs text-slate-300 sm:space-y-5 sm:p-7 sm:text-sm">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">Phone</p>
                  <a href={telLink(STUDIO_PHONE)} className="mt-1 block hover:text-[#FBC44B]">
                    {STUDIO_PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">Email</p>
                  <a href={`mailto:${s.email || STUDIO_EMAIL}`} className="mt-1 block hover:text-[#FBC44B]">
                    {s.email || STUDIO_EMAIL}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">Studio Address</p>
                  <p className="mt-1 text-slate-300">{s.address || STUDIO_ADDRESS}</p>
                  <a
                    href={GOOGLE_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs font-semibold text-[#FBC44B] hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">WhatsApp</p>
                  <a
                    href={whatsappLink(s.whatsapp, "Hello Praveen Artistry!")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block hover:text-[#FBC44B]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">Instagram</p>
                  <a
                    href={s.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block hover:text-[#FBC44B]"
                  >
                    @mana_praveen
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="nvj-bento-card p-7 md:p-10 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-white">
              Send an enquiry
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Fill out the form below and our admissions desk will respond shortly.
            </p>
            <div className="mt-8">
              <EnquiryForm topics={topics} />
            </div>
          </div>
        </div>
      </section>

      <StudioLocationSection />
    </>
  );
}
