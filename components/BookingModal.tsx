"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Cal from "@calcom/embed-react";
import { useBooking } from "@/providers/BookingProvider";

export default function BookingModal() {
  const { isOpen, close } = useBooking();

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        /* Backdrop */
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: "rgba(9,9,11,0.98)",
              border: "1px solid rgba(6,182,212,0.14)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.04), 0 0 80px rgba(6,182,212,0.07), 0 40px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)",
              maxHeight: "90vh",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-7 py-5 shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div>
                <p className="text-[10px] font-medium tracking-widest uppercase text-cyan-500 mb-0.5">
                  Free · 30 min
                </p>
                <h2 className="text-base font-semibold text-zinc-100 tracking-tight">
                  Book a Strategy Call
                </h2>
              </div>

              <button
                onClick={close}
                aria-label="Close booking modal"
                className="w-9 h-9 flex items-center justify-center rounded-xl text-zinc-500 hover:text-zinc-200 transition-all duration-200"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                  <path d="M1 1l11 11M12 1L1 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Cal.com inline embed */}
            <div className="overflow-auto" style={{ height: 560 }}>
              <Cal
                calLink="muhammad-haris-iqh3nc/30-mint-website"
                style={{ width: "100%", height: "100%" }}
                config={{
                  layout: "month_view",
                  theme: "dark",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
