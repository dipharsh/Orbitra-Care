"use client";

import { useState } from "react";
import Link from "next/link";
import { faqs } from "@/data/faqs";
import Accordion from "@/components/ui/Accordion";
import { Search, HelpCircle, ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", "General", "Services", "Booking & Insurance", "Technology & Security"];

  // Filter FAQs based on search and category
  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-slate-50/20 py-24 md:py-32 space-y-12">
      {/* 1. Header Section */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Support
        </span>
        <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-text-main">
          Frequently Answered Questions
        </h1>
        <p className="text-text-muted text-sm md:text-base leading-relaxed">
          Find instant answers to scheduling, clinical technology, insurance partners, and data security.
        </p>

        {/* 2. Interactive Search Bar */}
        <div className="max-w-xl mx-auto relative pt-4">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 mt-4">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Search FAQs (e.g. cardiac screening, insurance)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary text-text-main placeholder-slate-400 text-sm shadow-sm transition-all"
          />
        </div>
      </div>

      {/* 3. Category Selectors */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-6">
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

      {/* 4. FAQs Accordion */}
      <div className="max-w-3xl mx-auto px-6 pb-12 min-h-[300px]">
        {filteredFAQs.length > 0 ? (
          <Accordion items={filteredFAQs} />
        ) : (
          <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm space-y-3">
            <HelpCircle className="h-10 w-10 text-slate-300 mx-auto stroke-1" />
            <h3 className="text-base font-bold text-text-main">No Matches Found</h3>
            <p className="text-xs text-text-muted max-w-sm mx-auto">
              We couldn't find any FAQs matching your search terms. Try refining your keywords or browse all categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="text-xs text-primary font-bold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* 5. Support CTA footer card */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-lg font-bold">Have a different question?</h3>
            <p className="text-slate-400 text-xs md:text-sm">
              Our patient billing and support coordinators are available live.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 transition-colors shadow-sm cursor-pointer"
            >
              Contact Support
            </Link>
            <a
              href="https://wa.me/18006724872"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-xs font-bold text-white border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4.5 w-4.5 text-emerald-400" /> WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
