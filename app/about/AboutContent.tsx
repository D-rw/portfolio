"use client";

import { motion, useReducedMotion } from "motion/react";
import { skills, experience, certifications } from "@/lib/data";
import { makeFadeUp, makeStagger } from "@/lib/motion";
import {
  SiNextdotjs, SiReact, SiTypescript, SiNodedotjs,
  SiPostgresql, SiSupabase, SiTailwindcss, SiShadcnui,
  SiDocker, SiGit, SiLinux, SiGnubash, SiGithub, SiVercel,
} from "react-icons/si";
import {
  LuCloud, LuServer, LuGlobe, LuLayers, LuDatabase,
  LuSmartphone, LuBoxes, LuZap, LuWrench,
} from "react-icons/lu";
import type { IconType } from "react-icons";

const skillIcons: Record<string, IconType> = {
  // Systems & Infrastructure
  "Docker":                    SiDocker,
  "Cloud Deployment":          LuCloud,
  "Server Administration":     LuServer,
  "GitHub":                    SiGithub,
  "Vercel Deployment":         SiVercel,
  // Full-Stack Development
  "Next.js":                   SiNextdotjs,
  "React":                     SiReact,
  "TypeScript":                SiTypescript,
  "Node.js":                   SiNodedotjs,
  "REST APIs":                 LuGlobe,
  "Server Components":         LuLayers,
  // Database & Architecture
  "Convex":                    LuDatabase,
  "PostgreSQL":                SiPostgresql,
  "Supabase":                  SiSupabase,
  "Schema Design":             LuDatabase,
  "Data Modeling":             LuDatabase,
  // Frontend & Design
  "Tailwind CSS":              SiTailwindcss,
  "Shadcn UI":                 SiShadcnui,
  "Responsive Design":         LuSmartphone,
  "Component Architecture":    LuBoxes,
  // Tooling & Automation
  "Git":                       SiGit,
  "Shell Scripting":           SiGnubash,
  "Linux Server Administration": SiLinux,
  "Process Automation":        LuZap,
  "Internal Tooling":          LuWrench,
};

export default function AboutContent() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = makeFadeUp(prefersReducedMotion ?? false);
  const stagger = makeStagger(prefersReducedMotion ?? false);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="mb-16 md:mb-24"
      >
        <h1
          className="font-display font-extrabold leading-none tracking-tight text-fg"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.5rem, 10vw, 10rem)",
            letterSpacing: "-0.02em",
          }}
        >
          ABOUT
        </h1>
      </motion.div>

      {/* Bio */}
      <section className="mb-20 md:mb-28" aria-labelledby="bio-heading">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <h2
              id="bio-heading"
              className="text-xs tracking-widest uppercase font-normal"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.15em",
                color: "var(--muted)",
              }}
            >
              Who I Am
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p
              className="text-xl md:text-2xl font-light leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-body)", color: "var(--fg)" }}
            >
              I&apos;m D.RW — a Systems Administrator and Full-Stack Engineer
              based in Dubai. I manage enterprise IT infrastructure and build
              the products that run on top of it.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--muted)",
                maxWidth: "65ch",
              }}
            >
              My background gives me a perspective that&apos;s harder to find:
              I understand both the systems that run the product and the product
              itself. Whether it&apos;s designing a backend with Convex,
              configuring a server, or building a user-facing interface — I
              approach it with the same attention to structure and reliability.
            </p>
            <p
              className="text-base leading-relaxed mt-4"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--muted)",
                maxWidth: "65ch",
              }}
            >
              I built Vartur Hub to solve internal operations challenges
              firsthand — a platform now serving fleet management, HR, and
              employee self-service across multiple divisions. And delivered the
              real estate platform end-to-end, from architecture to production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section
        className="py-16 md:py-20 mb-20 md:mb-28"
        style={{ borderTop: "1px solid var(--border)" }}
        aria-labelledby="skills-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <h2
              id="skills-heading"
              className="text-xs tracking-widest uppercase font-normal"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.15em",
                color: "var(--muted)",
              }}
            >
              Skills
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10"
          >
            {skills.map((group) => (
              <motion.div key={group.category} variants={fadeUp}>
                <h3
                  className="text-xs uppercase tracking-widest mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.12em",
                    color: "var(--accent)",
                  }}
                >
                  {group.category}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.items.map((item) => {
                    const Icon = skillIcons[item];
                    return (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm"
                        style={{
                          fontFamily: "var(--font-body)",
                          color: "var(--muted)",
                        }}
                      >
                        {Icon ? (
                          <Icon
                            size={13}
                            aria-hidden={true}
                            style={{ color: "var(--muted)", flexShrink: 0 }}
                          />
                        ) : (
                          <span
                            aria-hidden={true}
                            style={{ width: 13, display: "inline-block", flexShrink: 0 }}
                          />
                        )}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section
        style={{ borderTop: "1px solid var(--border)" }}
        className="pt-16 md:pt-20"
        aria-labelledby="experience-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <h2
              id="experience-heading"
              className="text-xs tracking-widest uppercase font-normal"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.15em",
                color: "var(--muted)",
              }}
            >
              Experience
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col relative"
          >
            {experience.map((item, i) => {
              const isFirst = i === 0;
              const isLast = i === experience.length - 1;
              const lineLeft = "7.5px";
              const dotCenterY = "10px";
              return (
                <motion.div
                  key={item.period}
                  variants={fadeUp}
                  className="relative flex gap-6 md:gap-8 pb-12 last:pb-0"
                >
                  <div
                    aria-hidden
                    className="absolute w-px"
                    style={{
                      backgroundColor: "var(--border)",
                      left: lineLeft,
                      top: isFirst ? dotCenterY : 0,
                      bottom: isLast ? `calc(100% - ${dotCenterY})` : 0,
                    }}
                  />

                  <div className="relative shrink-0 w-4 z-10">
                    <div
                      aria-hidden
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: "var(--accent)",
                        marginTop: "6px",
                        marginLeft: "4px",
                      }}
                    />
                  </div>

                  <div className="pb-2">
                    <span
                      className="text-xs uppercase tracking-widest"
                      style={{
                        fontFamily: "var(--font-display)",
                        letterSpacing: "0.12em",
                        color: "var(--muted)",
                      }}
                    >
                      {item.period}
                    </span>
                    <h3
                      className="font-display font-bold mt-2 mb-1"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                      }}
                    >
                      {item.role}
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted)",
                      }}
                    >
                      {item.company} · {item.location}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted)",
                        maxWidth: "60ch",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section
        style={{ borderTop: "1px solid var(--border)" }}
        className="pt-16 md:pt-20 mt-20 md:mt-28"
        aria-labelledby="certifications-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <h2
              id="certifications-heading"
              className="text-xs tracking-widest uppercase font-normal"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "0.15em",
                color: "var(--muted)",
              }}
            >
              Certifications
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col"
          >
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                variants={fadeUp}
                className="flex items-start justify-between gap-6 py-5"
                style={{
                  borderTop: i === 0 ? "none" : "1px solid var(--border)",
                }}
              >
                <div>
                  <p
                    className="font-display font-bold leading-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1rem, 2vw, 1.25rem)",
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {cert.name}
                  </p>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
                  >
                    {cert.issuer}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span
                    className="text-sm tabular-nums"
                    style={{ fontFamily: "var(--font-body)", color: "var(--muted)" }}
                  >
                    {cert.year}
                  </span>
                  {cert.href && (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs hover:text-fg transition-colors duration-200"
                      style={{ fontFamily: "var(--font-body)", color: "var(--accent)" }}
                      aria-label={`Verify ${cert.name} credential`}
                    >
                      Verify →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
