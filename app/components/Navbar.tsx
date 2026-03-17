"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

type NavItem = { label: string; href: string };

const nav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ name }: { name: string }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <motion.div
          className="pointer-events-auto"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.21, 0.61, 0.35, 1] }}
        >
          <Link
            href="#top"
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            {name}
          </Link>
        </motion.div>

        <motion.nav
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm text-white backdrop-blur sm:flex"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.21, 0.61, 0.35, 1], delay: 0.05 }}
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 font-medium text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 font-semibold text-black transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            Let’s talk <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </motion.nav>
      </div>
    </header>
  );
}

