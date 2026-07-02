"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Trophy } from "lucide-react";
import { education } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

export function Education() {
  return (
    <SectionShell id="education" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Education"
        title="Academic journey"
        description="A consistent track record of academic excellence, currently capped by a B.Tech in Artificial Intelligence & Machine Learning."
      />

      <div className="relative">
        <div className="absolute left-[18px] sm:left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-zinc-700 to-transparent" />

        <div className="flex flex-col gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-12 sm:pl-16"
            >
              <div className="absolute left-0 top-1 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-zinc-900 border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/10">
                <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400" />
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-zinc-50">
                      {edu.degree}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
                      <span>{edu.org}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-400" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-900/60 text-zinc-400 border border-zinc-700">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-md">
                  <Trophy className="h-4 w-4" />
                  {edu.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
