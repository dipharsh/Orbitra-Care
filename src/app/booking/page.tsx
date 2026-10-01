import BookingWizard from "@/components/booking/BookingWizard";
import { ShieldAlert, HelpCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Book an Appointment | Orbitra Care",
  description: "Schedule a medical consultation or predictive screening. Choose your specialty, doctor, and time slot using our multi-step booking wizard.",
};

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-slate-50/20 py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Online Scheduling
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-text-main">
            Schedule Your Consultation
          </h1>
          <p className="text-text-muted text-sm md:text-base leading-relaxed">
            Orbitra’s digital gateway matches you with specialized clinical practitioners and schedules predictive diagnostic scans.
          </p>
        </div>

        {/* Wizard Panel */}
        <BookingWizard />

        {/* Informational Sub-Panel */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-slate-50 text-text-muted flex-shrink-0">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-text-main">Rescheduling & Cancellations</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Need to make adjustments? Rescheduling or cancelling is free of charge up to 24 hours prior to your scheduled consultation. Access your portal link or call patient support.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-slate-50 text-text-muted flex-shrink-0">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-text-main">Need Immediate Assistance?</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                If you are experiencing a medical emergency, please do not use this booking form. Dial our emergency responder network at <span className="font-bold text-error">1-800-ORBITRA</span> immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
