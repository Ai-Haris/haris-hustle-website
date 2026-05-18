"use client";

import { motion } from "framer-motion";

// Social icons as inline SVG — no external dependency needed
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M9 12C9 13.657 10.343 15 12 15C13.657 15 15 13.657 15 12V4H18C18 6.21 19.79 8 22 8V11C20.343 11 18.816 10.42 17.617 9.46L17.617 15C17.617 18.13 15.13 20.617 12 20.617C8.87 20.617 6.383 18.13 6.383 15C6.383 11.87 8.87 9.383 12 9.383" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22.54 6.42C22.42 5.97 22.19 5.55 21.86 5.22C21.53 4.88 21.12 4.64 20.67 4.53C18.88 4.06 12 4 12 4C12 4 5.12 4.06 3.33 4.53C2.88 4.64 2.47 4.88 2.14 5.22C1.81 5.55 1.58 5.97 1.46 6.42C1 8.21 1 12 1 12C1 12 1 15.79 1.46 17.58C1.58 18.03 1.81 18.45 2.14 18.78C2.47 19.12 2.88 19.36 3.33 19.47C5.12 19.94 12 20 12 20C12 20 18.88 19.94 20.67 19.47C21.12 19.36 21.53 19.12 21.86 18.78C22.19 18.45 22.42 18.03 22.54 17.58C23 15.79 23 12 23 12C23 12 23 8.21 22.54 6.42Z" stroke="currentColor" strokeWidth="1.5"/>
      <polygon points="10,15 15,12 10,9" fill="currentColor"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/theharis.ai/",
    Icon: InstagramIcon,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@the_haris_hustle0",
    Icon: TikTokIcon,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    Icon: YouTubeIcon,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me",
    Icon: WhatsAppIcon,
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left — brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold text-zinc-300 tracking-tight">
              The Haris Hustle
            </p>
            <p className="text-xs text-zinc-600 mt-0.5">AI Automation Engineer</p>
          </motion.div>

          {/* Center — social icons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-xl text-zinc-500 hover:text-zinc-200 transition-all duration-200 hover:bg-white/[0.06]"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <Icon />
              </a>
            ))}
          </motion.div>

          {/* Right — copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs text-zinc-600 text-center md:text-right"
          >
            &copy; 2026 &bull; Based in Pakistan &bull; Serving worldwide
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
