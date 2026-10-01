import { services } from "@/data/services";
import { doctors } from "@/data/doctors";
import BeforeAfter from "@/components/ui/BeforeAfter";
import * as Icons from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

interface ServiceDetailPageProps {
  params: Promise<{ id: string }> | { id: string };
}

// Generate static parameters for static site generation support
export async function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const resolvedParams = await params;
  const serviceId = resolvedParams.id;
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    notFound();
  }

  const LucideIcon = (Icons as any)[service.icon] || Icons.HelpCircle;

  // Filter doctors that belong to this specialty
  const relatedDoctors = doctors.filter((doc) => doc.departmentId === service.id);

  return (
    <main className="min-h-screen bg-white">
      {/* 1. Hero Block */}
      <section className="relative h-[55vh] md:h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 text-center space-y-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-200 hover:text-white uppercase tracking-widest transition-colors mb-2 cursor-pointer"
          >
            <Icons.ArrowLeft className="h-4 w-4" /> All Specialties
          </Link>
          <div className="flex justify-center">
            <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl mb-2">
              <LucideIcon className="h-7 w-7" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {service.name}
          </h1>
          <p className="text-slate-200 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-medium">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* 2. Overview & Draggable Slider */}
      <section className="py-20 max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Detail narrative & benefits */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
              Treatment Protocol Overview
            </h2>
            <p className="text-text-main text-lg md:text-xl font-display font-semibold leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div className="space-y-5 border-t border-slate-100 pt-8">
            <h3 className="text-base font-bold text-text-main flex items-center gap-2">
              <Icons.ShieldCheck className="h-5 w-5 text-primary" /> Patient Benefits
            </h3>
            <ul className="space-y-3">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-sm md:text-base text-text-muted leading-relaxed">
                  <div className="p-1 rounded-md bg-emerald-50 text-emerald-500 mt-0.5">
                    <Icons.Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Before/After Slider or Interactive Media card */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          {service.beforeAfter ? (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-main flex items-center gap-2">
                <Icons.Sparkles className="h-4 w-4 text-primary" /> Drag to Compare Clinical Results
              </h3>
              <BeforeAfter
                beforeImage={service.beforeAfter.beforeImage}
                afterImage={service.beforeAfter.afterImage}
                beforeLabel={service.beforeAfter.beforeLabel}
                afterLabel={service.beforeAfter.afterLabel}
              />
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-6">
              <h3 className="text-lg font-bold text-text-main">Consultation Checklist</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Prior to your diagnostic mapping session, we recommend writing down any symptoms, physical pain logs, or family history to review with your assigned specialist.
              </p>
              <div className="space-y-3.5">
                {[
                  "No fasting required unless specified",
                  "Integrates with wearable metrics (Apple Health, Garmin)",
                  "Fully covered by premium global insurers",
                  "Direct access to raw medical files"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-text-main font-semibold">
                    <Icons.CheckCircle2 className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link
                href={`/booking?dept=${service.id}`}
                className="w-full flex items-center justify-center py-3.5 rounded-xl text-white bg-primary hover:bg-primary-hover font-bold text-sm shadow-md shadow-primary/10 transition-all cursor-pointer"
              >
                Schedule Consultation
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. Clinical Workflow Process */}
      <section className="bg-slate-50 border-y border-slate-100 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
              Our Methodology
            </h2>
            <h3 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight">
              The Consultation & Treatment Process
            </h3>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              Every specialized therapy is carried out in standardized stages for maximum health preservation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm"
              >
                <div className="text-3xl font-display font-extrabold text-primary/20">
                  {step.step}
                </div>
                <h4 className="text-lg font-bold text-text-main">
                  {step.title}
                </h4>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Specialist Spotlight */}
      {relatedDoctors.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-6 md:px-8 space-y-10">
          <div className="text-center md:text-left space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
              Department Specialists
            </h2>
            <h3 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight">
              Spotlight on Clinical Experts
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedDoctors.map((doc) => (
              <div
                key={doc.id}
                className="border border-slate-100 bg-white rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
              >
                <div className="h-16 w-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={doc.image} alt={doc.name} className="h-full w-full object-cover" />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h4 className="text-base font-bold text-text-main leading-tight truncate">
                    {doc.name}
                  </h4>
                  <p className="text-xs text-text-muted truncate font-semibold">
                    {doc.title}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Icons.Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                    <span className="font-bold text-text-main">{doc.rating}</span>
                    <span className="text-text-muted">({doc.reviewsCount} reviews)</span>
                  </div>
                  <div className="pt-2 flex items-center justify-between border-t border-slate-50 mt-1">
                    <Link
                      href="/doctors"
                      className="text-xs text-primary font-bold hover:underline"
                    >
                      View Profile
                    </Link>
                    <Link
                      href={`/booking?doc=${doc.id}`}
                      className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm"
                    >
                      Book Consult
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
