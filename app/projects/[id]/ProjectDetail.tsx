"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";
import { makeFadeUp, EASE_OUT, DUR } from "@/lib/motion";

interface Props {
  project: Project;
  next: Project;
}

export default function ProjectDetail({ project, next }: Props) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const fade = makeFadeUp(prefersReducedMotion);
  const { detail } = project;

  if (!detail) return null;

  return (
    <main className="pt-32 pb-32 px-6 max-w-5xl mx-auto">
      {/* Back link */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="show"
        custom={0}
        className="mb-16"
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors duration-200"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <ArrowLeft size={14} aria-hidden />
          All projects
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="show"
        custom={1}
        className="mb-20"
      >
        <h1
          className="font-display font-bold leading-none uppercase text-fg mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            letterSpacing: "-0.02em",
          }}
        >
          {project.title}
        </h1>

        <div
          className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm py-4"
          style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
        >
          <span style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}>
            <span style={{ color: "var(--muted)", marginRight: "0.5rem" }}>Year</span>
            {project.year}
          </span>
          <span style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}>
            <span style={{ color: "var(--muted)", marginRight: "0.5rem" }}>Category</span>
            {project.category}
          </span>
          <span style={{ fontFamily: "var(--font-body)" }}>
            <span style={{ color: "var(--muted)", marginRight: "0.5rem" }}>Status</span>
            <span style={{ color: "var(--accent)", fontWeight: 500 }}>{project.status}</span>
          </span>
          <div className="flex flex-wrap gap-2 ml-auto">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {detail.externalHref && (
          <div className="mt-5">
            <a
              href={detail.externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity duration-200"
              style={{ fontFamily: "var(--font-body)", color: "var(--accent)" }}
            >
              Visit live site
              <ExternalLink size={13} aria-hidden />
            </a>
          </div>
        )}
      </motion.div>

      {/* Body */}
      <div className="space-y-24">
        {/* Overview */}
        <motion.section
          initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
          aria-labelledby="section-overview"
        >
          <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10">
            <h2
              id="section-overview"
              className="font-display text-sm font-semibold uppercase pt-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.12em",
                color: "var(--fg)",
              }}
            >
              Overview
            </h2>
            <p
              className="text-xl leading-relaxed"
              style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}
            >
              {detail.overview}
            </p>
          </div>
        </motion.section>

        {/* Problem */}
        <motion.section
          initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
          aria-labelledby="section-problem"
        >
          <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10">
            <h2
              id="section-problem"
              className="font-display text-sm font-semibold uppercase pt-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.12em",
                color: "var(--fg)",
              }}
            >
              The Problem
            </h2>
            <p
              className="text-lg leading-relaxed"
              style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
            >
              {detail.problem}
            </p>
          </div>
        </motion.section>

        {/* What was built */}
        <motion.section
          initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
          aria-labelledby="section-solution"
        >
          <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10">
            <h2
              id="section-solution"
              className="font-display text-sm font-semibold uppercase pt-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.12em",
                color: "var(--fg)",
              }}
            >
              What was built
            </h2>
            <ol className="space-y-5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {detail.solution.map((item, i) => (
                <li key={i} className="flex gap-5 items-start">
                  <span
                    className="font-display font-bold tabular-nums shrink-0 mt-0.5"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      minWidth: "1.5rem",
                    }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="text-base leading-relaxed"
                    style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </motion.section>

        {/* Tech decisions */}
        {detail.techRationale && detail.techRationale.length > 0 && (
          <motion.section
            initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
            aria-labelledby="section-tech"
          >
            <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10">
              <h2
                id="section-tech"
                className="font-display text-sm font-semibold uppercase pt-1"
                style={{
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.12em",
                  color: "var(--fg)",
                }}
              >
                Tech decisions
              </h2>
              <div className="space-y-8">
                {detail.techRationale.map(({ tech, reason }) => (
                  <div key={tech} style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
                    <p
                      className="font-display font-bold mb-2"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--fg)",
                        fontSize: "1.1rem",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {tech}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
                    >
                      {reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Outcome */}
        <motion.section
          initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
          aria-labelledby="section-outcome"
          style={{ borderTop: "1px solid var(--border)", paddingTop: "4rem" }}
        >
          <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10">
            <h2
              id="section-outcome"
              className="font-display text-sm font-semibold uppercase pt-1"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.12em",
                color: "var(--fg)",
              }}
            >
              Outcome
            </h2>
            <p
              className="text-xl leading-relaxed"
              style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}
            >
              {detail.outcome}
            </p>
          </div>
        </motion.section>
      </div>

      {/* Next project */}
      <motion.div
        initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: prefersReducedMotion ? 0 : DUR.slow, ease: EASE_OUT }}
        className="mt-32 pt-10"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <p
          className="text-xs uppercase tracking-widest mb-4 font-display font-semibold"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "0.12em",
            color: "var(--muted)",
          }}
        >
          Next project
        </p>
        <Link
          href={`/projects/${next.id}`}
          className="group flex items-end justify-between gap-4"
        >
          <div>
            <p
              className="text-sm mb-1"
              style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
            >
              {next.index}
            </p>
            <h3
              className="font-display font-bold uppercase leading-none group-hover:text-accent transition-colors duration-200"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 4rem)",
                letterSpacing: "-0.02em",
                color: "var(--fg)",
              }}
            >
              {next.title}
            </h3>
          </div>
          <ArrowUpRight
            size={32}
            className="mb-2 shrink-0 transition-colors duration-200 group-hover:text-accent"
            style={{ color: "var(--muted)" }}
            aria-hidden
          />
        </Link>
      </motion.div>
    </main>
  );
}
