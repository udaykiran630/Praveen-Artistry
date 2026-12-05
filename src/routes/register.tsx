import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import heroImg from "@/assets/course-basic.jpg";
import { PageHero } from "@/components/site/PageHero";
import { RegistrationForm } from "@/components/site/RegistrationForm";
import { coursesQuery } from "@/lib/queries";

const searchSchema = z.object({
  course: z.string().optional(),
});

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Student Registration — Praveen Artistry Makeup School & Studio" },
      {
        name: "description",
        content: "Reserve your seat at Praveen Artistry Makeup School & Studio.",
      },
    ],
  }),
  validateSearch: (search) => searchSchema.parse(search),
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesQuery),
  component: RegisterPage,
});

function RegisterPage() {
  const { course: courseSlug } = Route.useSearch();
  const { data } = useSuspenseQuery(coursesQuery);
  const matchedCourse = data.courses.find((c) => c.slug === courseSlug);

  return (
    <>
      <PageHero
        eyebrow="Admissions Open"
        title="Student Registration."
        subtitle="Reserve your seat in the next batch. Our team will guide you through timings and fees."
        image={heroImg}
      />

      <section className="relative overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 md:px-6">
          <div className="nvj-bento-card p-5 md:p-10">
            <RegistrationForm
              courses={data.courses}
              batches={data.batches}
              defaultCourseId={matchedCourse?.id}
            />
          </div>
        </div>
      </section>
    </>
  );
}
