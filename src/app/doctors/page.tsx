"use client";

import { useState } from "react";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import { 
  Star, 
  Languages, 
  Award, 
  ArrowRight, 
  Check, 
  ChevronDown, 
  ShieldCheck, 
  Activity, 
  Heart,
  Quote
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DoctorsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);

  // Extract unique departments that have active doctors
  const departments = [
    { id: "all", name: "All Specialists" },
    ...services.map((s) => ({ id: s.id, name: s.name.split(" & ")[0] }))
  ];

  const filteredDoctors = activeFilter === "all"
    ? doctors
    : doctors.filter((doc) => doc.departmentId === activeFilter);

  return (
    <main className="min-h-screen bg-slate-50/20 py-24 md:py-32 space-y-16">
      {/* Title Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center md:text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Orbitra Council
        </span>
        <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-3xl">
          Clinical Council & Experts
        </h1>
        <p className="text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          Meet our medical council, hailing from research academies and board associations, supported by machine diagnostics.
        </p>
      </div>

      {/* Specialty Filter Buttons */}
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-6">
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => {
                setActiveFilter(dept.id);
                setExpandedDoc(null);
              }}
              className={cn(
                "px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer select-none border",
                activeFilter === dept.id
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white border-slate-200/80 text-text-muted hover:border-slate-350 hover:text-text-main"
              )}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 gap-6">
        {filteredDoctors.map((doc) => {
          const isExpanded = expandedDoc === doc.id;

          return (
            <div
              key={doc.id}
              className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <div className="flex flex-col md:flex-row gap-6 md:items-center">
                {/* Image */}
                <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 self-start md:self-auto shadow-sm">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Details info */}
                <div className="flex-grow space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight leading-none">
                      {doc.name}
                    </h2>
                    <span className="text-[10px] font-bold text-primary bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                      {doc.experience} Experience
                    </span>
                  </div>
                  
                  <p className="text-sm font-semibold text-text-muted">
                    {doc.title}
                  </p>

                  <div className="flex flex-wrap items-center gap-y-1.5 gap-x-5 text-xs md:text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="h-4.5 w-4.5 fill-amber-400 stroke-amber-400" />
                      <strong className="text-text-main font-bold">{doc.rating}</strong> ({doc.reviewsCount} patient reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <Languages className="h-4.5 w-4.5" />
                      Languages: <strong className="text-text-main font-bold">{doc.languages.join(", ")}</strong>
                    </span>
                  </div>
                </div>

                {/* CTA actions */}
                <div className="flex md:flex-col gap-3 justify-between items-center self-stretch md:self-center border-t md:border-t-0 pt-4 md:pt-0">
                  <Link
                    href={`/booking?doc=${doc.id}`}
                    className="w-full md:w-auto px-5 py-3 text-xs font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-md shadow-primary/10 hover:shadow-lg transition-all text-center whitespace-nowrap cursor-pointer"
                  >
                    Schedule Consult
                  </Link>
                  <button
                    onClick={() => setExpandedDoc(isExpanded ? null : doc.id)}
                    className="text-xs font-bold text-text-muted hover:underline hover:text-text-main flex items-center gap-0.5 cursor-pointer"
                  >
                    {isExpanded ? "Collapse Details" : "View Biography"}
                    <ChevronDown className={cn("h-4 w-4 transition-transform duration-150", isExpanded && "rotate-180")} />
                  </button>
                </div>
              </div>

              {/* Collapsible Info Block */}
              {isExpanded && (
                <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm md:text-base leading-relaxed text-text-muted animate-fade-in">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-main">
                      Doctor Biography
                    </h3>
                    <p>{doc.biography}</p>
                    
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-1">
                      <span className="text-xs text-text-muted font-bold uppercase tracking-wider block">
                        Weekly Availability
                      </span>
                      <span className="text-sm font-bold text-text-main flex items-center gap-1.5">
                        {doc.availability.days.join(", ")} | {doc.availability.hours}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-main flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-primary" /> Credentials & Qualifications
                      </h3>
                      <p className="font-semibold text-text-main text-sm">{doc.qualification}</p>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-main flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-primary" /> Distinctions & Awards
                      </h3>
                      <ul className="space-y-1 list-disc list-inside text-sm">
                        {doc.awards.map((award, i) => (
                          <li key={i}>{award}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Reviews Segment */}
                  <div className="lg:col-span-12 border-t border-slate-100 pt-8 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-main">
                      Recent Verified Patient Reviews
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {doc.reviews.map((rev) => (
                        <div key={rev.id} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 space-y-3 relative">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-text-main text-sm">{rev.patientName}</span>
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star key={i} className="h-3.5 w-3.5 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs md:text-sm text-text-muted italic leading-relaxed">
                            "{rev.comment}"
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-text-muted font-bold uppercase tracking-wider">
                            <span>Consult Date: {rev.date}</span>
                            {rev.verified && (
                              <span className="text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                                <Check className="h-3 w-3 stroke-[2.5]" /> Verified Patient
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Verified Partner Reviews Footer */}
      <section className="bg-slate-900 text-white py-16 md:py-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">
              Global Standards
            </h2>
            <h3 className="text-2xl md:text-3.5xl font-bold font-display tracking-tight">
              Patient Satisfaction is Our Core Metric
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              We compile post-consultation surveys audited by third parties to monitor clinical comfort, communication, and overall outcome ratings.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
              <Quote className="h-8 w-8 text-primary/30" />
              <p className="text-sm text-slate-300 leading-relaxed italic">
                "The precision checkup at Orbitra Care was completely eye-opening. Dr. Chen’s diagnostic metrics allowed me to change my arterial aging path."
              </p>
              <div className="text-xs font-bold uppercase tracking-wider">
                — Arthur Vance, London
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
              <Quote className="h-8 w-8 text-primary/30" />
              <p className="text-sm text-slate-300 leading-relaxed italic">
                "Excellent sedative dental implant by Dr. Kim. Zero discomfort, beautiful natural porcelain alignment. Highly recommend Orbitra."
              </p>
              <div className="text-xs font-bold uppercase tracking-wider">
                — Natalie P., Paris
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
