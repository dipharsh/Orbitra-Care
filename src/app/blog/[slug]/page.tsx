import { blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, User, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface BlogPostPageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

// Generate static parameters for static site generation support
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Simple custom markdown-like renderer for mock content
  const renderParagraphs = (text: string) => {
    return text.split("\n\n").map((para, i) => {
      const trimmed = para.trim();
      if (!trimmed) return null;

      // Handle Headings
      if (trimmed.startsWith("###")) {
        return (
          <h4 key={i} className="text-lg md:text-xl font-bold font-display text-text-main mt-6 mb-2 tracking-tight">
            {trimmed.replace("###", "").trim()}
          </h4>
        );
      }
      if (trimmed.startsWith("##")) {
        return (
          <h3 key={i} className="text-xl md:text-2xl font-bold font-display text-text-main mt-8 mb-3 tracking-tight border-b border-slate-100 pb-2">
            {trimmed.replace("##", "").trim()}
          </h3>
        );
      }

      // Handle Bullet Points
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        const items = trimmed.split("\n").map((item) => item.replace(/^[-*]\s*/, "").trim());
        return (
          <ul key={i} className="list-disc list-inside space-y-2 text-text-muted my-4 text-sm md:text-base leading-relaxed pl-2">
            {items.map((item, idx) => (
              <li key={idx}>
                {item.includes(":") ? (
                  <>
                    <strong className="text-text-main font-bold">{item.split(":")[0]}:</strong>
                    {item.split(":")[1]}
                  </>
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
        );
      }

      // Handle Numbered Lists
      if (/^\d+\./.test(trimmed)) {
        const items = trimmed.split("\n").map((item) => item.replace(/^\d+\.\s*/, "").trim());
        return (
          <ol key={i} className="list-decimal list-inside space-y-2 text-text-muted my-4 text-sm md:text-base leading-relaxed pl-2">
            {items.map((item, idx) => (
              <li key={idx}>
                {item.includes(":") ? (
                  <>
                    <strong className="text-text-main font-bold">{item.split(":")[0]}:</strong>
                    {item.split(":")[1]}
                  </>
                ) : (
                  item
                )}
              </li>
            ))}
          </ol>
        );
      }

      // Default paragraph
      return (
        <p key={i} className="text-text-muted text-sm md:text-base leading-relaxed my-4 font-normal">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <main className="min-h-screen bg-white py-24 md:py-32">
      <article className="max-w-4xl mx-auto px-6 space-y-10">
        {/* Navigation link */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-text-main uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Journal
          </Link>
        </div>

        {/* Header Block */}
        <div className="space-y-4">
          <span className="text-[10px] font-bold text-white bg-primary px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display text-text-main tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-text-muted text-sm md:text-base leading-relaxed italic border-l-2 border-primary/25 pl-4 py-1">
            {post.excerpt}
          </p>
        </div>

        {/* Image Banner */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-premium">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Meta details & Author Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-6 border-y border-slate-100 items-center">
          <div className="md:col-span-8 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-100 flex-shrink-0">
              <img src={post.author.image} alt={post.author.name} className="h-full w-full object-cover" />
            </div>
            <div className="text-sm">
              <span className="font-bold text-text-main block">{post.author.name}</span>
              <span className="text-text-muted block text-xs">{post.author.role}</span>
            </div>
          </div>
          <div className="md:col-span-4 flex items-center justify-between text-xs text-text-muted md:justify-end md:gap-6">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}</span>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose prose-slate max-w-none prose-sm md:prose-base">
          {renderParagraphs(post.content)}
        </div>

        {/* Footer Support Section */}
        <div className="border-t border-slate-100 pt-10 mt-10">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <span className="flex items-center justify-center md:justify-start gap-1 text-xs font-bold text-primary">
                <ShieldCheck className="h-4 w-4" /> Verified Medical Content
              </span>
              <h4 className="text-base font-bold text-text-main">
                Reviewed by Orbitra Medical Council
              </h4>
              <p className="text-text-muted text-xs md:text-sm max-w-md">
                Our articles are researched and reviewed by certified board members to ensure clinical truth.
              </p>
            </div>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md shadow-primary/10 hover:shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              Consult with Doctor
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
