import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Eye, Tag } from "lucide-react";
import { fetchBlog, fetchBlogs } from "@/lib/api";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await fetchBlogs({ per_page: 50 });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlog(slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? `${post.title} — GlobeTrek Consultants`,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title:       post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      type:        "article",
      publishedTime: post.publishedAt ?? undefined,
    },
  };
}

function readingTime(content: string): string {
  const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchBlog(slug);
  if (!post) notFound();

  const catColor = post.category?.color ?? "#2b3799";

  const [relatedRaw] = await Promise.all([
    post.category
      ? fetchBlogs({ category: post.category.slug, per_page: 4 })
      : fetchBlogs({ per_page: 4 }),
  ]);
  const related = relatedRaw.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-surface">

      {/* Breadcrumb */}
      <div className="bg-white border-b border-border">
        <div className="container-gtc py-3">
          <nav className="flex items-center gap-2 text-xs text-navy/40">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-navy transition-colors">Blog</Link>
            {post.category && (
              <>
                <span>/</span>
                <Link href={`/blog?category=${post.category.slug}`} className="hover:text-navy transition-colors">
                  {post.category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-navy/70 line-clamp-1">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article header */}
      <div className="bg-navy-gradient py-10 lg:py-14 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="container-gtc relative z-10 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Blog
          </Link>

          {post.category && (
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full text-white mb-4"
              style={{ background: catColor }}
            >
              <Tag size={10} /> {post.category.name}
            </span>
          )}

          <h1
            className="font-display font-bold text-white leading-tight mb-4"
            style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)" }}
          >
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-white/60 text-[15px] leading-relaxed mb-6">{post.excerpt}</p>
          )}

          <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
            {post.publishedAt && (
              <span className="flex items-center gap-1.5">
                <Calendar size={13} /> {formatDate(post.publishedAt)}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Eye size={13} /> {post.views} views
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen size={13} /> {readingTime(post.content)}
            </span>
            {post.author && (
              <span className="flex items-center gap-1.5">
                By {post.author.name}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-gtc py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Article body */}
          <article className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-border p-7 lg:p-10">
              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              <style>{`
                .blog-content h2 { font-size: 1.25rem; font-weight: 700; color: #111749; margin-top: 2rem; margin-bottom: 0.75rem; font-family: var(--font-display, sans-serif); }
                .blog-content h3 { font-size: 1rem; font-weight: 700; color: #111749; margin-top: 1.5rem; margin-bottom: 0.5rem; }
                .blog-content p { font-size: 0.9375rem; line-height: 1.75; color: rgba(17,23,73,0.7); margin-bottom: 1rem; }
                .blog-content ul, .blog-content ol { padding-left: 1.5rem; margin-bottom: 1rem; }
                .blog-content li { font-size: 0.9375rem; line-height: 1.75; color: rgba(17,23,73,0.7); margin-bottom: 0.25rem; }
                .blog-content ul li { list-style-type: disc; }
                .blog-content ol li { list-style-type: decimal; }
                .blog-content strong { font-weight: 600; color: #111749; }
                .blog-content a { color: #2B5CE6; text-decoration: underline; }
                .blog-content table { width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; font-size: 0.875rem; }
                .blog-content th { text-align: left; font-weight: 600; color: #111749; padding: 0.6rem 0.75rem; background: #f1f5f9; border: 1px solid #e2e8f0; }
                .blog-content td { padding: 0.6rem 0.75rem; border: 1px solid #e2e8f0; color: rgba(17,23,73,0.7); }
                .blog-content tr:nth-child(even) td { background: #f8fafc; }
              `}</style>
            </div>

            {/* CTA box */}
            <div className="mt-6 bg-navy-gradient rounded-2xl p-7 text-white">
              <p className="font-bold text-lg mb-2">Ready to Study in Turkey?</p>
              <p className="text-white/60 text-sm mb-5">
                GlobeTrek Consultants handles everything — from admission to visa to airport pickup.
                Book a free consultation today.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/923238489843"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-light rounded-xl text-sm font-bold transition-colors"
                >
                  WhatsApp Us
                </a>
                <Link
                  href="/programs"
                  className="flex items-center gap-2 px-5 py-2.5 border border-white/25 hover:border-white/50 rounded-xl text-sm font-semibold transition-colors"
                >
                  Browse Programs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* Quick links */}
            <div className="bg-white rounded-2xl border border-border p-5">
              <h3 className="font-bold text-navy text-sm mb-3">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: "Browse Programs",  href: "/programs"     },
                  { label: "Universities",     href: "/universities" },
                  { label: "Our Services",     href: "/services"     },
                  { label: "Contact Us",       href: "/apply"        },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex items-center justify-between text-sm text-navy/60 hover:text-navy py-1.5 border-b border-border last:border-0 transition-colors"
                  >
                    {l.label}
                    <ArrowRight size={12} className="text-navy/30" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-bold text-navy text-sm mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/blog/${r.slug}`}
                      className="group block"
                    >
                      <div
                        className="rounded-xl aspect-video flex items-center justify-center mb-2 overflow-hidden"
                        style={{ background: `linear-gradient(135deg, ${r.category?.color ?? "#2b3799"}18, ${r.category?.color ?? "#2b3799"}30)` }}
                      >
                        <BookOpen size={24} className="opacity-20" style={{ color: r.category?.color ?? "#2b3799" }} />
                      </div>
                      {r.category && (
                        <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: r.category.color }}>
                          {r.category.name}
                        </span>
                      )}
                      <p className="text-xs font-semibold text-navy leading-snug mt-0.5 group-hover:text-gtc-blue transition-colors line-clamp-2">
                        {r.title}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/blog"
                  className="mt-4 flex items-center gap-1 text-xs font-semibold text-gtc-blue"
                >
                  View all posts <ArrowRight size={11} />
                </Link>
              </div>
            )}

          </aside>
        </div>
      </div>

    </div>
  );
}
