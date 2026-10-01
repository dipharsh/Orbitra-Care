import { Award, ShieldAlert, Cpu, Heart, CheckCircle2, Calendar } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Our Philosophy & Story | Orbitra Care",
  description: "Learn about the mission, vision, and technology behind Orbitra Care's elite clinical network.",
};

const timelineData = [
  { year: "2022", title: "Academic Foundations", desc: "Formed as a medical research project investigating machine-learning models for early cardiovascular wave signals." },
  { year: "2023", title: "FDA Clinical Trials", desc: "Conducted double-blind validation studies on diagnostic precision models in cooperation with university hospitals." },
  { year: "2024", title: "First Health Campus", desc: "Opened the flagship Orbitra Clinical Suite, integrating premium diagnostics, dermatology, and dentistry under one roof." },
  { year: "2025", title: "Robotic Preservation Integration", desc: "Expanded into robotic-assisted joint preserving surgery and digital smile design technology." },
  { year: "2026", title: "Nationwide Council Expansion", desc: "Onboarded senior specialists across 6 clinical departments, expanding services to over 50,000 active patients." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white py-24 md:py-32 space-y-20 md:space-y-32">
      {/* 1. Header Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center md:text-left space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          Our Story
        </span>
        <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-4xl">
          Fusing Digital Intelligence With Human Compassion.
        </h1>
        <p className="text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          At Orbitra Care, we believe healthcare shouldn't be reactive. We design custom clinics built around diagnostics, patient comfort, and clinical excellence.
        </p>
      </div>

      {/* 2. Mission & Vision */}
      <section className="bg-slate-50 border-y border-slate-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
              Core Objective
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-main">
              Our Mission
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              To intercept chronic health risks years before they progress, using predictive diagnostics, biological customization, and peerless surgical guidance. We strive to give patients full sovereignty over their wellness using transparent, readable data dashboards.
            </p>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
              Long-term Aspiration
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-main">
              Our Vision
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              To establish a global standard for medical clinics where clinical technology, aesthetics, and patient outcomes harmonize. We envision a future where systemic disease rates are significantly lowered through proactive cellular and cardiac screening.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 space-y-12">
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
            Operating Principles
          </h2>
          <h3 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight">
            Values That Drive Our Practice
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Trust & Transparency", desc: "Your data is fully encrypted. We present diagnostic results in clear, plain language so you always understand your options.", icon: ShieldAlert },
            { title: "Scientific Precision", desc: "Every therapy, laser pulse, or implant is pre-planned down to fractional margins using 3D simulations.", icon: Cpu },
            { title: "Empathetic Connection", desc: "Technology never replaces human warmth. Our practitioners spend time listening, mapping, and connecting.", icon: Heart },
          ].map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="border border-slate-100 bg-white rounded-3xl p-6 md:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-text-main">{val.title}</h4>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Timeline Milestones */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-16">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Evolution
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight">
              Orbitra Care Timeline
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              How we evolved from a computational health study into a premium clinical network.
            </p>
          </div>

          <div className="relative border-l border-slate-700/60 max-w-3xl mx-auto pl-6 md:pl-8 space-y-12">
            {timelineData.map((item, idx) => (
              <div key={idx} className="relative">
                {/* Node Dot */}
                <div className="absolute -left-[30px] md:-left-[38px] top-1.5 h-4 w-4 rounded-full bg-primary border-4 border-slate-900 shadow-sm" />
                
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-primary font-display flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {item.year}
                  </span>
                  <h4 className="text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Certifications & Security */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-slate-100 pt-16">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
            Regulatory Compliance
          </h2>
          <h3 className="text-2xl md:text-3.5xl font-bold font-display text-text-main tracking-tight">
            Governed by Strict Global Standards
          </h3>
          <p className="text-text-muted text-sm leading-relaxed max-w-md">
            Our diagnostic servers, clinical environments, and patient portals are checked regularly to ensure safety, security, and accessibility.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          {[
            { label: "HIPAA Compliant", desc: "End-to-end medical encryption patterns" },
            { label: "GDPR Compliant", desc: "Complete data portability & sovereignty" },
            { label: "WCAG AA Standard", desc: "Fully accessible digital interfaces" },
            { label: "ISO 27001 Certified", desc: "High security data center hosting" }
          ].map((cert, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
              <div className="space-y-0.5">
                <span className="text-sm font-bold text-text-main block">{cert.label}</span>
                <span className="text-[11px] text-text-muted leading-tight block">{cert.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
