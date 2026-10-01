"use client";

import { useState } from "react";
import { doctors, Doctor } from "@/data/doctors";
import { Star, Award, MessageSquare, ArrowRight, ArrowLeft, Languages, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepDoctorProps {
  selectedDept: string;
  selectedDoctorId: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepDoctor({
  selectedDept,
  selectedDoctorId,
  onSelect,
  onNext,
  onBack
}: StepDoctorProps) {
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);

  // Filter doctors by selected department
  const filteredDoctors = doctors.filter(
    (doc) => doc.departmentId === selectedDept
  );

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight">
            Choose Medical Practitioner
          </h2>
          <p className="text-text-muted text-sm mt-1">
            Select a specialist on duty for your chosen department.
          </p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text-main self-start md:self-auto cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Change Specialty
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredDoctors.map((doc) => {
          const isSelected = selectedDoctorId === doc.id;
          const isExpanded = expandedDoc === doc.id;

          return (
            <div
              key={doc.id}
              className={cn(
                "rounded-2xl border transition-all duration-200 overflow-hidden",
                isSelected
                  ? "bg-blue-50/20 border-primary ring-1 ring-primary/20 shadow-sm"
                  : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm"
              )}
            >
              {/* Main Info Row */}
              <div className="p-5 md:p-6 flex flex-col sm:flex-row gap-5 items-start">
                <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-text-main leading-tight">
                      {doc.name}
                    </h3>
                    <span className="text-[10px] font-bold text-primary bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                      {doc.experience} Experience
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-text-muted">
                    {doc.title}
                  </p>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber-400 stroke-amber-400" />
                      <strong className="text-text-main">{doc.rating}</strong> ({doc.reviewsCount} reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <Languages className="h-4 w-4" />
                      {doc.languages.join(", ")}
                    </span>
                  </div>
                </div>

                {/* Select button */}
                <div className="w-full sm:w-auto flex sm:flex-col gap-3 justify-between items-center self-stretch sm:self-center border-t sm:border-t-0 pt-4 sm:pt-0">
                  <button
                    onClick={() => onSelect(doc.id)}
                    className={cn(
                      "w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5",
                      isSelected
                        ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10"
                        : "bg-slate-50 text-text-main border border-slate-200/80 hover:bg-slate-100"
                    )}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" /> Selected
                      </>
                    ) : (
                      "Select Doctor"
                    )}
                  </button>
                  <button
                    onClick={() => setExpandedDoc(isExpanded ? null : doc.id)}
                    className="text-xs font-bold text-primary hover:underline hover:text-primary-hover flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
                  >
                    {isExpanded ? "Hide Profile" : "Read biography"}
                  </button>
                </div>
              </div>

              {/* Bio & Awards Dropdown */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-50 bg-slate-50/50 space-y-4 text-sm animate-fade-in">
                  <div className="space-y-1">
                    <strong className="text-text-main text-xs uppercase tracking-wider block font-bold">
                      Biography
                    </strong>
                    <p className="text-text-muted leading-relaxed">
                      {doc.biography}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <strong className="text-text-main text-xs uppercase tracking-wider block font-bold flex items-center gap-1">
                        <Award className="h-4 w-4 text-primary" /> Credentials & Education
                      </strong>
                      <span className="text-text-muted leading-relaxed font-medium">
                        {doc.qualification}
                      </span>
                    </div>
                    {doc.awards.length > 0 && (
                      <div className="space-y-1.5">
                        <strong className="text-text-main text-xs uppercase tracking-wider block font-bold flex items-center gap-1">
                          <Award className="h-4 w-4 text-primary" /> Distinctions
                        </strong>
                        <ul className="list-disc list-inside text-text-muted space-y-1">
                          {doc.awards.map((award, i) => (
                            <li key={i}>{award}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-between pt-4">
        <button
          onClick={onBack}
          className="px-5 py-3 rounded-xl text-sm font-bold text-text-main border border-slate-200/80 hover:bg-slate-50 cursor-pointer transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedDoctorId}
          className={cn(
            "px-6 py-3 rounded-xl text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-1.5",
            selectedDoctorId
              ? "bg-primary hover:bg-primary-hover shadow-md shadow-primary/10 hover:shadow-lg"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          Continue to Schedule
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
