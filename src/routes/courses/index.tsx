import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/course-bridal.jpg";
import { CourseCard } from "@/components/site/CourseCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { coursesQuery } from "@/lib/queries";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Courses & Fees — Praveen Artistry Makeup School & Studio" },
      {
        name: "description",
        content:
          "Explore all makeup and hairstyling programmes at Praveen Artistry — Professional, Bridal, HD, Party Makeup, Hairstyling, and Basic to Advanced.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesQuery),
  component: CoursesPage,
});

function CoursesPage() {
  const { data } = useSuspenseQuery(coursesQuery);

  return (
    <>
      <PageHero
        eyebrow="Courses & Fees"
        title="Courses crafted for every ambition."
        subtitle="Explore our six hands-on makeup and hairstyling programmes."
        image={heroImg}
      />

      <section className="relative overflow-hidden bg-transparent py-20 md:py-28">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-5 md:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Curriculum" title="Choose your" accent="programme." />
            <Button asChild variant="gold" size="lg">
              <Link to="/register">Register Now</Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {data.courses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.08}>
                <CourseCard course={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
