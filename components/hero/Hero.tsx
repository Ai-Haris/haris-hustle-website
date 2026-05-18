"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useBooking } from "@/providers/BookingProvider";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Attempt autoplay as soon as the browser considers it safe
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      video.play().catch(() => {
        // Autoplay blocked — still show the video frame, fade in immediately
        setVideoReady(true);
      });
    };

    if (video.readyState >= 3) {
      tryPlay();
      setVideoReady(true);
    } else {
      video.addEventListener("canplay", () => { tryPlay(); setVideoReady(true); }, { once: true });
    }
  }, []);

  const { open } = useBooking();

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
      style={{ background: "#09090b" }}
    >
      {/* ── VIDEO BACKGROUND ─────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: videoReady ? 1 : 0 }}
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
      </div>

      {/* ── GRADIENT OVERLAY (text readability) ──────────────────────────── */}
      {/*
        Three layered gradients on a single div:
        1. Left-side dark panel — covers text column
        2. Top vignette — softens the top edge
        3. Bottom fade — blends into the next section
      */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: [
            "linear-gradient(to right, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.72) 38%, rgba(9,9,11,0.25) 62%, transparent 80%)",
            "linear-gradient(to bottom, rgba(9,9,11,0.55) 0%, transparent 22%)",
            "linear-gradient(to top,    rgba(9,9,11,1.00) 0%, rgba(9,9,11,0.55) 10%, transparent 28%)",
          ].join(", "),
        }}
      />

      {/* ── HERO CONTENT ─────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <div className="max-w-[600px]">

          {/* Status chip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 mb-8"
          >
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: "rgba(6,182,212,0.08)",
                border: "1px solid rgba(6,182,212,0.22)",
                color: "#22d3ee",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-cyan-400 status-dot"
                aria-hidden="true"
              />
              AI Automation Engineer
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.1}
            className="text-display mb-6 text-zinc-50"
            style={{ fontWeight: 800 }}
          >
            I build{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #22d3ee 0%, #06b6d4 60%, #0891b2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              production AI
            </span>{" "}
            systems that ship — not just demos.
          </motion.h1>

          {/* Capability tags */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.2}
            className="flex flex-wrap gap-2 mb-8"
          >
            {["Multi-Agent Systems", "Voice AI", "Workflow Automation"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg text-xs font-medium text-zinc-400"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.3}
            className="flex flex-wrap gap-6 mb-10"
          >
            {[
              { value: "30+",   label: "deployed"  },
              { value: "6",     label: "countries" },
              { value: "2 yrs", label: "building"  },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-zinc-100 tracking-tight font-mono">
                  {stat.value}
                </span>
                <span className="text-sm text-zinc-500">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.4}
          >
            <motion.button
              onClick={open}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold"
              style={{
                background:
                  "linear-gradient(135deg, rgba(6,182,212,0.95) 0%, rgba(8,145,178,0.95) 100%)",
                color: "#09090b",
                boxShadow:
                  "0 0 32px rgba(6,182,212,0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
              }}
            >
              Book Strategy Call
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* ── SCROLL INDICATOR ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs text-zinc-600 tracking-widest uppercase">scroll</span>
        <div
          className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent"
          style={{ animation: "float 2s ease-in-out infinite" }}
        />
      </motion.div>
    </section>
  );
}
