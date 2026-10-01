"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={cn(
              "border rounded-2xl overflow-hidden transition-all duration-300",
              isOpen 
                ? "bg-slate-50 border-slate-200/80 shadow-sm" 
                : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm"
            )}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-text-main hover:text-primary transition-colors cursor-pointer select-none"
            >
              <span className="text-base md:text-lg tracking-tight font-display">{item.question}</span>
              <div className={cn(
                "p-1.5 rounded-lg flex-shrink-0 transition-all duration-300",
                isOpen ? "bg-primary text-white" : "bg-slate-50 text-text-muted"
              )}>
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </div>
            </button>
            
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
                >
                  <div className="px-6 pb-6 pt-1 text-sm md:text-base leading-relaxed text-text-muted">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
