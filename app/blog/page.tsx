import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Eye, Tag } from "lucide-react";
import { fetchBlogs, fetchBlogCategories } from "@/lib/api";
import type { Blog } from "@/lib/types";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog — Study in Turkey Guides | GlobeTrek Consultants",
  description:
    "Expert guides for Pakistani students on studying in Turkey. University rankings, scholarships, visa process, cost of living, and student life — all covered.",
  alternates: { canonical: "/blog" },
};

function readingTime(content: string): string {
  const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}

function BlogCard({ post, featured = false }: { post: Blog; featured?: boolean }) {
  const catColor = post.category?.color ?? "#2b3799";

  if (featured) {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group block bg-white rounded-3xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 lg:grid lg:grid-cols-2"
      >
        {/* Image area */}
        <div
          className="aspect-video lg:aspect-auto relative overflow-hidden flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${catColor}22, ${catColor}44)` }}
        >
          <div
            className="absolute inset-0 opacity-[0.04]"
            aria-hidden
            style={{
              backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <BookOpen size={64} className="opacity-20" style={{ color: catColor }} />
          <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full text-white"
            style={{ background: catColor }}
          >
            Featured
          </span>
          {post.category && (
            <span className="absolute bottom-4 left-4 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-navy">
              {post.category.name}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-7 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-xs text-navy/40 mb-4">
            <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1"><Eye size={12} /> {post.views} views</span>
            <span>{readingTime(post.content)}</span>
          </div>
          <h2 className="font-display font-bold text-navy text-xl lg:text-2xl leading-tight mb-3 group-hover:text-gtc-blue transition-colors">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="text-navy/60 text-[15px] leading-relaxed mb-5 line-clamp-3">
              {post.excerpt}
            </p>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gtc-blue group-hover:gap-2.5 transition-all">
            Read article <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Image */}
      <div
        className="aspect-video relative flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${catColor}15, ${catColor}30)` }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          aria-hidden
          style={{
            backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <BookOpen size={40} className="opacity-20" style={{ color: catColor }} />
        {post.category && (
          <span
            className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full text-white"
            style={{ background: catColor }}
          >
            {post.category.name}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2.5 text-[11px] text-navy/35 mb-2.5">
          <span className="flex items-center gap-1"><Calendar size={11} /> {formatDate(post.publishedAt)}</span>
          <span>{readingTime(post.content)}</span>
        </div>
        <h3 className="font-bold text-navy text-sm leading-snug mb-2 group-hover:text-gtc-blue transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-navy/55 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>
        )}
        <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-gtc-blue">
          Read more <ArrowRight size={11} />
        </div>
      </div>
    </Link>
  );
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const [allPosts, categories] = await Promise.all([
    fetchBlogs({ per_page: 50 }),
    fetchBlogCategories(),
  ]);

  const posts = category
    ? allPosts.filter((p) => p.category?.slug === category)
    : allPosts;

  const featured = !category ? posts.find((p) => p.isFeatured) : undefined;
  const rest = featured ? posts.filter((p) => p.id !== featured.id) : posts;

  return (
    <div className="min-h-screen bg-surface">

      {/* Hero */}
      <div className="bg-navy-gradient py-10 lg:py-14 relative overflow-hidden">
        <div aria-hidden className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gtc-blue opacity-20 blur-[120px] pointer-events-none -translate-y-1/3 translate-x-1/4" />
        <div className="container-gtc relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">
            Study Guides & Tips
          </p>
          <h1
            className="font-display font-bold text-white mb-3 leading-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Everything You Need to Know
            <br className="hidden sm:block" />
            About Studying in Turkey
          </h1>
          <p className="text-white/50 text-[15px] max-w-lg leading-relaxed">
            Expert guides for Pakistani students — scholarships, visa process, university rankings, and life in Turkey.
          </p>
        </div>
      </div>

      {/* Category filter tabs */}
      {categories.length > 0 && (
        <div className="bg-white border-b border-border">
          <div className="container-gtc">
            <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-none">
              <Link
                href="/blog"
                className={cn(
                  "flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all",
                  !category
                    ? "bg-navy border-navy text-white"
                    : "bg-surface border-border text-navy/60 hover:border-navy/30 hover:text-navy",
                )}
              >
                All Posts
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blog?category=${cat.slug}`}
                  className={cn(
                    "flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all",
                    category === cat.slug
                      ? "text-white border-transparent"
                      : "bg-surface border-border text-navy/60 hover:border-navy/30 hover:text-navy",
                  )}
                  style={category === cat.slug ? { background: cat.color, borderColor: cat.color } : undefined}
                >
                  <Tag size={10} />
                  {cat.name}
                  {(cat.postsCount ?? 0) > 0 && (
                    <span className="opacity-60">({cat.postsCount})</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container-gtc py-10 lg:py-12">

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen size={40} className="text-navy/20 mx-auto mb-4" />
            <p className="text-navy/40 text-sm">No posts in this category yet.</p>
            <Link href="/blog" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gtc-blue">
              View all posts <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured post */}
            {featured && <BlogCard post={featured} featured />}

            {/* Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
