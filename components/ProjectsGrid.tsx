"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { LuLink2 } from "react-icons/lu";
import type { Project } from "@/lib/data";

type FilterCategory = "All" | Project["category"];

interface Props {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: Props) {
  const [active, setActive] = useState<FilterCategory>("All");
  const prefersReduced = useReducedMotion();

  const categories = Array.from(
    new Set(projects.map((p) => p.category))
  ) as Project["category"][];
  const FILTERS: FilterCategory[] = ["All", ...categories];

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter tabs */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-14"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className="relative px-4 text-sm transition-colors duration-200 cursor-pointer min-h-[44px] flex items-center"
            style={{
              fontFamily: "var(--font-body)",
              border: "1px solid",
              borderColor: active === f ? "var(--fg)" : "var(--border)",
              backgroundColor: active === f ? "var(--fg)" : "transparent",
            }}
          >
            <span style={{ color: active === f ? "var(--bg)" : "var(--muted)" }}>
              {f}
            </span>
          </button>
        ))}
      </div>

      {/* Project list */}
      <div
        aria-live="polite"
        aria-atomic="false"
        aria-label="Projects list"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -10, scale: prefersReduced ? 1 : 0.98 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.4,
                delay: prefersReduced ? 0 : Math.min(i * 0.06, 0.3),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <Link href={`/projects/${project.id}`} className="block py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  {/* Index */}
                  <span
                    className="font-display font-bold text-sm tabular-nums shrink-0 mt-1 text-muted group-hover:text-accent transition-colors duration-200"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.index}
                  </span>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div className="inline-flex items-center gap-2">
                        <h2
                          className="font-display font-bold leading-tight group-hover:underline underline-offset-4 decoration-fg/30 transition-colors duration-200"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                            letterSpacing: "-0.01em",
                            color: "var(--fg)",
                          }}
                        >
                          {project.title}
                        </h2>
                        {project.href && (
                          <LuLink2
                            className="shrink-0"
                            style={{ color: "var(--accent)", fontSize: "1rem" }}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className="text-xs px-2 py-0.5"
                          style={{
                            fontFamily: "var(--font-body)",
                            color: "var(--accent)",
                            border: "1px solid var(--accent)",
                          }}
                        >
                          {project.status}
                        </span>
                        <span
                          className="text-sm tabular-nums"
                          style={{
                            fontFamily: "var(--font-body)",
                            color: "var(--muted)",
                          }}
                        >
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <p
                      className="text-base leading-relaxed mb-5"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted)",
                        maxWidth: "65ch",
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Tags */}
                    <dl
                      className="flex flex-wrap gap-x-4 gap-y-1 pt-4 mt-1"
                      style={{ borderTop: "1px solid var(--border)" }}
                    >
                      <dt className="sr-only">Technologies</dt>
                      {project.tags.map((tag) => (
                        <dd
                          key={tag}
                          className="text-xs"
                          style={{
                            fontFamily: "var(--font-body)",
                            color: "var(--fg)",
                            opacity: 0.55,
                          }}
                        >
                          {tag}
                        </dd>
                      ))}
                    </dl>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div
            className="py-20 text-sm"
            style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
          >
            Nothing filed here yet.
          </div>
        )}

        <div style={{ borderTop: "1px solid var(--border)" }} />
      </div>
    </div>
  );
}
