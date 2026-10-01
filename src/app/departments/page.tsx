import { services } from "@/data/services";
import * as Icons from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Clinical Departments | Orbitra Care",
  description: "Browse our medical departments including cardiology, intensive care, diagnostics, pediatrics, neurology, and aesthetic skin care.",
};

const allDepts = [
  { id: "cardiology", name: "Cardiology", desc: "AI heart screening & arterial pressure diagnostics", icon: Icons.Heart, color: "text-rose-500 bg-rose-50" },
  { id: "neurology", name: "Neurology", desc: "EEG wave analysis, pain interception & nerve care", icon: Icons.Brain, color: "text-purple-500 bg-purple-50" },
  { id: "dermatology", name: "Dermatology", desc: "Spectral derm-scans, mole analysis & laser therapy", icon: Icons.Sparkles, color: "text-emerald-500 bg-emerald-50" },
  { id: "orthopedics", name: "Orthopedics", desc: "Joint conservation, biomechanics & robotic surgery", icon: Icons.Activity, color: "text-blue-500 bg-blue-50" },
  { id: "dentistry", name: "Dentistry", desc: "Smile blueprint, veneers & guided implants", icon: Icons.Smile, color: "text-amber-500 bg-amber-50" },
  { id: "pediatrics", name: "Pediatrics", desc: "Sensory development screening & family counseling", icon: Icons.Baby, color: "text-indigo-500 bg-indigo-50" },
  { id: "emergency", name: "Emergency & ICU", desc: "24/7 trauma response, cardiac arrest & critical care", icon: Icons.AlertTriangle, color: "text-red-500 bg-red-50" },
  { id: "diagnostics", name: "Diagnostic Labs", desc: "Genetic sequencing, blood chemistry & fast reporting", icon: Icons.FileText, color: "text-cyan-500 bg-cyan-50" },
  { id: "physiotherapy", name: "Physiotherapy", desc: "Kinetic rehabilitation, movement therapy & strength care", icon: Icons.Accessibility, color: "text-orange-500 bg-orange-50" },
];

export default function DepartmentsPage() {
  return (
    <main className="min-h-screen bg-slate-50/20 py-24 md:py-32 space-y-16">
      {/* Title Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center md:text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Clinical Units
        </span>
        <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-3xl">
          Clinical Departments & Facilities
        </h1>
        <p className="text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          Explore our fully-equipped departments managed by specialized clinicians and backed by cutting-edge diagnostic technology.
        </p>
      </div>

      {/* Departments Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allDepts.map((dept, index) => {
          const Icon = dept.icon;
          const isCoreSpecialty = services.some((s) => s.id === dept.id);

          return (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center", dept.color)}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-text-main flex items-center gap-2">
                    {dept.name}
                    {!isCoreSpecialty && (
                      <span className="text-[9px] font-bold text-text-muted bg-slate-100 border px-1.5 py-0.5 rounded-full">
                        Supporting
                      </span>
                    )}
                  </h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                    {dept.desc}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between text-xs font-bold">
                {isCoreSpecialty ? (
                  <Link
                    href={`/services/${dept.id}`}
                    className="text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    View treatment info <Icons.ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <span className="text-text-muted">On-call Facility</span>
                )}
                <Link
                  href={isCoreSpecialty ? `/booking?dept=${dept.id}` : "/booking"}
                  className="px-3.5 py-2 text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg shadow-sm"
                >
                  Book Slot
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* Campus Facility Showcase Callout */}
      <section className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-800">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
              Facility Design
            </h2>
            <h3 className="text-2xl md:text-3.5xl font-display font-bold tracking-tight">
              Clinical Environments Built for Calmness
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
              We design our lounges, laboratories, and consult spaces with large glass facades, ambient lighting, and high acoustic insulation to lower systemic patient cortisol levels during clinical visits.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-video rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600"
              alt="Orbitra Care Lounge"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
