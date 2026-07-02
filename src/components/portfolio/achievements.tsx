"use client";

import { motion } from "framer-motion";
import { Award, Calendar, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

export function Achievements() {
  return (
    <SectionShell id="achievements" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements & certifications"
        description="Hackathon wins, research awards, and industry-recognized certifications that validate my continuous learning."
      />

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
        {/* Achievements */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5 flex items-center gap-2">
            <Award className="h-4 w-4 text-emerald-400" />
            Hackathons & Awards
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {achievements.map((a, idx) => (
              <motion.div
                key={a.title + a.date}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-amber-500/10 p-2 ring-1 ring-amber-500/20 flex-shrink-0">
                    <Award className="h-4 w-4 text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-zinc-100 leading-snug">
                      {a.title}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-400">{a.org}</p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                      <Calendar className="h-3 w-3" />
                      {a.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5 flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-emerald-400" />
            Certifications
          </h3>

          <div className="flex flex-col gap-3">
            {certifications.map((c, idx) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 flex items-center justify-between gap-3 group hover:border-emerald-500/40 transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-sm font-medium text-zinc-100 leading-snug">
                    {c.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-emerald-400 font-medium">
                    {c.issuer}
                  </p>
                </div>
                <BadgeCheck className="h-5 w-5 text-zinc-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
