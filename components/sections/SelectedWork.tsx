"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const PROJECTS = [
  {
    id: "aria",
    name: "ARIA",
    client: "Spanish marketing agency",
    stack: ["n8n", "Claude", "OpenClaw", "Notion", "WhatsApp API"],
    description:
      "5-agent AI Operating System. CRM, SEO, content, analytics, WhatsApp. Deployed behind Nginx + SSL on a Linux VPS.",
    status: "Production deployed",
    statusType: "live" as const,
    country: "ES",
    accent: "#06b6d4",
    span: "md:col-span-2",
  },
  {
    id: "growth-os",
    name: "Growth OS",
    client: "US supplement brand",
    stack: ["n8n", "Claude", "GPT-4", "Meta Ads API"],
    description:
      "5-agent system handling Meta Ads, content generation, analytics, audience targeting, and CRM automation.",
    status: "Shipped",
    statusType: "live" as const,
    country: "US",
    accent: "#3ecf8e",
    span: "md:col-span-1",
  },
  {
    id: "real-estate",
    name: "Real Estate AI",
    client: "Ray White, Australia",
    stack: ["n8n", "VaultRE API", "AI agents"],
    description:
      "Property matching agent with smart messaging automation, fully integrated with the VaultRE real estate platform.",
    status: "Shipped",
    statusType: "live" as const,
    country: "AU",
    accent: "#f97316",
    span: "md:col-span-1",
  },
  {
    id: "sierra",
    name: "Sierra",
    client: "Fiverr — 20 sites",
    stack: ["OpenClaw", "n8n", "WordPress", "Meta API", "Bright Data"],
    description:
      "5-agent orchestration across 20 websites. SEO, content, image generation, social publishing, and video — all automated.",
    status: "Phase 1 in progress",
    statusType: "progress" as const,
    country: "US",
    accent: "#8b5cf6",
    span: "md:col-span-2",
  },
  {
    id: "voice-agents",
    name: "Voice Agents",
    client: "6 separate clients",
    stack: ["Retell AI", "Vapi", "ElevenLabs"],
    description:
      "6 production voice agents, each with custom conversation flows, integrations, and tone calibrated for different industries.",
    status: "All shipped",
    statusType: "live" as const,
    country: "—",
    accent: "#229ED9",
    span: "md:col-span-1",
  },
  {
    id: "printavo",
    name: "Printavo Pipeline",
    client: "Print business, US",
    stack: ["n8n", "Claude API", "Gmail", "GraphQL"],
    description:
      "Gmail trigger fires on new order email. Claude parses the order details. GraphQL mutation pushes straight to Printavo. Zero manual data entry.",
    status: "Shipped",
    statusType: "live" as const,
    country: "US",
    accent: "#ef4444",
    span: "md:col-span-1",
  },
];

// Per-tech glow colors
const TECH_COLORS: Record<string, string> = {
  "n8n": "#ef4444",
  "Claude": "#06b6d4",
  "Claude API": "#06b6d4",
  "OpenClaw": "#8b5cf6",
  "Notion": "#a3a3a3",
  "WhatsApp API": "#3ecf8e",
  "GPT-4": "#3ecf8e",
  "GPT-5": "#3ecf8e",
  "Meta Ads API": "#229ED9",
  "Meta API": "#229ED9",
  "VaultRE API": "#f97316",
  "AI agents": "#06b6d4",
  "WordPress": "#229ED9",
  "Bright Data": "#f97316",
  "Retell AI": "#8b5cf6",
  "Vapi": "#a855f7",
  "ElevenLabs": "#fbbf24",
  "Gmail": "#ef4444",
  "GraphQL": "#e535ab",
  "Make.com": "#9333ea",
  "Zapier": "#ff4a00",
  "Supabase": "#3ecf8e",
  "Python": "#3b82f6",
  "Node.js": "#86efac",
  "Nginx": "#22c55e",
};

function getTechColor(tech: string): string {
  return TECH_COLORS[tech] ?? "#71717a";
}

function StatusBadge({ status, type }: { status: string; type: "live" | "progress" }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
      style={
        type === "live"
          ? { background: "rgba(62,207,142,0.1)", color: "#3ecf8e", border: "1px solid rgba(62,207,142,0.2)" }
          : { background: "rgba(251,191,36,0.1)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.2)" }
      }
    >
      <span
        className="w-1.5 h-1.5 rounded-full status-dot"
        style={{ background: type === "live" ? "#3ecf8e" : "#fbbf24" }}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function GlowBadge({ tech, index }: { tech: string; index: number }) {
  const color = getTechColor(tech);
  const delay = (index * 0.37) % 2.4;

  return (
    <motion.span
      key={tech}
      animate={{
        boxShadow: [
          `0 0 0px 0px ${color}00`,
          `0 0 10px 2px ${color}55`,
          `0 0 0px 0px ${color}00`,
        ],
        borderColor: [
          `${color}20`,
          `${color}70`,
          `${color}20`,
        ],
      }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className="text-xs px-2 py-0.5 rounded-md font-mono"
      style={{
        background: `${color}10`,
        border: `1px solid ${color}20`,
        color: color,
      }}
    >
      {tech}
    </motion.span>
  );
}

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3, -3]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    setSpot({ x: xPct, y: yPct });
  };

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
    setSpot({ x: 50, y: 50 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className={`${project.span} group`}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 900,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="h-full rounded-2xl relative overflow-hidden cursor-default"
      >
        {/* Spotlight glow that follows cursor */}
        <div
          className="absolute pointer-events-none inset-0 rounded-2xl"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${project.accent}1a 0%, transparent 70%)`,
            transition: "opacity 0.3s ease",
          }}
          aria-hidden="true"
        />

        {/* Card body */}
        <motion.div
          animate={{
            borderColor: hovered ? `${project.accent}45` : "rgba(255,255,255,0.06)",
            boxShadow: hovered
              ? `0 0 0 1px ${project.accent}20, 0 20px 60px -15px ${project.accent}30, inset 0 1px 0 rgba(255,255,255,0.06)`
              : "inset 0 1px 0 rgba(255,255,255,0.04), 0 20px 40px -15px rgba(0,0,0,0.3)",
          }}
          transition={{ duration: 0.3 }}
          className="h-full p-7"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "1rem",
          }}
        >
          {/* Top row */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-xs text-zinc-600 mb-1">{project.client}</p>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight">{project.name}</h3>
            </div>
            <StatusBadge status={project.status} type={project.statusType} />
          </div>

          {/* Accent divider */}
          <div
            className="w-full h-px mb-5"
            style={{ background: `linear-gradient(to right, ${project.accent}50, transparent)` }}
            aria-hidden="true"
          />

          {/* Description */}
          <p className="text-sm text-zinc-400 leading-relaxed mb-5">{project.description}</p>

          {/* Glowing stack badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech, i) => (
              <GlowBadge key={tech} tech={tech} index={i} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="py-28 px-4 sm:px-6">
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
            Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-12">
            <h2 className="text-headline text-zinc-100">Production systems shipped</h2>
            <p className="text-sm text-zinc-500 max-w-sm pb-1">
              Every project below runs in production. Not a portfolio of mock-ups.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
