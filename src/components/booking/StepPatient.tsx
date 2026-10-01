"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, CheckCircle2, User, Mail, Phone, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

// Define Form Schema using Zod
const patientSchema = z.object({
  fullName: z.string().min(3, { message: "Name must be at least 3 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
  reason: z.string().optional(),
});

type PatientFormData = z.infer<typeof patientSchema>;

interface StepPatientProps {
  initialValues: PatientFormData;
  onSubmit: (data: PatientFormData) => void;
  onBack: () => void;
}

export default function StepPatient({
  initialValues,
  onSubmit,
  onBack
}: StepPatientProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: initialValues
  });

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight">
            Patient Personal Details
          </h2>
          <p className="text-text-muted text-sm mt-1">
            Provide details for the individual receiving medical consultation.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text-main self-start md:self-auto cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Change Schedule
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name Input */}
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-text-main block">
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <User className="h-4.5 w-4.5" />
            </div>
            <input
              id="fullName"
              type="text"
              placeholder="John Doe"
              {...register("fullName")}
              className={cn(
                "w-full pl-11 pr-4 py-3 bg-white text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all text-text-main placeholder-slate-400",
                errors.fullName ? "border-rose-400 focus:ring-rose-200 focus:border-rose-400" : "border-slate-200/80 focus:border-primary"
              )}
            />
          </div>
          {errors.fullName && (
            <span className="text-xs text-rose-500 font-semibold">{errors.fullName.message}</span>
          )}
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email Input */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-text-main block">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <input
                id="email"
                type="email"
                placeholder="johndoe@example.com"
                {...register("email")}
                className={cn(
                  "w-full pl-11 pr-4 py-3 bg-white text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all text-text-main placeholder-slate-400",
                  errors.email ? "border-rose-400 focus:ring-rose-200 focus:border-rose-400" : "border-slate-200/80 focus:border-primary"
                )}
              />
            </div>
            {errors.email && (
              <span className="text-xs text-rose-500 font-semibold">{errors.email.message}</span>
            )}
          </div>

          {/* Phone Input */}
          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-text-main block">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <input
                id="phone"
                type="tel"
                placeholder="(555) 000-0000"
                {...register("phone")}
                className={cn(
                  "w-full pl-11 pr-4 py-3 bg-white text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all text-text-main placeholder-slate-400",
                  errors.phone ? "border-rose-400 focus:ring-rose-200 focus:border-rose-400" : "border-slate-200/80 focus:border-primary"
                )}
              />
            </div>
            {errors.phone && (
              <span className="text-xs text-rose-500 font-semibold">{errors.phone.message}</span>
            )}
          </div>
        </div>

        {/* Consult Reason Input */}
        <div className="space-y-1.5">
          <label htmlFor="reason" className="text-xs font-bold uppercase tracking-wider text-text-main block">
            Reason for Consultation (Optional)
          </label>
          <div className="relative">
            <div className="absolute top-3 left-4 pointer-events-none text-slate-400">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <textarea
              id="reason"
              rows={4}
              placeholder="Briefly describe any symptoms, medical history, or goals for this consultation..."
              {...register("reason")}
              className="w-full pl-11 pr-4 py-3 bg-white text-sm border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-all text-text-main placeholder-slate-400 resize-none"
            />
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 rounded-xl text-sm font-bold text-text-main border border-slate-200/80 hover:bg-slate-50 cursor-pointer transition-colors"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-1.5 bg-primary hover:bg-primary-hover shadow-md shadow-primary/10 hover:shadow-lg",
              isSubmitting && "opacity-50 cursor-wait"
            )}
          >
            Confirm Appointment
            <CheckCircle2 className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
