"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (value: string, key: string) => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  const contactCards = [
    {
      key: "email",
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      key: "phone",
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    },
    {
      key: "location",
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`,
    },
  ];

  return (
    <SectionShell id="contact" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to internships, research collaborations, and full-time opportunities in AI, ML, and LLM application development."
      />

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Contact cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {contactCards.map((c, idx) => (
            <motion.a
              key={c.key}
              href={c.href}
              target={c.key === "location" ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -2 }}
              className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="rounded-lg bg-emerald-500/10 p-3 ring-1 ring-emerald-500/20">
                <c.icon className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs uppercase tracking-wider text-zinc-500">
                  {c.label}
                </div>
                <div className="mt-0.5 text-sm sm:text-base font-medium text-zinc-100 truncate">
                  {c.value}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  copy(c.value, c.key);
                }}
                className="p-2 rounded-md text-zinc-500 hover:text-emerald-300 hover:bg-zinc-800/60 transition-colors"
                aria-label="Copy"
              >
                {copied === c.key ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
              <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
            </motion.a>
          ))}
        </div>

        {/* Social CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 p-7 flex flex-col"
        >
          <h3 className="text-xl font-semibold text-zinc-50">
            Find me online
          </h3>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            I share my projects, code, and AI experiments across these
            platforms. Feel free to reach out — I respond to most messages
            within a day.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              asChild
              size="lg"
              className="bg-zinc-100 text-zinc-900 hover:bg-white"
            >
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                GitHub — Code-with-pranav
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-zinc-700 bg-zinc-900/40 text-zinc-200 hover:bg-zinc-800 hover:text-emerald-300"
            >
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4" />
                LinkedIn — roypranav
              </a>
            </Button>
          </div>

          <div className="mt-auto pt-6 mt-6 border-t border-zinc-800/80">
            <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Available for new opportunities
            </div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
