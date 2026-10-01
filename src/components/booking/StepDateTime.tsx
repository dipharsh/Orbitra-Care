"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Sun, Sunset, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepDateTimeProps {
  selectedDate: Date | null;
  selectedTime: string;
  onSelectDate: (date: Date) => void;
  onSelectTime: (time: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const timeSlots = {
  morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
  afternoon: ["01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"],
  evening: ["04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM"],
};

export default function StepDateTime({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onNext,
  onBack
}: StepDateTimeProps) {
  // Generate next 14 days starting from today (excluding Sundays)
  const getAvailableDates = () => {
    const dates: Date[] = [];
    let current = new Date();
    
    // If today is Sunday, start from Monday
    if (current.getDay() === 0) {
      current.setDate(current.getDate() + 1);
    }

    while (dates.length < 10) {
      // Exclude Sunday (day index 0)
      if (current.getDay() !== 0) {
        dates.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const availableDates = getAvailableDates();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
  };

  const isSameDay = (d1: Date | null, d2: Date) => {
    if (!d1) return false;
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold font-display text-text-main tracking-tight">
            Schedule Appointment
          </h2>
          <p className="text-text-muted text-sm mt-1">
            Choose from the doctor's available 2-week rolling schedule slots.
          </p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text-main self-start md:self-auto cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Change Doctor
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Date Selection Grid (Rolling 2 Weeks) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-main flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" /> Select Consultation Date
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-3">
            {availableDates.map((date, idx) => {
              const isSelected = isSameDay(selectedDate, date);
              const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
              const dayNum = date.getDate();
              const monthName = date.toLocaleDateString("en-US", { month: "short" });

              return (
                <button
                  key={idx}
                  onClick={() => onSelectDate(date)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all duration-150 cursor-pointer select-none",
                    isSelected
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20 scale-[1.02]"
                      : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                  )}
                >
                  <span className={cn("text-[10px] uppercase font-bold tracking-widest", isSelected ? "text-blue-100" : "text-text-muted")}>
                    {dayName}
                  </span>
                  <span className="text-2xl font-bold font-display tracking-tight my-1">
                    {dayNum}
                  </span>
                  <span className={cn("text-xs font-semibold", isSelected ? "text-blue-50" : "text-text-muted")}>
                    {monthName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots Column */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-main flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" /> Select Consultation Time
          </h3>

          {!selectedDate ? (
            <div className="h-full min-h-[250px] border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 bg-slate-50/30">
              <CalendarDays className="h-10 w-10 text-slate-300 mb-2 stroke-1" />
              <p className="text-sm font-semibold text-text-muted">
                Please select a consultation date first to view time slot availability.
              </p>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              {/* Morning Slots */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center gap-1.5">
                  <Sun className="h-4 w-4 text-amber-500" /> Morning
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {timeSlots.morning.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => onSelectTime(slot)}
                      className={cn(
                        "py-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center select-none",
                        selectedTime === slot
                          ? "bg-primary border-primary text-white shadow-md"
                          : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Afternoon Slots */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center gap-1.5">
                  <Sunset className="h-4 w-4 text-orange-500" /> Afternoon
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {timeSlots.afternoon.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => onSelectTime(slot)}
                      className={cn(
                        "py-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center select-none",
                        selectedTime === slot
                          ? "bg-primary border-primary text-white shadow-md"
                          : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Evening Slots */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center gap-1.5">
                  <Moon className="h-4 w-4 text-indigo-500" /> Evening
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {timeSlots.evening.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => onSelectTime(slot)}
                      className={cn(
                        "py-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center select-none",
                        selectedTime === slot
                          ? "bg-primary border-primary text-white shadow-md"
                          : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between pt-4">
        <button
          onClick={onBack}
          className="px-5 py-3 rounded-xl text-sm font-bold text-text-main border border-slate-200/80 hover:bg-slate-50 cursor-pointer transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedDate || !selectedTime}
          className={cn(
            "px-6 py-3 rounded-xl text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-1.5",
            selectedDate && selectedTime
              ? "bg-primary hover:bg-primary-hover shadow-md shadow-primary/10 hover:shadow-lg"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          Continue to Patient Info
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
