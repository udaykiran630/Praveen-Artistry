import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { courseImage } from "@/lib/brand";
import type { Course } from "@/lib/site.functions";

export function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      className="nvj-bento-card group relative z-20 flex flex-col"
    >
      <div className="relative z-20 aspect-4/5 overflow-hidden bg-[#040D1E]">
        <img
          src={courseImage(course)}
          alt={course.title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#040D1E] via-[#040D1E]/35 to-transparent" />
        <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-[#FBC44B]/40 bg-[#040D1E]/80 px-3 py-1 font-display text-[11px] font-bold tracking-[0.14em] text-[#FBC44B] backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-white transition-colors group-hover:text-[#FBC44B]">
            {course.title}
          </h3>
          {course.tagline && (
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300/85 line-clamp-2">
              {course.tagline}
            </p>
          )}
        </div>
        <div className="mt-5 inline-flex items-center gap-2 font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#FBC44B]">
          View course{" "}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
