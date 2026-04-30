"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/lib/data";
import { makeFadeUp, makeSlideReveal, makeFadeIn, makeScrollReveal, EASE_OUT, DUR } from "@/lib/motion";

export default function Home() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const fadeUp = makeFadeUp(prefersReducedMotion);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section
        className="flex flex-col justify-between px-6 md:px-10 lg:px-16 pt-16 md:pt-20 pb-10 md:pb-12"
        style={{ minHeight: "min(82vh, 700px)", maxWidth: "none" }}
      >
        {/* Main content — two column on desktop */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end pb-10 md:pb-14">
          {/* Name */}
          <div style={{ overflow: "hidden" }}>
            <motion.h1
              {...makeSlideReveal(prefersReducedMotion)}
              className="font-display font-extrabold leading-none tracking-tight text-fg"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(5rem, 18vw, 20rem)",
                letterSpacing: "-0.02em",
              }}
            >
              D.RW
            </motion.h1>
          </div>

          {/* Role + tagline — aligns to bottom of name on desktop */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.25}
            className="lg:pb-2 lg:text-right"
          >
            <p
              className="text-xl md:text-2xl text-fg font-semibold leading-snug"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Full-Stack Engineer
              <br />& Systems Builder
            </p>
            <p
              className="text-sm text-muted mt-3 max-w-xs lg:ml-auto"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Building systems that run operations and products that face the world
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.45}
          className="flex items-center justify-between pt-5"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span
            className="text-sm text-muted"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Dubai, UAE · Open to new work
          </span>
          <span className="text-sm text-muted" style={{ fontFamily: "var(--font-body)" }}>
            ↓
          </span>
        </motion.div>
      </section>

      {/* ─── Selected Work ────────────────────────────────────────── */}
      <section id="work" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            {...makeFadeIn(prefersReducedMotion)}
            className="flex items-center gap-4 mb-12"
          >
            <span
              className="text-xs tracking-widest uppercase text-muted"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.15em" }}
            >
              Selected Work
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: "var(--border)" }} />
            <span
              className="text-xs text-muted"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {projects.length} projects
            </span>
          </motion.div>
        </div>

        <div>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: prefersReducedMotion ? 0 : DUR.slow,
                delay: prefersReducedMotion ? 0 : i * 0.08,
                ease: EASE_OUT,
              }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group block"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-7 md:py-8">
                  <div className="flex items-start gap-5 md:gap-8">
                    {/* Index */}
                    <span
                      className="font-display font-bold text-sm text-muted group-hover:text-accent transition-colors duration-200 mt-1 shrink-0 tabular-nums"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {project.index}
                    </span>

                    {/* Title + desc */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-display font-bold text-2xl md:text-3xl lg:text-4xl text-fg leading-tight"
                        style={{
                          fontFamily: "var(--font-display)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-sm text-muted mt-1.5"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {project.shortDesc}
                      </p>
                    </div>

                    {/* Year + arrow */}
                    <div className="flex items-center gap-4 shrink-0 mt-1">
                      <span
                        className="text-sm text-muted hidden sm:block tabular-nums"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {project.year}
                      </span>
                      <span
                        className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-200"
                        aria-hidden
                      >
                        →
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4 ml-8.5 md:ml-11.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-muted"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {tag}
                        {project.tags.indexOf(tag) < project.tags.length - 1 && (
                          <span className="ml-2 opacity-40">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* View all */}
          <div style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6">
              <motion.div
                {...makeFadeIn(prefersReducedMotion)}
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors duration-200 group"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  View all projects
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Impact numbers ───────────────────────────────────────── */}
      <section
        className="py-20 md:py-28"
        style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--bg-subtle)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 md:gap-16">

            {/* Left — section label */}
            <motion.div
              {...makeFadeIn(prefersReducedMotion)}
              className="lg:pt-2"
            >
              <span
                className="text-xs uppercase"
                style={{
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.15em",
                  color: "var(--muted)",
                }}
              >
                By the numbers
              </span>
            </motion.div>

            {/* Right — stats */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {[
                { value: "2",    label: "In production",    note: "Systems shipped and running" },
                { value: "3",    label: "Divisions served",  note: "Across Vartur Hub" },
                { value: "1 yr", label: "To deliver both",   note: "From first line to live" },
                { value: "Solo", label: "End-to-end",        note: "Architecture to deployment" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : DUR.slow,
                    delay: prefersReducedMotion ? 0 : i * 0.07,
                    ease: EASE_OUT,
                  }}
                >
                  <p
                    className="font-display font-extrabold leading-none tabular-nums"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.75rem, 5vw, 5rem)",
                      letterSpacing: "-0.02em",
                      color: "var(--accent)",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs uppercase mt-3 mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      letterSpacing: "0.12em",
                      color: "var(--fg)",
                    }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-sm"
                    style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
                  >
                    {stat.note}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── Intro ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <motion.p
              {...makeScrollReveal(prefersReducedMotion)}
              className="text-2xl md:text-3xl leading-relaxed font-light"
              style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}
            >
              I manage enterprise IT infrastructure and build the products
              that run on top of it — from internal operations platforms
              to public-facing web systems.
            </motion.p>

            <motion.div
              {...makeScrollReveal(prefersReducedMotion, 0.1)}
              className="mt-8"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg transition-colors duration-200 group"
                style={{ fontFamily: "var(--font-body)" }}
              >
                More about me
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Contact CTA ──────────────────────────────────────────── */}
      <section className="py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            {...makeScrollReveal(prefersReducedMotion)}
          >
            <h2
              className="font-display font-extrabold leading-none tracking-tight text-fg"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 9vw, 9rem)",
                letterSpacing: "-0.02em",
              }}
            >
              LET&apos;S BUILD
              <br />
              SOMETHING.
            </h2>

            <div className="mt-8 md:mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 text-base font-medium text-muted hover:text-fg transition-colors duration-200 group"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Get in touch
                <span className="group-hover:translate-x-1 transition-transform duration-200 text-accent">
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
