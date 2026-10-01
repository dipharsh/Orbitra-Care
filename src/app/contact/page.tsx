"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  HelpCircle,
  FileText,
  User,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
  subject: z.string().min(4, { message: "Subject must be at least 4 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    // Mock API request
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Contact form data submitted:", data);
        setSubmitted(true);
        reset();
        resolve(true);
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      }, 1000);
    });
  };

  return (
    <main className="min-h-screen bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-16">
        {/* Title Header */}
        <div className="text-center md:text-left space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Connect
          </span>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-text-main max-w-2xl">
            Contact Our Health Campus
          </h1>
          <p className="text-text-muted text-base md:text-lg max-w-xl leading-relaxed">
            Reach out to our administrative, billing, or triage coordinators. We typically respond within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 space-y-6 shadow-md border border-slate-800">
              <h3 className="text-lg font-bold">Orbitra Care Center</h3>
              <div className="space-y-4 text-xs md:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Physical Campus Address</span>
                    <span className="text-slate-400">72 Medical Boulevard, Suite 500, Boston, MA 02111</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Telephone Hotline</span>
                    <a href="tel:+18006724872" className="text-slate-400 hover:text-white hover:underline">1-800-ORBITRA</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Email Queries</span>
                    <a href="mailto:concierge@orbitracare.com" className="text-slate-400 hover:text-white hover:underline">concierge@orbitracare.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Operational Hours</span>
                    <span className="text-slate-400 block">Mon - Fri: 08:00 AM - 08:00 PM</span>
                    <span className="text-slate-400 block">Saturday: 09:00 AM - 04:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Info Box */}
            <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6 flex gap-4 items-start">
              <AlertTriangle className="h-6 w-6 text-rose-500 flex-shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-rose-800">Critical Emergency Network</h4>
                <p className="text-xs text-rose-700 leading-relaxed">
                  Our hospital emergency room and neonatal critical care division run 24 hours a day, 7 days a week. For immediate trauma, please dial <span className="font-bold">911</span> or our direct dispatch center.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 bg-slate-50/50 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-6">
            <h3 className="text-xl font-bold font-display text-text-main tracking-tight">
              Send Direct Message
            </h3>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-text-main">Message Transmitted</h4>
                  <p className="text-xs text-text-muted max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been received by our patient service coordinators. An administrator will contact you shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="John Doe"
                        {...register("name")}
                        className={cn(
                          "w-full px-4 py-2.5 bg-white border text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 text-text-main placeholder-slate-400 transition-all",
                          errors.name ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200" : "border-slate-200/80 focus:border-primary"
                        )}
                      />
                    </div>
                    {errors.name && <span className="text-[10px] text-rose-500 font-semibold">{errors.name.message}</span>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="john@example.com"
                        {...register("email")}
                        className={cn(
                          "w-full px-4 py-2.5 bg-white border text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 text-text-main placeholder-slate-400 transition-all",
                          errors.email ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200" : "border-slate-200/80 focus:border-primary"
                        )}
                      />
                    </div>
                    {errors.email && <span className="text-[10px] text-rose-500 font-semibold">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="(555) 000-0000"
                        {...register("phone")}
                        className={cn(
                          "w-full px-4 py-2.5 bg-white border text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 text-text-main placeholder-slate-400 transition-all",
                          errors.phone ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200" : "border-slate-200/80 focus:border-primary"
                        )}
                      />
                    </div>
                    {errors.phone && <span className="text-[10px] text-rose-500 font-semibold">{errors.phone.message}</span>}
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Subject</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Insurance Verification"
                        {...register("subject")}
                        className={cn(
                          "w-full px-4 py-2.5 bg-white border text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 text-text-main placeholder-slate-400 transition-all",
                          errors.subject ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200" : "border-slate-200/80 focus:border-primary"
                        )}
                      />
                    </div>
                    {errors.subject && <span className="text-[10px] text-rose-500 font-semibold">{errors.subject.message}</span>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Message Contents</label>
                  <textarea
                    rows={5}
                    placeholder="Enter your message here..."
                    {...register("message")}
                    className={cn(
                      "w-full px-4 py-2.5 bg-white border text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 text-text-main placeholder-slate-400 transition-all resize-none",
                      errors.message ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200" : "border-slate-200/80 focus:border-primary"
                    )}
                  />
                  {errors.message && <span className="text-[10px] text-rose-500 font-semibold">{errors.message.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-xs shadow-md shadow-primary/10 hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                    isSubmitting && "opacity-50 cursor-wait"
                  )}
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 6. Mock Interactive Map */}
        <div className="border border-slate-100 bg-slate-50/50 rounded-3xl p-4.5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-text-main uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><MapPin className="h-4.5 w-4.5 text-primary" /> Interactive Map View</span>
            <span className="text-[10px] text-text-muted">Campus Code: ORB-BOS-5</span>
          </div>
          <div className="h-64 md:h-80 w-full rounded-2xl overflow-hidden bg-slate-250 border border-slate-200/60 relative">
            {/* Styled Minimal Grid Background for map visual mockup */}
            <div 
              className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px]"
            />
            {/* Map Pin Mockup Layout */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="h-10 w-10 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white shadow-lg animate-bounce duration-1000">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="bg-slate-900 text-white rounded-xl px-3 py-1.5 text-xs font-bold shadow-md -mt-1 tracking-tight">
                Orbitra Care Boston
              </div>
            </div>
            <div className="absolute bottom-3 right-3 bg-white/95 border border-slate-100 rounded-lg px-2.5 py-1 text-[10px] font-bold text-text-main shadow-sm">
              © OpenStreetMap contributors
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
