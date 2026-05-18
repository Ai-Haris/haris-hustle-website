"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "30 minutes. Free.",
    body: "Map your workflow. Identify the highest-leverage automation point. No pitch. No upsell. Just a clear picture of what's possible.",
    detail: "You leave knowing exactly what to build — even if you don't hire me.",
    accent: "#06b6d4",
  },
  {
    number: "02",
    title: "Build",
    subtitle: "1–4 weeks",
    body: "End-to-end build. n8n flows, AI integrations, custom code where needed. Production deployment included — not handed to you as a ZIP file.",
    detail: "Nginx, SSL, PM2 process management. The thing runs, not just exists.",
    accent: "#8b5cf6",
  },
  {
    number: "03",
    title: "Ship and Handoff",
    subtitle: "30-day support",
    body: "Live deployment. Full documentation. 30-day support window. I'm reachable when something breaks — and things always break in week one.",
    detail: "Bilingual handoff available if needed.",
    accent: "#3ecf8e",
  },
];

function ProcessStep({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.6]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16 py-14 border-b border-white/[0.05] last:border-none group"
    >
      {/* Left — number + step label */}
      <div className="flex md:flex-col gap-4 md:gap-3 items-center md:items-start">
        <span
          className="text-5xl font-bold font-mono tracking-tighter"
          style={{
            color: step.accent,
            opacity: 0.3,
          }}
        >
          {step.number}
        </span>
        <div>
          <p className="text-sm font-semibold text-zinc-200">{step.title}</p>
          <p className="text-xs text-zinc-600 mt-0.5">{step.subtitle}</p>
        </div>
      </div>

      {/* Right — content with subtle parallax */}
      <motion.div style={{ y }} className="will-change-transform">
        <div
          className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20"
          style={{ background: step.accent }}
          aria-hidden="true"
        />

        <p className="text-zinc-300 leading-relaxed mb-4 text-base">
          {step.body}
        </p>

        <p
          className="text-sm leading-relaxed px-4 py-3 rounded-lg"
          style={{
            background: `${step.accent}0a`,
            border: `1px solid ${step.accent}18`,
            color: "#a1a1aa",
          }}
        >
          {step.detail}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section id="process" className="py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-cyan-500 mb-4">
            How it works
          </p>
          <h2 className="text-headline text-zinc-100">The process</h2>
        </motion.div>

        {/* Steps */}
        <div className="mt-16">
          {STEPS.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
