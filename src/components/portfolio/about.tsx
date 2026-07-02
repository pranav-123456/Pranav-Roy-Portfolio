"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Rocket } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading, SectionShell } from "./section-heading";

const highlights = [
  {
    icon: GraduationCap,
    title: "B.Tech in AI & ML",
    desc: "Pursuing at Indore Institute of Science and Technology (CGPA 8.49/10), graduating in 2026.",
  },
  {
    icon: Target,
    title: "Specializations",
    desc: "Machine learning, NLP, computer vision, brain-computer interfaces, and LLM-powered applications.",
  },
  {
    icon: Rocket,
    title: "Currently",
    desc: "Trainee Software Engineer (AI) at Kadel Labs, building LLM-driven features and mentoring as President of the AI Club.",
  },
];

export function About() {
  return (
    <SectionShell id="about" className="bg-zinc-950">
      <SectionHeading
        eyebrow="About"
        title="Engineering practical AI systems"
        description="A snapshot of who I am and what I bring to the table."
      />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              {profile.summary}
            </p>
            <p className="mt-5 text-base text-zinc-400 leading-relaxed">
              My work sits at the intersection of research and shipping — from
              training RNN/LSTM models for brainwave classification, to
              deploying real-time RAG applications that scale to hundreds of
              teams, to building multi-agent systems that automate end-to-end
              recruitment workflows. I care deeply about making AI useful,
              reliable, and explainable in production.
            </p>
          </div>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 flex gap-4 items-start"
            >
              <div className="rounded-lg bg-emerald-500/10 p-2.5">
                <h.icon className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100">{h.title}</h3>
                <p className="mt-1 text-sm text-zinc-400 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
