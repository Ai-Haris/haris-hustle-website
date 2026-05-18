"use client";

import { motion } from "framer-motion";

const FITS = [
  "You're a founder shipping AI features into a SaaS product.",
  "You're an agency that needs custom workflow systems built fast.",
  "You're losing hours every week to manual, repetitive processes.",
  "You're tired of consultants who advise but never actually build.",
];

const NOT_FITS = [
  "You want a $50 five-page WordPress site.",
  "You need someone to write a strategy deck, not ship code.",
  "You want vague AI \"consulting\" with no deliverable at the end.",
];

export default function WhoIWorkWith() {
  return (
    <section className="py-28 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-cyan-500 mb-4">
            Fit
          </p>
          <h2 className="text-headline text-zinc-100">Who I work with</h2>
        </motion.div>

        {/* Two-column asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0 md:gap-0">
          {/* Good fit */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-wide uppercase text-zinc-600 mb-6">
              Good fit
            </p>
            <ul className="space-y-5">
              {FITS.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1 + i * 0.07,
                  }}
                  className="flex items-start gap-3 group"
                >
                  <span
                    className="w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: "rgba(6,182,212,0.12)",
                      border: "1px solid rgba(6,182,212,0.25)",
                    }}
                    aria-hidden="true"
                  >
                    <svg
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.5 4L3.5 6L6.5 2"
                        stroke="#06b6d4"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-200 transition-colors duration-200">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Divider */}
          <div className="hidden md:flex flex-col items-center px-12 py-2">
            <div className="w-px flex-1 bg-white/[0.06]" />
          </div>
          <div className="md:hidden h-px w-full bg-white/[0.06] my-10" />

          {/* Not a fit */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <p className="text-xs font-medium tracking-wide uppercase text-zinc-600 mb-6">
              Not a fit
            </p>
            <ul className="space-y-5">
              {NOT_FITS.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1 + i * 0.07,
                  }}
                  className="flex items-start gap-3"
                >
                  <span
                    className="w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.2)",
                    }}
                    aria-hidden="true"
                  >
                    <svg
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 2L6 6M6 2L2 6"
                        stroke="#ef4444"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm text-zinc-500 leading-relaxed">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
