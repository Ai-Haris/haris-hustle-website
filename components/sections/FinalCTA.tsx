"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useBooking } from "@/providers/BookingProvider";

function MagneticCTAButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const translateX = useSpring(useTransform(x, [-60, 60], [-10, 10]), {
    stiffness: 200,
    damping: 25,
  });
  const translateY = useSpring(useTransform(y, [-40, 40], [-6, 6]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{
        translateX,
        translateY,
        background:
          "linear-gradient(135deg, rgba(6,182,212,0.95) 0%, rgba(8,145,178,0.95) 100%)",
        color: "#09090b",
        boxShadow:
          "0 0 40px rgba(6,182,212,0.25), 0 0 80px rgba(6,182,212,0.08), inset 0 1px 0 rgba(255,255,255,0.25)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className="relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-base overflow-hidden group"
    >
      {/* Shimmer on hover */}
      <span
        className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
        }}
        aria-hidden="true"
      />

      <span className="relative">Book Strategy Call</span>
      <span className="relative" aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 8H13M9 4L13 8L9 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.button>
  );
}

export default function FinalCTA() {
  const { open: scrollToTop } = useBooking();

  return (
    <section
      id="cta"
      className="py-32 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(6,182,212,0.3), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-widest uppercase text-cyan-500 mb-6"
          >
            Let's build
          </motion.p>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="text-headline text-zinc-50 mb-6"
          >
            Got a workflow that needs AI?
          </motion.h2>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-base text-zinc-400 leading-relaxed mb-10 max-w-lg"
          >
            Free 30-minute strategy call. We map your highest-ROI automation
            together in real time. No pitch. No proposal deck. Just clarity on
            what to build.
          </motion.p>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <MagneticCTAButton onClick={scrollToTop} />

            {/* Response time */}
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full bg-cyan-400 status-dot"
                aria-hidden="true"
              />
              <span className="text-sm text-zinc-500">Avg response: 6 hours</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
