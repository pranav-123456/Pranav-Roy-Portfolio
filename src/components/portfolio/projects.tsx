"use client";

import { motion } from "framer-motion";
import { FolderGit2, Calendar, ArrowUpRight, Award } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

export function Projects() {
  return (
    <SectionShell id="projects" className="bg-zinc-950">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="A selection of hands-on AI/ML projects spanning multi-agent systems, retrieval-augmented generation, and real-time computer vision."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {projects.map((p, idx) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden"
          >
            {/* top accent */}
            <div className="h-1 w-full bg-gradient-to-r from-emerald-400 to-teal-500 opacity-80 group-hover:opacity-100 transition-opacity" />

            <div className="p-6 flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-lg bg-emerald-500/10 p-2.5 ring-1 ring-emerald-500/20">
                  <FolderGit2 className="h-5 w-5 text-emerald-400" />
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                  <Award className="h-3 w-3" />
                  {p.highlight}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-emerald-300 transition-colors">
                {p.title}
              </h3>

              <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <Calendar className="h-3.5 w-3.5" />
                {p.period}
              </div>

              <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-grow">
                {p.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded bg-zinc-800/70 text-zinc-300 border border-zinc-700/60"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-xs text-zinc-500">
                  Built with modern AI stack
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
