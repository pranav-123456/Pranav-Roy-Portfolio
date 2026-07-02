"use client";

import { motion, Variants } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowDown,
  Sparkles,
  Brain,
  Cpu,
  Bot,
} from "lucide-react";
import { profile, stats } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900" />
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-12 gap-10 items-center"
        >
          {/* Left column: text */}
          <div className="lg:col-span-7">
            <motion.div variants={item}>
              <Badge
                variant="outline"
                className="mb-5 border-emerald-500/40 bg-emerald-500/5 text-emerald-300 hover:bg-emerald-500/10"
              >
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Open to opportunities
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.05]"
            >
              Hi, I&apos;m{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Pranav Roy
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 text-xl sm:text-2xl font-medium text-zinc-300"
            >
              {profile.title}{" "}
              <span className="text-zinc-500">·</span>{" "}
              <span className="text-zinc-400">AI Builder & Researcher</span>
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap gap-3"
            >
              <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
                <MapPin className="h-4 w-4 text-emerald-400" />
                {profile.location}
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
                <Mail className="h-4 w-4 text-emerald-400" />
                {profile.email}
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                size="lg"
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
              >
                <Sparkles className="h-4 w-4" />
                View my work
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-zinc-700 bg-zinc-900/40 text-zinc-200 hover:bg-zinc-800 hover:text-emerald-300"
              >
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-zinc-700 bg-zinc-900/40 text-zinc-200 hover:bg-zinc-800 hover:text-emerald-300"
              >
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right column: floating cards */}
          <motion.div
            variants={item}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <div className="relative h-[420px]">
              <FloatingCard
                className="absolute top-0 left-4 w-56"
                delay={0.3}
                icon={<Brain className="h-5 w-5 text-emerald-400" />}
                title="Brain-Computer Interface"
                subtitle="RNN · LSTM · PyTorch"
              />
              <FloatingCard
                className="absolute top-24 right-0 w-56"
                delay={0.5}
                icon={<Bot className="h-5 w-5 text-teal-400" />}
                title="Multi-Agent AI"
                subtitle="LangChain · LLaMA 3 · RAG"
              />
              <FloatingCard
                className="absolute bottom-12 left-0 w-56"
                delay={0.7}
                icon={<Cpu className="h-5 w-5 text-emerald-400" />}
                title="Computer Vision"
                subtitle="YOLOv11 · OpenCV · CNN"
              />
              <FloatingCard
                className="absolute bottom-0 right-8 w-56"
                delay={0.9}
                icon={<Sparkles className="h-5 w-5 text-teal-400" />}
                title="LLM Applications"
                subtitle="FastAPI · Streamlit · BERT"
              />

              {/* Center monogram */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 120 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-5xl font-bold text-zinc-950 shadow-2xl shadow-emerald-500/30"
              >
                PR
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 backdrop-blur p-5 text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-br from-emerald-300 to-teal-500 bg-clip-text text-transparent">
                {s.value}
                <span className="text-xl">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs sm:text-sm text-zinc-500 uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-14 flex justify-center"
        >
          <motion.button
            onClick={() =>
              document
                .querySelector("#about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-zinc-500 hover:text-emerald-300 transition-colors"
            aria-label="Scroll down"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="h-4 w-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
  delay,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -4, scale: 1.03 }}
      className={`${className} rounded-xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-md p-4 shadow-xl shadow-black/40`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-md bg-zinc-800/80 p-1.5">{icon}</div>
        <div>
          <div className="text-sm font-semibold text-zinc-100">{title}</div>
          <div className="text-xs text-zinc-500 mt-0.5">{subtitle}</div>
        </div>
      </div>
    </motion.div>
  );
}
