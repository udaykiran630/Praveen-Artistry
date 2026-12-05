import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { CourseFacts } from "@/components/site/CourseFacts";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { courseImage } from "@/lib/brand";
import { courseQuery } from "@/lib/queries";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(courseQuery(params.slug)),
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(courseQuery(slug));
  const { course, batches } = data;

  if (!course) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#040D1E] px-5 text-center">
        <div className="nvj-bento-card max-w-md p-10">
          <span className="nvj-pill-eyebrow">Course Not Found</span>
          <h1 className="mt-5 font-display text-3xl font-bold uppercase text-white">Course unavailable</h1>
          <p className="mt-3 text-sm text-slate-300">
            This course could not be found. Browse all available courses below.
          </p>
          <div className="mt-7">
            <Button asChild variant="gold" size="lg">
              <Link to="/courses">View all courses</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const image = courseImage(course);

  return (
    <>
      <PageHero
        eyebrow="Course Details"
        title={course.title}
        {...(course.tagline ? { subtitle: course.tagline } : {})}
        image={image}
      />

      <section className="relative overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <Link
            to="/classes"
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FBC44B] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Beauty Classes
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="frame-gold sticky top-28">
                <img
                  src={image}
                  alt={course.title}
                  className="aspect-4/5 w-full object-cover object-[center_25%]"
                />
              </div>
            </Reveal>

            <div className="space-y-8 lg:col-span-7">
              {course.overview && (
                <Reveal className="nvj-bento-card p-7">
                  <h2 className="eyebrow">Overview</h2>
                  <p className="mt-4 leading-[1.8] text-slate-300">{course.overview}</p>
                  {course.practical_details && (
                    <p className="mt-4 text-sm leading-relaxed text-[#FBC44B]">{course.practical_details}</p>
                  )}
                </Reveal>
              )}

              <Reveal delay={0.05}>
                <CourseFacts course={course} batches={batches} />
              </Reveal>

              {course.outcomes.length > 0 && (
                <Reveal delay={0.1} className="nvj-bento-card p-7">
                  <h2 className="eyebrow">What you&apos;ll learn</h2>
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
                <Reveal delay={0.12} className="nvj-bento-card p-7">
                  <h2 className="eyebrow">Syllabus</h2>
                  <ol className="mt-5 grid gap-x-8 sm:grid-cols-2">
                    {course.syllabus.map((m, k) => (
                      <li key={m} className="flex gap-3.5 border-b border-white/8 py-3 text-sm text-slate-300">
                        <span className="font-display text-xs font-bold text-[#FBC44B]">
                          {String(k + 1).padStart(2, "0")}
                        </span>
                        {m}
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}

              <Reveal delay={0.15} className="flex flex-col gap-4 sm:flex-row">
                <Button asChild variant="gold" size="xl">
                  <Link to="/register" search={{ course: course.slug }}>
                    Enquire Now
                  </Link>
                </Button>
                <Button asChild variant="goldOutline" size="xl">
                  <Link to="/contact">Talk to us</Link>
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
