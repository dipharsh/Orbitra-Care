"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Brain, 
  Sparkles, 
  Activity, 
  Smile, 
  Baby, 
  ArrowRight, 
  CheckCircle, 
  ShieldCheck, 
  Users, 
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Zap,
  Clock,
  MessageCircle,
  TrendingUp,
  FileText,
  Calendar,
  AlertTriangle,
  Play
} from "lucide-react";
import StatCounter from "@/components/ui/StatCounter";
import BeforeAfter from "@/components/ui/BeforeAfter";
import BookingWizard from "@/components/booking/BookingWizard";
import Accordion from "@/components/ui/Accordion";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { doctors } from "@/data/doctors";
import { faqs } from "@/data/faqs";

export default function Home() {
  const [activeSpecialistIdx, setActiveSpecialistIdx] = useState(0);
  const activeSpecialist = doctors[activeSpecialistIdx];
  const [bookingDept, setBookingDept] = useState("");
  const [bookingDoc, setBookingDoc] = useState("");

  const scrollIntoScene = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full relative bg-white">
      {/* ---------------- SCENE 01: ARRIVAL ---------------- */}
      <section 
        id="scene-01" 
        className="relative min-h-screen flex flex-col justify-between items-center overflow-hidden bg-slate-950 text-white py-12 px-6"
      >
        {/* Immersive Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600"
            alt="Orbitra Lobby Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/20 to-slate-950" />
        </div>



        {/* Hero Copy Block */}
        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6 my-auto">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-3.5 py-1.5 rounded-full inline-block">
            Clinical Council & Diagnostics
          </span>
          <h1 className="text-5xl md:text-7.5xl font-display font-light tracking-tight leading-[1.05] text-white">
            The Future of Care, <br />
            <span className="italic font-normal shimmer-text">Redefined by Intelligence.</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-medium">
            Orbitra Care fuses cellular diagnostics with senior board practitioners, mapping your longevity parameters years before symptoms manifest.
          </p>
          <div className="flex gap-4 justify-center pt-2">
            <button
              onClick={() => scrollIntoScene("scene-09")}
              className="px-6 py-3.5 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-lg transition-all cursor-pointer"
            >
              Begin Health Journey
            </button>
            <button
              onClick={() => scrollIntoScene("scene-02")}
              className="px-6 py-3.5 rounded-xl text-xs font-bold text-white border border-white/20 hover:border-white/40 transition-all cursor-pointer"
            >
              Explore Experience
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="relative z-10 flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={() => scrollIntoScene("scene-02")}>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Scroll to Explore</span>
          <div className="h-6 w-[1px] bg-slate-500" />
        </div>
      </section>

      {/* ---------------- SCENE 02: HEALTHCARE REIMAGINED ---------------- */}
      <section 
        id="scene-02" 
        className="min-h-screen flex flex-col justify-center bg-white border-b border-slate-100 py-24 px-6 md:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              02 / Story
            </span>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-7xl font-display font-light text-text-main leading-tight tracking-tight">
                We do not treat symptoms. <br />
                <span className="italic font-normal text-slate-400">We intercept timelines.</span>
              </h2>
              <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl">
                Standard medical structures operate on a reactive blueprint—waiting for pathology before prescribing recovery. Orbitra Care shifts the paradigm. By combining quantitative EEG, arterial wave speed diagnostics, and Golden Ratio previsualizations, our clinical council crafts preventative parameters tailored to your internal biology.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-premium">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
              alt="Orbitra Innovation Lounge"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 03: THE HUMAN SIDE OF CARE ---------------- */}
      <section 
        id="scene-03" 
        className="py-24 md:py-32 bg-slate-50/50 px-6 md:px-8 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              03 / Practitioner Rapport
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light text-text-main leading-tight tracking-tight">
              Empathetic Connection. <br />
              <span className="italic font-normal text-slate-400">Scientific Rigor.</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              Technology is merely our diagnostic instrument. The soul of Orbitra Care is our Clinical Council. We spend up to 45 minutes mapping your history, understanding your wellness parameters, and designing natural, custom recovery blue-prints.
            </p>
            <div className="pt-4 flex items-center gap-6">
              <div className="flex -space-x-4">
                {doctors.slice(0, 3).map((doc) => (
                  <img
                    key={doc.id}
                    src={doc.image}
                    alt={doc.name}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ))}
              </div>
              <div className="text-xs font-semibold text-text-main">
                Consult with 6 board-certified directors on-site daily.
              </div>
            </div>
          </div>

          {/* Immersive Editorial Portrait */}
          <div className="lg:col-span-7 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-premium group">
            <img
              src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800"
              alt="Elite Practitioner Consultation"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 04: AI MEETS MEDICINE ---------------- */}
      <section 
        id="scene-04" 
        className="py-24 bg-slate-950 text-white px-6 md:px-8 border-b border-slate-900"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              04 / AI & Machine Learning
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light leading-tight tracking-tight">
              Predictive Diagnostics. <br />
              <span className="italic font-normal text-slate-500">Neural Health Mapping.</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Our proprietary wave analysis engines evaluate complex biological outputs to detect risk profiles early:
            </p>
            <div className="space-y-4">
              {[
                { label: "Arterial Wave Pulse Analysis", desc: "Estimates arterial stiffness and micro-vascular strain points." },
                { label: "Quantitative EEG Mapping", desc: "Monitors cognitive bandwidth and alpha/beta wave ratios." },
                { label: "Spectral Tissue Evaluation", desc: "Checks melanin depths and vascular congestion under skin surfaces." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3.5 items-start">
                  <div className="h-6 w-6 rounded-lg bg-primary/25 border border-primary/45 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white block">{item.label}</span>
                    <span className="text-xs text-slate-400 block leading-relaxed">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive WebGL-like diagnostic dashboard */}
          <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Live Neural Mapping Engine</span>
              </div>
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                Active Scan
              </span>
            </div>

            {/* Neural Waves (SVG animation mockup) */}
            <div className="h-44 w-full border border-slate-800 bg-slate-950 rounded-2xl flex items-center justify-center p-4 relative overflow-hidden">
              <svg className="w-full h-full text-primary" viewBox="0 0 100 30" preserveAspectRatio="none">
                {/* Wave 1 */}
                <path
                  d="M0 15 Q 12 5, 25 15 T 50 15 T 75 15 T 100 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  className="animate-pulse"
                />
                {/* Wave 2 */}
                <path
                  d="M0 15 Q 15 25, 30 15 T 60 15 T 90 15 T 100 15"
                  fill="none"
                  stroke="#14B8A6"
                  strokeWidth="0.6"
                  opacity="0.75"
                />
              </svg>
              <div className="absolute bottom-2 left-3 text-[9px] text-slate-500 font-bold">
                FREQUENCY: 14.2 HZ
              </div>
            </div>

            {/* Dashboard metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold">
              <div className="border border-slate-800 bg-slate-950 p-4 rounded-xl space-y-1">
                <span className="text-slate-500 block uppercase text-[9px]">Vascular Age</span>
                <span className="text-base text-white font-bold">34.2 Years</span>
              </div>
              <div className="border border-slate-800 bg-slate-950 p-4 rounded-xl space-y-1">
                <span className="text-slate-500 block uppercase text-[9px]">Arterial Speed</span>
                <span className="text-base text-white font-bold">7.2 m/s</span>
              </div>
              <div className="border border-slate-800 bg-slate-950 p-4 rounded-xl col-span-2 sm:col-span-1 space-y-1">
                <span className="text-slate-500 block uppercase text-[9px]">Signal Accuracy</span>
                <span className="text-base text-emerald-400 font-bold">99.8%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 05: HEALTHCARE SERVICES ---------------- */}
      <section 
        id="scene-05" 
        className="py-24 md:py-32 bg-white px-6 md:px-8 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              05 / Immersive Offerings
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light text-text-main leading-tight tracking-tight">
              Specialized Wellness Chambers. <br />
              <span className="italic font-normal text-slate-400">Editorial Stories.</span>
            </h2>
          </div>

          <div className="space-y-16">
            {services.slice(0, 3).map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={service.id} 
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className={cn(
                    "lg:col-span-7 relative aspect-video rounded-3xl overflow-hidden shadow-premium group",
                    isEven ? "lg:order-1" : "lg:order-2"
                  )}>
                    <img 
                      src={service.image} 
                      alt={service.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className={cn(
                    "lg:col-span-5 space-y-5",
                    isEven ? "lg:order-2" : "lg:order-1"
                  )}>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      Chamber {index + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight">
                      {service.name}
                    </h3>
                    <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                      {service.fullDescription}
                    </p>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link 
                        href={`/services/${service.id}`}
                        className="text-xs text-primary font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Explore treatment program <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button 
                        onClick={() => {
                          setBookingDept(service.id);
                          setBookingDoc("");
                          scrollIntoScene("scene-09");
                        }}
                        className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold text-slate-900 bg-slate-50 border hover:bg-slate-100 cursor-pointer"
                      >
                        Schedule Slot
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 06: MEDICAL SPECIALISTS ---------------- */}
      <section 
        id="scene-06" 
        className="py-24 md:py-32 bg-slate-50/50 px-6 md:px-8 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              06 / Specialized Practitioner Spotlight
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light text-text-main leading-tight tracking-tight">
              Elite Clinical Council
            </h2>
          </div>

          {/* Tabs to cycle Specialists */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: tabs list */}
            <div className="lg:col-span-4 space-y-3">
              {doctors.map((doc, idx) => {
                const isActive = activeSpecialistIdx === idx;
                return (
                  <button
                    key={doc.id}
                    onClick={() => setActiveSpecialistIdx(idx)}
                    className={cn(
                      "w-full text-left p-4.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 select-none",
                      isActive 
                        ? "bg-white border-primary shadow-sm" 
                        : "bg-transparent border-transparent hover:bg-slate-100 text-text-muted hover:text-text-main"
                    )}
                  >
                    <div className="h-11 w-11 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                      <img src={doc.image} alt={doc.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-text-main leading-tight">{doc.name}</h4>
                      <span className="text-[10px] text-text-muted truncate font-semibold block">{doc.title.split(" of ")[0]}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Dynamic Specialist profile */}
            <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="h-20 w-20 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0 shadow-sm">
                  <img src={activeSpecialist.image} alt={activeSpecialist.name} className="h-full w-full object-cover" />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h3 className="text-xl font-bold font-display text-text-main">{activeSpecialist.name}</h3>
                  <p className="text-xs md:text-sm font-semibold text-text-muted">{activeSpecialist.title}</p>
                  <p className="text-xs text-text-muted leading-relaxed font-semibold italic border-l-2 border-primary/25 pl-3 py-0.5">
                    "{activeSpecialist.patientPhilosophy}"
                  </p>
                </div>
              </div>

              {/* Research and publications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs md:text-sm">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Publications</span>
                  <ul className="space-y-1.5">
                    {activeSpecialist.publications.map((pub, i) => (
                      <li key={i} className="text-text-main font-semibold flex items-start gap-1.5 leading-relaxed">
                        <FileText className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{pub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Research Area</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeSpecialist.research.map((res, i) => (
                      <span key={i} className="px-2.5 py-1 bg-slate-50 border rounded-lg font-bold text-[10px]">
                        {res}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking CTA button */}
              <div className="flex justify-between items-center border-t border-slate-50 pt-5 mt-4">
                <span className="text-xs text-text-muted font-bold">
                  On Campus: {activeSpecialist.availability.days.join(", ")} | {activeSpecialist.availability.hours}
                </span>
                <button
                  onClick={() => {
                    setBookingDoc(activeSpecialist.id);
                    setBookingDept(activeSpecialist.departmentId);
                    scrollIntoScene("scene-09");
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer"
                >
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 07: MEDICAL EXCELLENCE ---------------- */}
      <section 
        id="scene-07" 
        className="py-24 md:py-32 bg-slate-950 text-white px-6 md:px-8 border-b border-slate-900"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-primary block">
                07 / Milestone History
              </span>
              <h2 className="text-3xl md:text-5.5xl font-display font-light leading-tight tracking-tight">
                Medical Excellence & Innovations
              </h2>
            </div>

            <div className="relative border-l border-slate-800/80 pl-6 md:pl-8 space-y-10">
              {[
                { year: "2022", title: "Wave Diagnostics Pilot Study", desc: "Constructed computer neural models analyzing micro-vascular pulse variations." },
                { year: "2023", title: "Double-Blind Clinical Approvals", desc: "Completed FDA diagnostic comparison runs with university research chambers." },
                { year: "2024", title: "Orbitra Flagship Suite Opened", desc: "Constructed the Boston health campus integrating AI screening with aesthetic care." },
                { year: "2025", title: "Robotic Precision Joints Onboarded", desc: "Adopted kinematic motion-capture robotic prosthetics conserving joint structures." }
              ].map((milestone, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[30px] md:-left-[38px] top-1.5 h-3.5 w-3.5 rounded-full bg-primary border-4 border-slate-950 shadow-sm" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-primary font-display flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" /> {milestone.year}
                    </span>
                    <h4 className="text-base md:text-lg font-bold text-white">{milestone.title}</h4>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Research Laboratory"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 08: PATIENT STORIES ---------------- */}
      <section 
        id="scene-08" 
        className="py-24 md:py-32 bg-white px-6 md:px-8 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              08 / Recovery Diaries
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light text-text-main leading-tight tracking-tight">
              Visible Restorations. <br />
              <span className="italic font-normal text-slate-400">Natural Symmetry.</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              Witness the outcomes of sub-surface skin therapeutics and golden-ratio porcelain designs. Drag the slider to compare before-and-after parameters:
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-1.5">
              <span className="text-xs text-text-muted uppercase tracking-wider block font-bold">Case Study</span>
              <span className="text-sm font-bold text-text-main">Digital Cosmetic Veneer Blueprint</span>
              <p className="text-xs text-text-muted leading-relaxed">
                Patient received immediate full-mouth digital smile modeling, aligning teeth contours relative to commissural and pupillary line symmetry.
              </p>
            </div>
          </div>

          {/* Draggable before after slider */}
          <div className="lg:col-span-7">
            <BeforeAfter
              beforeImage="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
              afterImage="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800"
              beforeLabel="Pre-Treatment Aesthetics"
              afterLabel="After Restore Blueprint"
            />
          </div>
        </div>
      </section>

      {/* ---------------- SCENE 09: BOOK CONSULTATION ---------------- */}
      <section 
        id="scene-09" 
        className="py-24 bg-slate-50/50 px-6 md:px-8 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block">
              09 / Integrated Scheduler
            </span>
            <h2 className="text-3xl md:text-5.5xl font-display font-light text-text-main leading-tight tracking-tight">
              Begin Your Health Journey
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              Schedule your diagnostic scan or clinic consult using our encrypted state booking dashboard.
            </p>
          </div>

          {/* Embed the booking wizard component directly */}
          <BookingWizard initialDept={bookingDept} initialDoctorId={bookingDoc} />
        </div>
      </section>

      {/* ---------------- SCENE 10: CLOSING EXPERIENCE ---------------- */}
      <section 
        id="scene-10" 
        className="relative min-h-[80vh] flex flex-col justify-between items-center bg-slate-950 text-white py-20 px-6 overflow-hidden"
      >
        {/* Low Opacity Background Visual */}
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600"
            alt="Wellness Center Facade"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center my-auto space-y-8 text-center">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-3.5 py-1.5 rounded-full">
            Complete Wellness
          </span>
          <h2 className="text-4xl md:text-7.5xl font-display font-light leading-none tracking-tight">
            Elevating Health. <br />
            <span className="italic font-normal shimmer-text">Sustaining Longevity.</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Orbitra Care is governed by clinical board ethics, HIPAA privacy data guidelines, and WCAG AA accessibility frameworks.
          </p>
          <div className="flex flex-wrap gap-4 pt-4 justify-center">
            <button
              onClick={() => scrollIntoScene("scene-01")}
              className="px-6 py-3.5 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-lg cursor-pointer"
            >
              Return to Top
            </button>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl text-xs font-bold text-white border border-white/20 hover:border-white/40 cursor-pointer"
            >
              Contact Support
            </Link>
          </div>
        </div>

        {/* Minimal support footer info */}
        <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-900 pt-8 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Orbitra Care. Handcrafted digital healthcare.
          </div>
          <div className="flex gap-4.5 font-bold uppercase tracking-wider text-[10px]">
            <span>Emergency hotline: 1-800-ORBITRA</span>
            <span>|</span>
            <a href="https://wa.me/18006724872" className="text-emerald-400 hover:underline flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
