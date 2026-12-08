import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { courseImage } from "@/lib/brand";
import type { Course } from "@/lib/site.functions";

export function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      className="nvj-bento-card group relative z-20 flex h-full flex-col"
    >
      <div className="relative z-20 aspect-4/3 overflow-hidden bg-[#040D1E] sm:aspect-4/5">
        <img
          src={courseImage(course)}
          alt={course.title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#040D1E] via-[#040D1E]/35 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[#FBC44B]/40 bg-[#040D1E]/80 px-2.5 py-0.5 font-display text-[10px] font-bold tracking-[0.14em] text-[#FBC44B] backdrop-blur-md sm:left-5 sm:top-5 sm:px-3 sm:py-1 sm:text-[11px]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-6 md:p-7">
        <div>
          <h3 className="min-h-10 font-display text-base font-bold uppercase tracking-[0.03em] text-white transition-colors group-hover:text-[#FBC44B] sm:min-h-14 sm:text-xl">
            {course.title}
          </h3>
          {course.tagline && (
            <p className="mt-1.5 min-h-9 text-xs leading-relaxed text-slate-300/85 line-clamp-2 sm:mt-2.5 sm:min-h-11 sm:text-[14px]">
              {course.tagline}
            </p>
          )}
        </div>
        <div className="mt-auto inline-flex items-center gap-2 pt-4 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B] sm:pt-5 sm:text-[11.5px]">
          View course{" "}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
        </div>
      </div>
    </Link>
  );
}
