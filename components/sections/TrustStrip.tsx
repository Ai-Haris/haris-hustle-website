"use client";

import { motion } from "framer-motion";

const COUNTRIES = [
  { name: "Pakistan", flag: "🇵🇰" },
  { name: "Spain", flag: "🇪🇸" },
  { name: "Australia", flag: "🇦🇺" },
  { name: "United States", flag: "🇺🇸" },
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "UAE", flag: "🇦🇪" },
];

const FLAG_SVGs: Record<string, React.ReactNode> = {
  Pakistan: (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="10" height="27" fill="#F0F0F0"/>
      <rect x="10" width="30" height="27" fill="#01411C"/>
      <circle cx="22" cy="13.5" r="5.5" fill="white"/>
      <circle cx="23.5" cy="13.5" r="4.2" fill="#01411C"/>
      <polygon points="27,11 28,13.5 27,16 29.5,13.8 27.5,13.5 29.5,13.2" fill="white"/>
    </svg>
  ),
  Spain: (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="27" fill="#AA151B"/>
      <rect y="6.75" width="40" height="13.5" fill="#F1BF00"/>
    </svg>
  ),
  Australia: (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="27" fill="#00008B"/>
      <rect width="20" height="13.5" fill="#00008B"/>
      <line x1="0" y1="0" x2="20" y2="13.5" stroke="white" strokeWidth="3.5"/>
      <line x1="20" y1="0" x2="0" y2="13.5" stroke="white" strokeWidth="3.5"/>
      <line x1="0" y1="0" x2="20" y2="13.5" stroke="#CC0001" strokeWidth="2"/>
      <line x1="20" y1="0" x2="0" y2="13.5" stroke="#CC0001" strokeWidth="2"/>
      <line x1="10" y1="0" x2="10" y2="13.5" stroke="white" strokeWidth="4"/>
      <line x1="0" y1="6.75" x2="20" y2="6.75" stroke="white" strokeWidth="4"/>
      <line x1="10" y1="0" x2="10" y2="13.5" stroke="#CC0001" strokeWidth="2.5"/>
      <line x1="0" y1="6.75" x2="20" y2="6.75" stroke="#CC0001" strokeWidth="2.5"/>
    </svg>
  ),
  "United States": (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="27" fill="#B22234"/>
      <rect y="2.08" width="40" height="2.08" fill="white"/>
      <rect y="6.23" width="40" height="2.08" fill="white"/>
      <rect y="10.38" width="40" height="2.08" fill="white"/>
      <rect y="14.54" width="40" height="2.08" fill="white"/>
      <rect y="18.69" width="40" height="2.08" fill="white"/>
      <rect y="22.85" width="40" height="2.08" fill="white"/>
      <rect width="16" height="14.54" fill="#3C3B6E"/>
    </svg>
  ),
  "United Kingdom": (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="27" fill="#012169"/>
      <line x1="0" y1="0" x2="40" y2="27" stroke="white" strokeWidth="4.5"/>
      <line x1="40" y1="0" x2="0" y2="27" stroke="white" strokeWidth="4.5"/>
      <line x1="0" y1="0" x2="40" y2="27" stroke="#C8102E" strokeWidth="3"/>
      <line x1="40" y1="0" x2="0" y2="27" stroke="#C8102E" strokeWidth="3"/>
      <line x1="20" y1="0" x2="20" y2="27" stroke="white" strokeWidth="6.5"/>
      <line x1="0" y1="13.5" x2="40" y2="13.5" stroke="white" strokeWidth="6.5"/>
      <line x1="20" y1="0" x2="20" y2="27" stroke="#C8102E" strokeWidth="4"/>
      <line x1="0" y1="13.5" x2="40" y2="13.5" stroke="#C8102E" strokeWidth="4"/>
    </svg>
  ),
  UAE: (
    <svg viewBox="0 0 40 27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="27" fill="#009A44"/>
      <rect y="9" width="40" height="9" fill="white"/>
      <rect y="18" width="40" height="9" fill="#000000"/>
      <rect width="13" height="27" fill="#FF0000"/>
    </svg>
  ),
};

export default function TrustStrip() {
  return (
    <section className="relative border-y border-white/[0.05] py-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-widest uppercase text-zinc-500 whitespace-nowrap shrink-0"
          >
            Shipping AI across
          </motion.p>

          {/* Divider */}
          <div className="hidden md:block w-px h-8 bg-white/10" aria-hidden="true" />

          {/* Flags */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-5">
            {COUNTRIES.map((country, i) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.07,
                }}
                className="group flex items-center gap-2.5"
              >
                {/* Flag SVG */}
                <div
                  className="w-8 h-[22px] rounded overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
                  }}
                >
                  {FLAG_SVGs[country.name]}
                </div>
                <span className="text-sm text-zinc-500 group-hover:text-zinc-300 transition-colors duration-200">
                  {country.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
