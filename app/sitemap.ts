import type { MetadataRoute } from "next";
import { fetchPrograms, fetchUniversities, fetchBlogs } from "@/lib/api";

const SITE = "https://globetrekconsultants.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, universities, blogs] = await Promise.all([
    fetchPrograms(),
    fetchUniversities(),
    fetchBlogs({ per_page: 100 }),
  ]);

  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly"): MetadataRoute.Sitemap[number] => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/programs", 0.9, "daily"),
    page("/universities", 0.9, "weekly"),
    page("/destinations/turkey", 0.8, "monthly"),
    page("/services", 0.7, "monthly"),
    page("/students", 0.6, "monthly"),
    page("/about", 0.6, "monthly"),
    page("/contact", 0.7, "monthly"),
    page("/careers", 0.4, "monthly"),
    page("/blog", 0.6, "weekly"),
    ...universities.map((u) => page(`/universities/${u.slug}`, 0.7, "weekly")),
    ...programs.map((p) => page(`/programs/${p.slug}`, 0.5, "weekly")),
    ...blogs.map((b) => page(`/blog/${b.slug}`, 0.5, "monthly")),
  ];
}
