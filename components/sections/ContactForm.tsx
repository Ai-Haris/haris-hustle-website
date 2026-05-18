"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

type Field = "name" | "email" | "message";
type FormState = Record<Field, string>;

function InputField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  multiline,
}: {
  label: string;
  name: Field;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  const sharedStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.03)",
    border: `1px solid ${focused ? "rgba(6,182,212,0.45)" : "rgba(255,255,255,0.07)"}`,
    boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.08)" : "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-xs font-medium text-zinc-400 tracking-wide">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...sharedProps}
          rows={5}
          className="w-full px-4 py-3 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 resize-none outline-none"
          style={sharedStyle}
        />
      ) : (
        <input
          {...sharedProps}
          type={type}
          className="w-full px-4 py-3 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 outline-none"
          style={sharedStyle}
        />
      )}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setError(null);

    const { error: dbError } = await supabase
      .from("contact_messages")
      .insert({ name: form.name, email: form.email, message: form.message });

    setLoading(false);
    if (dbError) {
      console.error("Supabase insert error:", dbError);
      setError(`Error: ${dbError.message}`);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(to right, transparent, rgba(6,182,212,0.2), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(6,182,212,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-widest uppercase text-cyan-500 mb-5"
            >
              Contact
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="text-headline text-zinc-50 mb-5"
            >
              Send a message
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-base text-zinc-400 leading-relaxed max-w-sm"
            >
              Have a project in mind or just want to explore what&apos;s possible?
              Drop me a message and I&apos;ll get back within 6 hours.
            </motion.p>

            {/* Info rows */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="mt-10 flex flex-col gap-4"
            >
              {[
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M1 4l7 5 7-5M2 3h12a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  label: "haris63133@gmail.com",
                },
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="7" r="3" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M8 1C4.686 1 2 3.686 2 7c0 4.5 6 9 6 9s6-4.5 6-9c0-3.314-2.686-6-6-6z" stroke="currentColor" strokeWidth="1.3"/>
                    </svg>
                  ),
                  label: "Based in Pakistan · Serving worldwide",
                },
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M8 4.5v3.5l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: "Avg response time: 6 hours",
                },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-cyan-500">{icon}</span>
                  <span className="text-sm text-zinc-400">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div
              className="rounded-3xl p-7 sm:p-8"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-5"
                  >
                    {/* Check circle */}
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{
                        background: "rgba(6,182,212,0.1)",
                        border: "1px solid rgba(6,182,212,0.25)",
                        boxShadow: "0 0 32px rgba(6,182,212,0.1)",
                      }}
                    >
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                        <path d="M6 14l6 6L22 8" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-zinc-50 mb-2">Message sent!</p>
                      <p className="text-sm text-zinc-400 max-w-xs">
                        Thanks {form.name.split(" ")[0]}. I&apos;ll be in touch within 6 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                      className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors mt-2 underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <InputField
                        label="Name"
                        name="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                      />
                      <InputField
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>
                    <InputField
                      label="Message"
                      name="message"
                      placeholder="Tell me about your project or workflow…"
                      value={form.message}
                      onChange={handleChange}
                      multiline
                    />

                    {error && (
                      <p className="text-xs text-red-400 -mt-1">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading || !form.name || !form.email || !form.message}
                      className="relative w-full py-3.5 rounded-xl font-semibold text-sm overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(6,182,212,0.95) 0%, rgba(8,145,178,0.95) 100%)",
                        color: "#09090b",
                        boxShadow:
                          "0 0 32px rgba(6,182,212,0.2), inset 0 1px 0 rgba(255,255,255,0.2)",
                      }}
                    >
                      {/* Shimmer */}
                      <span
                        className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                        }}
                        aria-hidden="true"
                      />
                      <span className="relative flex items-center justify-center gap-2">
                        {loading ? (
                          <>
                            <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="22" strokeDashoffset="8" strokeLinecap="round"/>
                            </svg>
                            Sending…
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
