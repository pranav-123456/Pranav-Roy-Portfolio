"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Building2 } from "lucide-react";
import { experience, internship } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

export function Experience() {
  return (
    <SectionShell id="experience" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been making impact"
        description="Leadership, research, and hands-on engineering across AI clubs, academic teams, and industry."
      />

      {/* Internship highlight */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 p-6 sm:p-7 mb-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Current Internship
            </div>
            <h3 className="text-xl font-semibold text-zinc-50">
              {internship.role}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-emerald-400" />
                {internship.org}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                {internship.location}
              </span>
            </div>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-900/60 text-zinc-400 border border-zinc-700">
            {internship.period}
          </span>
        </div>
        <ul className="mt-4 space-y-2">
          {internship.points.map((p, i) => (
            <li key={i} className="text-zinc-300 leading-relaxed flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-[18px] sm:left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-zinc-700 to-transparent" />

        <div className="flex flex-col gap-8">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.role + exp.period}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* node */}
              <div className="absolute left-0 top-1 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-zinc-900 border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/10">
                <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400" />
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-50">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-emerald-400" />
                        {exp.org}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-md border ${
                      exp.current
                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/40"
                        : "bg-zinc-900/60 text-zinc-400 border-zinc-700"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.points.map((p, i) => (
                    <li
                      key={i}
                      className="text-zinc-300 leading-relaxed flex gap-2"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
