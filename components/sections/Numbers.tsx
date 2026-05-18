"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 30, suffix: "+", label: "Projects shipped", mono: true },
  { value: 6, suffix: "", label: "Countries served", mono: true },
  { value: 25, suffix: "k+", label: "Total audience", mono: true },
  { value: 2, suffix: " yrs", label: "Building in AI", mono: true },
  { value: 6, suffix: "", label: "Voice agents deployed", mono: true },
  { value: 20, suffix: "", label: "Sites orchestrated (Sierra)", mono: true },
];

function CounterNumber({
  target,
  suffix,
  started,
}: {
  target: number;
  suffix: string;
  started: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!started) return;
    let frame: number;
    const duration = 1400;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
      else setCurrent(target);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  return (
    <span>
      {current}
      {suffix}
    </span>
  );
}

export default function Numbers() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-28 px-4 sm:px-6 relative"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(6,182,212,0.04), transparent)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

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
            By the numbers
          </p>
          <h2 className="text-headline text-zinc-100">
            Numbers that matter
          </h2>
        </motion.div>

        {/* Stats grid — 3 col */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="py-10 px-8 bg-surface-0 flex flex-col justify-between group"
              style={{ background: "#09090b" }}
            >
              {/* Value */}
              <div
                className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 font-mono mb-4 transition-colors duration-300 group-hover:text-cyan-400"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                <CounterNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  started={inView}
                />
              </div>

              {/* Label */}
              <p className="text-sm text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
