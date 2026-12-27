import type { Program, University, Blog, BlogCategory } from "@/lib/types";
import { PROGRAMS as STATIC_PROGRAMS } from "@/lib/programs-data";
import { UNIVERSITIES as STATIC_UNIVERSITIES } from "@/lib/universities-data";
import { normalizeProgram } from "@/lib/programs-format";

// Server-side (SSR/ISR): talk directly to Laravel via LARAVEL_API_URL (set on VPS).
// Client-side (browser): use /crm-api which Next.js proxies to Laravel — no CORS needed.
const CRM_API =
  typeof window === "undefined"
    ? (process.env.LARAVEL_API_URL ?? "http://localhost/laravel-dummy/public/api/v1")
    : "/crm-api";

export async function fetchPrograms(): Promise<Program[]> {
  try {
    // The CRM returns at most 100 per page, so read every page.
    const all: Program[] = [];
    for (let page = 1, last = 1; page <= last; page++) {
      const res = await fetch(`${CRM_API}/public/programs?per_page=100&page=${page}`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) return STATIC_PROGRAMS;
      const data = await res.json();
      if (!data.data) return STATIC_PROGRAMS;
      all.push(...(data.data as Program[]).map(normalizeProgram));
      last = data.meta?.last_page ?? 1;
    }
    return all;
  } catch {
    return STATIC_PROGRAMS;
  }
}

export async function fetchProgram(slug: string): Promise<Program | null> {
  try {
    const res = await fetch(`${CRM_API}/public/programs/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return STATIC_PROGRAMS.find((p) => p.slug === slug) ?? null;
    const data = await res.json();
    return data.data ? normalizeProgram(data.data as Program) : null;
  } catch {
    return STATIC_PROGRAMS.find((p) => p.slug === slug) ?? null;
  }
}

export async function fetchUniversities(params?: { country?: string; search?: string }): Promise<University[]> {
  try {
    const q = new URLSearchParams({ per_page: "200" });
    if (params?.country) q.set("country", params.country);
    if (params?.search)  q.set("search",  params.search);
    const res = await fetch(`${CRM_API}/public/universities?${q}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return STATIC_UNIVERSITIES;
    const data = await res.json();
    return ((data.data as University[]) ?? STATIC_UNIVERSITIES);
  } catch {
    return STATIC_UNIVERSITIES;
  }
}

export async function fetchUniversity(slug: string): Promise<University | null> {
  try {
    const res = await fetch(`${CRM_API}/public/universities/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return STATIC_UNIVERSITIES.find((u) => u.slug === slug) ?? null;
    const data = await res.json();
    return (data.data ?? null) as University | null;
  } catch {
    return STATIC_UNIVERSITIES.find((u) => u.slug === slug) ?? null;
  }
}

export async function fetchUniversityPrograms(universityId: string): Promise<Program[]> {
  try {
    const q = new URLSearchParams({ university_id: universityId, per_page: "100" });
    const res = await fetch(`${CRM_API}/public/programs?${q}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return STATIC_PROGRAMS.filter((p) => p.universityId === universityId);
    const data = await res.json();
    return ((data.data as Program[] | undefined)?.map(normalizeProgram)
      ?? STATIC_PROGRAMS.filter((p) => p.universityId === universityId));
  } catch {
    return STATIC_PROGRAMS.filter((p) => p.universityId === universityId);
  }
}

export async function fetchBlogs(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  per_page?: number;
}): Promise<Blog[]> {
  try {
    const q = new URLSearchParams({ per_page: String(params?.per_page ?? 12) });
    if (params?.category) q.set("category", params.category);
    if (params?.search)   q.set("search",   params.search);
    if (params?.featured) q.set("featured", "1");
    const res = await fetch(`${CRM_API}/public/blogs?${q}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.data as Blog[]) ?? [];
  } catch {
    return [];
  }
}

export async function fetchBlog(slug: string): Promise<Blog | null> {
  try {
    const res = await fetch(`${CRM_API}/public/blogs/${encodeURIComponent(slug)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.data ?? null) as Blog | null;
  } catch {
    return null;
  }
}

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  try {
    const res = await fetch(`${CRM_API}/public/blogs/categories`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.data as BlogCategory[]) ?? [];
  } catch {
    return [];
  }
}
