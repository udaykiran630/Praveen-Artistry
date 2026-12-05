import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DEFAULT_COURSES, DEFAULT_SETTINGS, type Batch } from "./defaults";
import { getCourses, getCourseBySlug, getGallery, getSettings, getTestimonials } from "./site.functions";

const CLIENT_FETCH_TIMEOUT_MS = 1800;

/** Races a client network request against a timeout so slow connections fall back cleanly. */
function withTimeout<T>(promise: PromiseLike<T>, ms = CLIENT_FETCH_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("Query timeout")), ms);
    }),
  ]);
}

async function fetchCoursesClient() {
  try {
    const [{ data: courses, error }, { data: batches }] = await withTimeout(
      Promise.all([
        supabase.from("courses").select("*").eq("is_active", true).order("sort_order"),
        supabase.from("batches").select("*").order("start_date", { ascending: true, nullsFirst: false }),
      ]),
    );
    if (error || !courses || courses.length === 0) {
      return { courses: DEFAULT_COURSES, batches: batches ?? [] };
    }
    return { courses, batches: batches ?? [] };
  } catch {
    return { courses: DEFAULT_COURSES, batches: [] as Batch[] };
  }
}

async function fetchCourseBySlugClient(slug: string) {
  try {
    const { data: course } = await withTimeout(
      supabase
        .from("courses")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle(),
    );

    const matchedCourse = course || DEFAULT_COURSES.find((c) => c.slug === slug) || null;
    if (!matchedCourse) return { course: null, batches: [] as Batch[] };

    const { data: batches } = await withTimeout(
      supabase
        .from("batches")
        .select("*")
        .eq("course_id", matchedCourse.id)
        .order("start_date", { ascending: true, nullsFirst: false }),
    );

    return { course: matchedCourse, batches: batches ?? [] };
  } catch {
    const fallback = DEFAULT_COURSES.find((c) => c.slug === slug) || null;
    return { course: fallback, batches: [] as Batch[] };
  }
}

async function fetchGalleryClient() {
  try {
    const { data } = await withTimeout(
      supabase
        .from("gallery_items")
        .select("*")
        .order("sort_order")
        .order("created_at", { ascending: false }),
    );
    return data ?? [];
  } catch {
    return [];
  }
}

async function fetchTestimonialsClient() {
  try {
    const { data } = await withTimeout(
      supabase
        .from("testimonials")
        .select("*")
        .eq("is_published", true)
        .order("sort_order")
        .order("created_at", { ascending: false }),
    );
    return data ?? [];
  } catch {
    return [];
  }
}

async function fetchSettingsClient() {
  try {
    const { data } = await withTimeout(
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    );
    return data || DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export const coursesQuery = queryOptions({
  queryKey: ["courses"],
  queryFn: () => (typeof window !== "undefined" ? fetchCoursesClient() : getCourses()),
  initialData: () => ({ courses: DEFAULT_COURSES, batches: [] as Batch[] }),
  initialDataUpdatedAt: 0,
  staleTime: 60_000,
});

export const courseQuery = (slug: string) =>
  queryOptions({
    queryKey: ["course", slug],
    queryFn: () => (typeof window !== "undefined" ? fetchCourseBySlugClient(slug) : getCourseBySlug({ data: { slug } })),
    staleTime: 60_000,
  });

export const galleryQuery = queryOptions({
  queryKey: ["gallery"],
  queryFn: () => (typeof window !== "undefined" ? fetchGalleryClient() : getGallery()),
  staleTime: 60_000,
});

export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: () => (typeof window !== "undefined" ? fetchTestimonialsClient() : getTestimonials()),
  staleTime: 60_000,
});

export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: () => (typeof window !== "undefined" ? fetchSettingsClient() : getSettings()),
  initialData: DEFAULT_SETTINGS,
  initialDataUpdatedAt: 0,
  staleTime: 60_000,
});
