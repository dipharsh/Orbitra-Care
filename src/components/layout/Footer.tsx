"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Clock,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner: Call to Action */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 border-b border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
            Ready to experience next-generation care?
          </h2>
          <p className="text-slate-400 mt-2 text-sm md:text-base max-w-xl">
            Book a comprehensive diagnostic or consult with one of our AI-assisted medical specialists today.
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4 sm:justify-end">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-lg transition-all duration-200 text-center cursor-pointer"
          >
            Schedule Consult
          </Link>
          <a
            href="tel:+18006724872"
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-white border border-slate-700 hover:border-slate-500 rounded-xl transition-all duration-200 text-center cursor-pointer"
          >
            Emergency: 1-800-ORBITRA
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Brand Information */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg shadow-md">
              O
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tight text-white">
                Orbitra<span className="text-primary">Care</span>
              </span>
              <span className="text-[10px] tracking-widest text-slate-500 font-semibold uppercase -mt-1">
                AI Precision
              </span>
            </div>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Orbitra Care is an elite healthcare platform, fusing clinical excellence with diagnostic intelligence. We deliver state-of-the-art specialist consultations, robotic preservation, and aesthetic dermatology.
          </p>
          <div className="flex items-center gap-3">
            {[
              { 
                name: "Facebook", 
                href: "#", 
                svg: (
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H7v3h2v9h3v-9h2.72l.42-3H12V6c0-.88.22-1 1-1h1V2h-2c-2.4 0-4 1.2-4 3.75V8z"/>
                  </svg>
                ) 
              },
              { 
                name: "Twitter", 
                href: "#", 
                svg: (
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                ) 
              },
              { 
                name: "Instagram", 
                href: "#", 
                svg: (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                ) 
              },
              { 
                name: "LinkedIn", 
                href: "#", 
                svg: (
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                ) 
              }
            ].map((social, index) => {
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.name}
                  className="h-10 w-10 rounded-xl bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center text-slate-400 transition-all duration-200"
                >
                  {social.svg}
                </a>
              );
            })}
          </div>
        </div>

        {/* Directory Links */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-white text-sm font-bold uppercase tracking-wider">Directory</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {[
              { name: "Home Dashboard", path: "/" },
              { name: "About Orbitra", path: "/about" },
              { name: "Our Specialists", path: "/doctors" },
              { name: "Specialty Clinics", path: "/services" },
              { name: "FAQs & Support", path: "/faq" },
              { name: "Contact Center", path: "/contact" }
            ].map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="hover:text-white transition-colors duration-150">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Specialties Links */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-white text-sm font-bold uppercase tracking-wider">Specialties</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {[
              { name: "Cardiology", path: "/services#cardiology" },
              { name: "Neurology", path: "/services#neurology" },
              { name: "Dermatology", path: "/services#dermatology" },
              { name: "Orthopedics", path: "/services#orthopedics" },
              { name: "Dentistry", path: "/services#dentistry" },
              { name: "Pediatrics", path: "/services#pediatrics" }
            ].map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="hover:text-white transition-colors duration-150">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <h3 className="text-white text-sm font-bold uppercase tracking-wider">Newsletter</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Subscribe to receive premium insights on preventive cardiology, longevity protocols, and advanced clinical research.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex flex-col gap-2">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="email@example.com"
                className="flex-1 px-4 py-3 bg-slate-800 text-sm text-white placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary border border-transparent focus:border-transparent transition-all"
                disabled={subscribed}
              />
              <button
                type="submit"
                className={cn(
                  "px-4 py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center cursor-pointer",
                  subscribed 
                    ? "bg-emerald-500 text-white" 
                    : "bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/20"
                )}
                disabled={subscribed}
              >
                {subscribed ? <CheckCircle2 className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
              </button>
            </div>
            {error && <span className="text-xs text-rose-400 font-semibold">{error}</span>}
            {subscribed && (
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                ✓ Subscription active. Thank you!
              </span>
            )}
          </form>
          <div className="flex items-start gap-2.5 text-xs text-slate-500 mt-1.5 leading-normal">
            <Clock className="h-4 w-4 text-slate-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-400 block">Clinic Hours</span>
              Mon - Fri: 8 AM - 8 PM | Sat: 9 AM - 4 PM
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          &copy; {currentYear} Orbitra Care. All rights reserved. Designed for precision health.
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Cookie settings</a>
        </div>
      </div>
    </footer>
  );
}
