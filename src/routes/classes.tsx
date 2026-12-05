import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import heroImg from "@/assets/course-professional.jpg";
import { Button } from "@/components/ui/button";
import { CourseFacts } from "@/components/site/CourseFacts";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { courseImage } from "@/lib/brand";
import { coursesQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Beauty Classes — Makeup & Hairstyling Courses | Praveen Artistry" },
      {
        name: "description",
        content:
          "Professional, bridal, HD and party makeup, hairstyling and basic-to-advanced training. Syllabus, outcomes, duration, fees and batch availability.",
      },
      { property: "og:title", content: "Beauty Classes at Praveen Artistry" },
      { property: "og:description", content: "Explore every makeup and hairstyling course — syllabus, outcomes, fees and batches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesQuery),
  component: Classes,
});

function Classes() {
  const { data } = useSuspenseQuery(coursesQuery);
  return (
    <>
      <PageHero
        eyebrow="Beauty Classes"
        title="Learn the craft. Shape your career."
        subtitle="Six focused programmes, taught hands-on with personal attention."
        image={heroImg}
      />

      <nav aria-label="Courses" className="sticky top-[74px] z-30 border-y border-white/10 bg-[#071B38]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] gap-4 overflow-x-auto px-5 py-3.5 md:px-6">
          {data.courses.map((c) => (
            <a
              key={c.id}
              href={`#${c.slug}`}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-[#FBC44B]/50 hover:text-[#FBC44B]"
            >
              {c.title.replace(" Course", "")}
            </a>
          ))}
        </div>
      </nav>

      {data.courses.map((course, i) => {
        const batches = data.batches.filter((b) => b.course_id === course.id);
        const flip = i % 2 === 1;
        return (
          <section
            key={course.id}
            id={course.slug}
            className={cn(
              "relative scroll-mt-36 overflow-hidden py-24 md:py-28",
              flip ? "border-y border-white/10 bg-[#071B38]" : "bg-[#040D1E]",
            )}
          >
            <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
            <div className="relative z-10 mx-auto grid max-w-[1320px] gap-14 px-5 md:grid-cols-12 md:px-6">
              <Reveal className={cn("md:col-span-5", flip && "md:order-2 md:col-start-8")}>
                <div className="frame-gold sticky top-36">
                  <img src={courseImage(course)} alt={course.title} loading="lazy" className="aspect-[4/5] w-full object-cover object-[center_25%]" />
                  <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-[#FBC44B]/45 bg-[#040D1E]/85 px-3.5 py-1 font-display text-sm font-bold tracking-[0.12em] text-[#FBC44B] backdrop-blur-md">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
              <div className={cn("md:col-span-6", flip ? "md:order-1 md:col-start-1" : "md:col-start-7")}>
                <Reveal>
                  <span className="nvj-pill-eyebrow">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FBC44B]" />
                    Course {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-white md:text-4xl">
                    {course.title}
                  </h2>
                  {course.tagline && (
                    <p className="mt-3 text-lg font-medium text-[#FBC44B]">{course.tagline}</p>
                  )}
                  {course.overview && <p className="mt-5 leading-[1.8] text-slate-300">{course.overview}</p>}
                </Reveal>

                <Reveal delay={0.1} className="mt-9">
                  <CourseFacts course={course} batches={batches} />
                </Reveal>

                {course.outcomes.length > 0 && (
                  <Reveal delay={0.1} className="nvj-bento-card mt-9 p-6 md:p-7">
                    <h3 className="eyebrow">What you&apos;ll learn</h3>
                    <ul className="mt-5 space-y-3.5">
                      {course.outcomes.map((o) => (
                        <li key={o} className="flex gap-3.5 text-slate-200">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#FBC44B]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}

                {course.syllabus.length > 0 && (
                  <Reveal delay={0.1} className="nvj-bento-card mt-6 p-6 md:p-7">
                    <h3 className="eyebrow">Syllabus</h3>
                    <ol className="mt-5 grid gap-x-8 sm:grid-cols-2">
                      {course.syllabus.map((m, k) => (
                        <li key={m} className="flex gap-3.5 border-b border-white/[0.08] py-3 text-sm text-slate-300">
                          <span className="font-display text-xs font-bold text-[#FBC44B]">{String(k + 1).padStart(2, "0")}</span>
                          {m}
                        </li>
                      ))}
                    </ol>
                  </Reveal>
                )}

                <Reveal delay={0.1} className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button asChild variant="gold" size="xl">
                    <Link to="/register" search={{ course: course.slug }}>Enquire Now</Link>
                  </Button>
                  <Button asChild variant="goldOutline" size="xl">
                    <Link to="/courses/$slug" params={{ slug: course.slug }}>Full course details</Link>
                  </Button>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
