"use client";

import { services } from "@/data/services";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface StepDepartmentProps {
  selectedDept: string;
  onSelect: (id: string) => void;
  onNext: () => void;
}

export default function StepDepartment({ selectedDept, onSelect, onNext }: StepDepartmentProps) {
  return (
    <div className="space-y-6">
      <div className="text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight">
          Select Clinical Specialty
        </h2>
        <p className="text-text-muted text-sm mt-1">
          Choose the department or area of wellness you want to consult.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((dept) => {
          // Dynamic Lucide icon lookup
          const LucideIcon = (Icons as any)[dept.icon] || Icons.HelpCircle;
          const isSelected = selectedDept === dept.id;

          return (
            <button
              key={dept.id}
              onClick={() => onSelect(dept.id)}
              className={cn(
                "flex items-start gap-4 p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer select-none",
                isSelected
                  ? "bg-blue-50/50 border-primary shadow-sm ring-1 ring-primary/30"
                  : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm"
              )}
            >
              <div className={cn(
                "p-3 rounded-xl transition-colors",
                isSelected ? "bg-primary text-white" : "bg-slate-50 text-text-muted"
              )}>
                <LucideIcon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-text-main">{dept.name}</h3>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                  {dept.shortDescription}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={onNext}
          disabled={!selectedDept}
          className={cn(
            "px-6 py-3 rounded-xl text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-1.5",
            selectedDept
              ? "bg-primary hover:bg-primary-hover shadow-md shadow-primary/10 hover:shadow-lg"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          Continue to Doctors
          <Icons.ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
