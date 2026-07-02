"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Layers,
  ScanEye,
  Wrench,
  Users,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  BrainCircuit,
  Layers,
  ScanEye,
  Wrench,
  Users,
};

export function Skills() {
  return (
    <SectionShell id="skills" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Skills"
        title="Tools, frameworks & capabilities"
        description="A focused toolkit for building production-grade machine learning and AI applications, end to end."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {skills.map((group, idx) => {
          const Icon = iconMap[group.icon] ?? Code2;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -3 }}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 overflow-hidden"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-lg bg-emerald-500/10 p-2 ring-1 ring-emerald-500/20">
                  <Icon className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-zinc-100">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-800/60 text-zinc-300 border border-zinc-700/60 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
