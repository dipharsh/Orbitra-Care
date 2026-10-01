"use client";

import { useState } from "react";
import { blogPosts, BlogPost } from "@/data/blog";
import { Search, Calendar, Clock, ArrowRight, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", "Cardiology", "Neurology", "Dentistry"];

  // Filter posts
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  return (
    <main className="min-h-screen bg-slate-50/20 py-24 md:py-32 space-y-16">
      {/* 1. Header Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center md:text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Journal
        </span>
        <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-3xl">
          Clinical Insights & Research
        </h1>
        <p className="text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          Deep-dives on predictive diagnostics, brain longevity strategies, aesthetic skin sciences, and health technology.
        </p>

        {/* Search */}
        <div className="max-w-md relative pt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 mt-2">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary text-text-main placeholder-slate-400 text-xs shadow-sm transition-all"
          />
        </div>
      </div>

      {/* 2. Featured Post Spotlight */}
      {featuredPost && activeCategory === "all" && !searchQuery && (
        <section className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 md:p-8">
            <div className="lg:col-span-7 relative aspect-video rounded-2xl overflow-hidden shadow-sm">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[10px] font-bold text-primary bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Featured — {featuredPost.category}
              </span>
              <h2 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-text-muted text-sm leading-relaxed">
                {featuredPost.excerpt}
              </p>
              
              <div className="flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <div className="h-10 w-10 rounded-full overflow-hidden bg-slate-100">
                  <img src={featuredPost.author.image} alt={featuredPost.author.name} className="h-full w-full object-cover" />
                </div>
                <div className="text-xs">
                  <span className="font-bold text-text-main block">{featuredPost.author.name}</span>
                  <span className="text-text-muted block">{featuredPost.author.role}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-text-muted pt-2">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {featuredPost.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {featuredPost.readTime}</span>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="w-full flex items-center justify-center py-3.5 rounded-xl text-white bg-slate-900 hover:bg-slate-800 font-bold text-xs shadow-sm transition-all cursor-pointer gap-1.5"
              >
                Read Full Article <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 3. Category selector */}
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4.5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer select-none border",
                activeCategory === cat
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white border-slate-200 text-text-muted hover:border-slate-350 hover:text-text-main"
              )}
            >
              {cat === "all" ? "View All" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Article Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[250px]">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-100">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 text-[9px] font-bold text-primary bg-white border border-blue-50 px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-5 md:p-6 space-y-3.5">
                  <h3 className="text-base font-bold text-text-main font-display tracking-tight leading-snug line-clamp-2 hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 md:p-6 pt-0 border-t border-slate-50 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full overflow-hidden bg-slate-100">
                    <img src={post.author.image} alt={post.author.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="text-[10px]">
                    <span className="font-bold text-text-main block">{post.author.name}</span>
                    <span className="text-text-muted block">{post.author.role}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-text-muted">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="w-full flex items-center justify-center py-2.5 rounded-xl border border-slate-200 hover:border-slate-350 text-[10px] font-bold text-text-main bg-white hover:bg-slate-50 transition-all cursor-pointer gap-1"
                >
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full py-16 text-center bg-white border border-slate-100 rounded-3xl p-8 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-text-main">No Articles Found</h3>
            <p className="text-xs text-text-muted max-w-sm mx-auto">
              We couldn't find any articles matching your search query. Try checking your spelling or explore another category.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
