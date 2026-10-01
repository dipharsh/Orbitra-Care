"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Brain, 
  Sparkles, 
  Activity, 
  Smile, 
  Baby, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const specialtiesList = [
  { name: "Cardiology", desc: "Predictive cardiac diagnostics & vascular care", icon: Heart, path: "/services#cardiology", color: "text-rose-500 bg-rose-50" },
  { name: "Dentistry", desc: "Digital smile previsualizations & implants", icon: Smile, path: "/services#dentistry", color: "text-amber-500 bg-amber-50" },
  { name: "Neurology", desc: "Cognitive restoration & nerve diagnostics", icon: Brain, path: "/services#neurology", color: "text-purple-500 bg-purple-50" },
  { name: "Orthopedics", desc: "Robotic-assisted bone & joint preservation", icon: Activity, path: "/services#orthopedics", color: "text-blue-500 bg-blue-50" },
  { name: "Dermatology", desc: "Aesthetic laser therapy & skin restoration", icon: Sparkles, path: "/services#dermatology", color: "text-emerald-500 bg-emerald-50" },
  { name: "Pediatrics", desc: "Warm and engaging child developmental health", icon: Baby, path: "/services#pediatrics", color: "text-indigo-500 bg-indigo-50" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTextDark = scrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Doctors", path: "/doctors" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled 
            ? "glass-navbar py-3 shadow-premium" 
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-200">
              O
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-xl font-display font-bold tracking-tight transition-colors duration-200",
                isTextDark ? "text-text-main" : "text-white"
              )}>
                Orbitra<span className="text-primary">Care</span>
              </span>
              <span className={cn(
                "text-[10px] tracking-widest font-semibold uppercase -mt-1 transition-colors duration-200",
                isTextDark ? "text-text-muted" : "text-slate-300"
              )}>
                AI Precision
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              if (link.name === "Services") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg hover:bg-slate-50/10 transition-colors duration-150 cursor-pointer",
                        pathname.startsWith("/services") 
                          ? "text-primary" 
                          : isTextDark 
                            ? "text-text-muted hover:text-text-main" 
                            : "text-slate-200 hover:text-white"
                      )}
                    >
                      Services
                      <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", megaOpen && "rotate-180")} />
                    </button>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 -translate-x-1/2 mt-1 w-[600px] glass-panel rounded-2xl p-6 shadow-premium-hover border border-slate-100 z-50 grid grid-cols-2 gap-4"
                        >
                          <div className="col-span-2 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                              <ShieldCheck className="h-4 w-4 text-primary" /> Specialized Medical Care
                            </h3>
                            <Link href="/services" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
                              View all services <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          
                          {specialtiesList.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <Link
                                key={item.name}
                                href={item.path}
                                className="flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-white/80 hover:shadow-sm transition-all duration-200 group/item"
                              >
                                <div className={cn("p-2 rounded-lg flex-shrink-0 transition-transform group-hover/item:scale-105", item.color)}>
                                  <IconComponent className="h-5 w-5" />
                                </div>
                                <div>
                                  <h4 className="text-sm font-bold text-text-main group-hover/item:text-primary transition-colors">
                                    {item.name}
                                  </h4>
                                  <p className="text-xs text-text-muted mt-0.5 leading-normal">
                                    {item.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={cn(
                    "px-4 py-2 text-sm font-semibold rounded-lg hover:bg-slate-50/10 transition-all duration-150",
                    isActive 
                      ? "text-primary" 
                      : isTextDark 
                        ? "text-text-muted hover:text-text-main" 
                        : "text-slate-200 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "lg:hidden p-2 rounded-xl hover:bg-slate-50/10 transition-colors cursor-pointer",
              isTextDark ? "text-text-muted hover:text-text-main" : "text-slate-200 hover:text-white"
            )}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[70px] bg-white z-40 p-6 flex flex-col justify-between shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-2 mt-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={cn(
                      "flex items-center justify-between p-4 text-lg font-bold rounded-xl",
                      isActive ? "text-primary bg-blue-50/50" : "text-text-main hover:bg-slate-50"
                    )}
                  >
                    {link.name}
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>
            <div className="mb-8 flex flex-col gap-4">
              <Link
                href="/booking"
                className="w-full flex items-center justify-center py-4 rounded-xl text-white bg-primary hover:bg-primary-hover text-base font-bold shadow-lg shadow-primary/10 transition-all cursor-pointer"
              >
                Book Appointment
              </Link>
              <div className="text-center text-xs text-text-muted">
                Need Emergency Assistance? Call <span className="font-bold text-error">1-800-ORBITRA</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
