"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/20">
              PR
            </span>
            <div>
              <div className="font-semibold text-zinc-100">Pranav Roy</div>
              <div className="text-xs text-zinc-500">
                AI & ML Engineer · Indore, India
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-2.5 rounded-lg text-zinc-400 hover:text-emerald-300 hover:bg-zinc-800/60 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg text-zinc-400 hover:text-emerald-300 hover:bg-zinc-800/60 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg text-zinc-400 hover:text-emerald-300 hover:bg-zinc-800/60 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Pranav Roy. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3 w-3 text-emerald-400 fill-emerald-400" />{" "}
            using Next.js, Tailwind & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
