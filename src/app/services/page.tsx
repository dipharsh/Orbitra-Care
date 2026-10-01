import { services } from "@/data/services";
import * as Icons from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Clinical Specialties & Services | Orbitra Care",
  description: "Explore our AI-integrated medical services including Cardiology, Neurology, Aesthetic Dermatology, Orthopedics, and Dentistry.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white py-24 md:py-32 space-y-20 md:space-y-32">
      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center md:text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Medical Specialties
        </span>
        <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-3xl">
          AI-Driven Specialties. Handcrafted Care.
        </h1>
        <p className="text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          We combine double-board certified clinical expertise with modern diagnostics to identify risks early and optimize treatment paths.
        </p>
      </div>

      {/* Alternating Services Layout */}
      <div className="space-y-16 md:space-y-28">
        {services.map((service, index) => {
          const LucideIcon = (Icons as any)[service.icon] || Icons.HelpCircle;
          const isEven = index % 2 === 0;

          return (
            <section 
              key={service.id} 
              id={service.id}
              className="border-y border-slate-100 bg-slate-50/20 py-16 md:py-24 scroll-mt-20"
            >
              <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Visual Block */}
                <div className={cn(
                  "lg:col-span-6 relative aspect-video rounded-3xl overflow-hidden shadow-premium group",
                  isEven ? "lg:order-1" : "lg:order-2"
                )}>
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
                </div>

                {/* Text Block */}
                <div className={cn(
                  "lg:col-span-6 space-y-6",
                  isEven ? "lg:order-2" : "lg:order-1"
                )}>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary text-white rounded-xl shadow-sm">
                      <LucideIcon className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight">
                      {service.name}
                    </h2>
                  </div>

                  <p className="text-text-muted text-sm md:text-base leading-relaxed">
                    {service.fullDescription}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-main">
                      Key Highlights & Procedures
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-text-muted">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action triggers */}
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-hover hover:underline"
                    >
                      Explore treatment details <Icons.ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="text-slate-200 hidden sm:inline">|</span>
                    <Link
                      href={`/booking?dept=${service.id}`}
                      className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
