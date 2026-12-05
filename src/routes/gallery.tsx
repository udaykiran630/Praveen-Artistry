import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/course-hd.jpg";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { GALLERY_CATEGORIES } from "@/lib/brand";
import { galleryQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Portfolio & Gallery — Praveen Artistry Makeup School & Studio" },
      {
        name: "description",
        content: "Bridal, HD, reception, party makeup, hairstyling and student work from Praveen Artistry.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data: items } = useQuery(galleryQuery);
  const [category, setCategory] = useState<string>("all");

  const filtered = (items ?? []).filter((item) => category === "all" || item.category === category);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Studio & Student Work."
        subtitle="Bridal, HD, reception, party looks and hairstyling created at Praveen Artistry."
        image={heroImg}
      />

      <section className="relative overflow-hidden bg-transparent py-20 md:py-28">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                category === "all"
                  ? "border-[#FBC44B] bg-[#FBC44B] text-[#040D1E]"
                  : "border-white/15 bg-white/4 text-slate-300 hover:border-[#FBC44B]/50 hover:text-[#FBC44B]",
              )}
            >
              All
            </button>
            {GALLERY_CATEGORIES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setCategory(c.value)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                  category === c.value
                    ? "border-[#FBC44B] bg-[#FBC44B] text-[#040D1E]"
                    : "border-white/15 bg-white/4 text-slate-300 hover:border-[#FBC44B]/50 hover:text-[#FBC44B]",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-12">
              <GalleryGrid items={filtered} />
            </div>
          ) : (
            <div className="nvj-bento-card mt-12 p-10 text-center">
              <SectionHeading
                align="center"
                eyebrow="Gallery"
                title="Portfolio updates"
                accent="coming soon."
                intro="Explore our courses or connect with us on Instagram to view recent studio looks."
              />
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/classes">Explore Beauty Classes</Link>
                </Button>
                <Button asChild variant="goldOutline" size="lg">
                  <Link to="/register">Register Now</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
