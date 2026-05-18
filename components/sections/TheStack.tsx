"use client";

import { motion } from "framer-motion";

const STACK_GROUPS = [
  {
    category: "AI Models",
    items: ["Claude", "GPT-4 / GPT-5", "Gemini", "Moonshot Kimi", "ElevenLabs"],
    accent: "#f97316",
  },
  {
    category: "Automation",
    items: ["n8n", "Make.com", "Zapier", "OpenClaw", "Antigravity"],
    accent: "#06b6d4",
  },
  {
    category: "Voice AI",
    items: ["Retell AI", "Vapi"],
    accent: "#8b5cf6",
  },
  {
    category: "Backend & Infra",
    items: ["Supabase", "Python", "Node.js", "Nginx", "PM2", "Linux VPS"],
    accent: "#3ecf8e",
  },
  {
    category: "Frontend",
    items: ["React", "Next.js"],
    accent: "#229ED9",
  },
  {
    category: "APIs & Integrations",
    items: [
      "Meta Business",
      "VaultRE",
      "GSC",
      "Bright Data",
      "WhatsApp",
      "GraphQL",
      "Telegram",
    ],
    accent: "#ef4444",
  },
];

export default function TheStack() {
  return (
    <section id="stack" className="py-28 px-4 sm:px-6 relative">
      {/* Subtle top separator */}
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
            Technical Stack
          </p>
          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-16">
            <h2 className="text-headline text-zinc-100">
              I work with whatever ships.
            </h2>
            <p className="text-sm text-zinc-500 max-w-xs pb-1 leading-relaxed">
              Tool-agnostic. Outcome-obsessed. The right stack for the problem,
              not the trendy one.
            </p>
          </div>
        </motion.div>

        {/* Stack grid — 2 col on md, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {STACK_GROUPS.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.06,
              }}
              className="py-6 px-0 md:px-6 border-b border-white/[0.05] group"
              style={{
                borderRight:
                  i % 2 === 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}
            >
              <div className="flex items-start gap-4">
                {/* Accent dot */}
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 transition-all duration-300 group-hover:scale-125"
                  style={{ background: group.accent }}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs font-medium tracking-wide uppercase text-zinc-600 mb-3">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-sm text-zinc-300 font-medium transition-colors duration-200 hover:text-zinc-100"
                      >
                        {item}
                        <span className="text-zinc-700 mx-1 last:hidden">/</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
