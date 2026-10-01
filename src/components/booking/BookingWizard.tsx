"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  UserCheck, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Printer, 
  Share2, 
  CalendarPlus,
  RefreshCw,
  Home,
  CheckCircle2
} from "lucide-react";
import StepDepartment from "./StepDepartment";
import StepDoctor from "./StepDoctor";
import StepDateTime from "./StepDateTime";
import StepPatient from "./StepPatient";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

interface PatientInfo {
  fullName: string;
  email: string;
  phone: string;
  reason?: string;
}

const steps = [
  { id: 1, label: "Specialty", icon: Heart },
  { id: 2, label: "Specialist", icon: UserCheck },
  { id: 3, label: "Schedule", icon: Calendar },
  { id: 4, label: "Information", icon: FileText },
];

interface BookingWizardProps {
  initialDept?: string;
  initialDoctorId?: string;
}

export default function BookingWizard({ initialDept = "", initialDoctorId = "" }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    fullName: "",
    email: "",
    phone: "",
    reason: "",
  });

  useEffect(() => {
    if (initialDept) {
      setSelectedDept(initialDept);
      setStep(2);
    }
  }, [initialDept]);

  useEffect(() => {
    if (initialDoctorId) {
      setSelectedDoctorId(initialDoctorId);
      const doc = doctors.find((d) => d.id === initialDoctorId);
      if (doc) {
        setSelectedDept(doc.departmentId);
      }
      setStep(3);
    }
  }, [initialDoctorId]);

  const activeDoctor = doctors.find((d) => d.id === selectedDoctorId);
  const activeDept = services.find((s) => s.id === selectedDept);

  const handleNext = () => setStep((s) => Math.min(s + 1, 5));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handlePatientSubmit = (info: PatientInfo) => {
    setPatientInfo(info);
    handleNext();
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDept("");
    setSelectedDoctorId("");
    setSelectedDate(null);
    setSelectedTime("");
    setPatientInfo({ fullName: "", email: "", phone: "", reason: "" });
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-50/50 rounded-3xl border border-slate-100 p-6 md:p-10 shadow-premium">
      {/* Wizard Progress Stepper */}
      {step <= 4 && (
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            {/* Background Line */}
            <div className="absolute left-0 right-0 h-0.5 bg-slate-200 top-1/2 -translate-y-1/2 z-0" />
            
            {/* Active Progress Line */}
            <div 
              className="absolute left-0 h-0.5 bg-primary top-1/2 -translate-y-1/2 z-0 transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />

            {steps.map((s) => {
              const StepIcon = s.icon;
              const isCompleted = step > s.id;
              const isActive = step === s.id;

              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center">
                  <div
                    className={cn(
                      "h-10 w-10 md:h-12 md:w-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 font-bold text-sm",
                      isCompleted
                        ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                        : isActive
                        ? "bg-white border-primary text-primary shadow-sm"
                        : "bg-white border-slate-200 text-slate-400"
                    )}
                  >
                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] md:text-xs font-bold uppercase tracking-wider mt-2.5 hidden sm:block",
                      isActive ? "text-primary" : "text-text-muted"
                    )}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {step === 1 && (
              <StepDepartment
                selectedDept={selectedDept}
                onSelect={(id) => {
                  setSelectedDept(id);
                  // Reset downstream selections if department changes
                  setSelectedDoctorId("");
                  setSelectedDate(null);
                  setSelectedTime("");
                }}
                onNext={handleNext}
              />
            )}

            {step === 2 && (
              <StepDoctor
                selectedDept={selectedDept}
                selectedDoctorId={selectedDoctorId}
                onSelect={(id) => {
                  setSelectedDoctorId(id);
                  // Reset downstream selections if doctor changes
                  setSelectedDate(null);
                  setSelectedTime("");
                }}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {step === 3 && (
              <StepDateTime
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSelectDate={setSelectedDate}
                onSelectTime={setSelectedTime}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {step === 4 && (
              <StepPatient
                initialValues={patientInfo}
                onSubmit={handlePatientSubmit}
                onBack={handleBack}
              />
            )}

            {step === 5 && (
              <div className="text-center py-6 md:py-10 space-y-8 max-w-xl mx-auto">
                {/* Success Animation Ring */}
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="h-20 w-20 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle className="h-10 w-10" />
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-2xl md:text-3xl font-bold font-display text-text-main tracking-tight">
                    Appointment Confirmed
                  </h1>
                  <p className="text-text-muted text-sm md:text-base leading-relaxed">
                    Thank you, <span className="font-bold text-text-main">{patientInfo.fullName}</span>. Your scheduling details are approved. A calendar invite and summary confirmation has been sent to <span className="font-bold text-text-main">{patientInfo.email}</span>.
                  </p>
                </div>

                {/* Structured Recapitulation Panel */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 text-left shadow-sm space-y-4">
                  <div className="border-b border-slate-50 pb-3 flex items-center justify-between text-xs text-text-muted font-bold uppercase tracking-wider">
                    <span>Reference ID: ORB-982741</span>
                    <span className="text-emerald-500 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">
                      Confirmed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong className="text-xs text-text-muted uppercase tracking-wider block font-bold mb-0.5">
                        Department
                      </strong>
                      <span className="text-text-main font-bold">
                        {activeDept?.name}
                      </span>
                    </div>

                    <div>
                      <strong className="text-xs text-text-muted uppercase tracking-wider block font-bold mb-0.5">
                        Specialist Practitioner
                      </strong>
                      <span className="text-text-main font-bold">
                        {activeDoctor?.name}
                      </span>
                    </div>

                    <div className="md:col-span-2">
                      <strong className="text-xs text-text-muted uppercase tracking-wider block font-bold mb-0.5">
                        Date & Time
                      </strong>
                      <span className="text-text-main font-bold">
                        {formatDate(selectedDate)} at {selectedTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick actions panel */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold text-text-main bg-white border border-slate-200/80 hover:bg-slate-50 rounded-xl cursor-pointer transition-all shadow-sm"
                  >
                    <Printer className="h-4 w-4" /> Print Summary
                  </button>
                  <button
                    onClick={() => alert("Added to calendar! (ICS event mock)")}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold text-white bg-primary hover:bg-primary-hover rounded-xl cursor-pointer transition-all shadow-md shadow-primary/10"
                  >
                    <CalendarPlus className="h-4 w-4" /> Sync Calendar
                  </button>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold text-text-muted hover:text-text-main bg-slate-50 border border-transparent hover:border-slate-200/80 rounded-xl cursor-pointer transition-all"
                  >
                    <RefreshCw className="h-4 w-4" /> New Booking
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
