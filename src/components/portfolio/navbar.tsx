"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-zinc-950/70 border-b border-zinc-800/60"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("#hero")}
          className="flex items-center gap-2 group"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/20">
            PR
          </span>
          <span className="hidden sm:flex items-center gap-1.5 font-semibold text-zinc-100">
            Pranav Roy
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className="px-3 py-1.5 text-sm text-zinc-400 hover:text-emerald-300 transition-colors rounded-md hover:bg-zinc-800/40"
            >
              {item.label}
            </button>
          ))}
          <Button
            size="sm"
            onClick={() => handleNav("#contact")}
            className="ml-2 bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
          >
            Get in touch
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-zinc-300"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/60"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="px-3 py-2.5 text-left text-sm text-zinc-300 hover:text-emerald-300 hover:bg-zinc-800/40 rounded-md transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button
                size="sm"
                onClick={() => handleNav("#contact")}
                className="mt-2 bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
              >
                Get in touch
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
