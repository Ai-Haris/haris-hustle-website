"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "Multi-Agent Systems",
    body: "5-agent OS deployments. CRM, content, analytics, ads, comms — orchestrated to work together. Not isolated tools.",
    tag: "Production deployments",
    accent: "#06b6d4",
    span: "md:col-span-2",
  },
  {
    number: "02",
    title: "Voice AI Agents",
    body: "Retell, Vapi, ElevenLabs. 6 production voice agents shipped across industries with custom flows and tone.",
    tag: "6 shipped",
    accent: "#8b5cf6",
    span: "md:col-span-1",
  },
  {
    number: "03",
    title: "Workflow Automation",
    body: "n8n production deployments with Nginx + SSL. Make.com, Zapier when needed. I deploy, don't just configure.",
    tag: "Pakistan's first n8n dev",
    accent: "#ef4444",
    span: "md:col-span-1",
  },
  {
    number: "04",
    title: "Custom AI Integrations",
    body: "Claude, GPT, Gemini wired into Gmail, Telegram, WhatsApp, CRMs, ads APIs. End-to-end, production-ready.",
    tag: "Full-stack AI",
    accent: "#3ecf8e",
    span: "md:col-span-2",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1,
      }}
      className={service.span}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 800,
          background: "rgba(255,255,255,0.025)",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.05), 0 20px 40px -15px rgba(0,0,0,0.3)",
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full p-7 rounded-2xl group cursor-default"
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-6">
          <span
            className="text-xs font-mono text-zinc-600"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {service.number}
          </span>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{
              background: `${service.accent}14`,
              color: service.accent,
              border: `1px solid ${service.accent}28`,
            }}
          >
            {service.tag}
          </span>
        </div>

        {/* Accent line */}
        <div
          className="w-8 h-px mb-5 transition-all duration-500 group-hover:w-16"
          style={{ background: service.accent }}
          aria-hidden="true"
        />

        {/* Title */}
        <h3 className="text-lg font-semibold text-zinc-100 tracking-tight mb-3">
          {service.title}
        </h3>

        {/* Body */}
        <p className="text-sm text-zinc-500 leading-relaxed">{service.body}</p>
      </motion.div>
    </motion.div>
  );
}

export default function WhatIBuild() {
  return (
    <section className="py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-cyan-500 mb-4">
            Services
          </p>
          <h2 className="text-headline text-zinc-100 max-w-lg">
            What I build
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
