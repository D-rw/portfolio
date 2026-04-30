"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-start justify-center px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
      {/* Ghost number */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-display font-bold leading-none select-none text-border/40"
        style={{ fontSize: "clamp(8rem, 30vw, 22rem)", letterSpacing: "-0.03em" }}
        aria-hidden="true"
      >
        404
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="-mt-4 md:-mt-8"
      >
        <h1 className="font-display font-bold uppercase text-fg text-3xl md:text-5xl leading-tight mb-4">
          Page not found
        </h1>
        <p className="text-muted text-base max-w-sm mb-10">
          Whatever you were looking for isn&apos;t here. It may have moved, or never existed.
        </p>

        <div className="flex flex-wrap gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent transition-colors duration-200 group"
          >
            Back home
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors duration-200 group"
          >
            View projects
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
