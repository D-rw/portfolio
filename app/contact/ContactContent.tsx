"use client";

import { motion, useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { makeFadeUp, makeScrollReveal, EASE_OUT, DUR } from "@/lib/motion";

const contactLinks = [
  {
    label: "Email",
    value: "candrewmallari@gmail.com",
    href: "mailto:candrewmallari@gmail.com",
    Icon: Mail,
    ariaLabel: "Send email to candrewmallari@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/carlo-andrew-mallari",
    href: "https://linkedin.com/in/carlo-andrew-mallari",
    Icon: FaLinkedin,
    ariaLabel: "LinkedIn profile — carlo-andrew-mallari (opens in new tab)",
  },
  {
    label: "GitHub",
    value: "github.com/d-rw",
    href: "https://github.com/d-rw",
    Icon: SiGithub,
    ariaLabel: "GitHub profile — d-rw (opens in new tab)",
  },
];

export default function ContactContent() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const fadeUp = makeFadeUp(prefersReducedMotion);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
      {/* Page header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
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
          LET&apos;S TALK
        </h1>
        <motion.p
          variants={fadeUp}
          custom={0.1}
          className="mt-5 text-base text-muted max-w-prose"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Available for full-time roles, consulting engagements, and project
          work. Based in Dubai — open to remote.
        </motion.p>
      </motion.div>

      {/* Contact links */}
      <ul className="list-none p-0 m-0">
        {contactLinks.map(({ label, value, href, Icon, ariaLabel }, i) => {
          const isExternal = href.startsWith("http");
          return (
            <motion.li
              key={label}
              initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : DUR.slow,
                delay: prefersReducedMotion ? 0 : 0.15 + i * 0.08,
                ease: EASE_OUT,
              }}
            >
              <a
                href={href}
                aria-label={ariaLabel}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-6 md:gap-10 py-7 md:py-8 transition-colors duration-200"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <Icon
                  size={20}
                  className="shrink-0 transition-colors duration-200"
                  style={{ color: "var(--muted)" }}
                  aria-hidden
                />

                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8">
                  <span
                    className="text-xs uppercase shrink-0 w-20"
                    style={{
                      fontFamily: "var(--font-display)",
                      letterSpacing: "0.12em",
                      color: "var(--muted)",
                    }}
                  >
                    {label}
                  </span>
                  <span
                    className="font-display font-bold group-hover:text-accent transition-colors duration-200"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.1rem, 2.5vw, 1.75rem)",
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {value}
                  </span>
                </div>

                <span
                  aria-hidden
                  className="shrink-0 text-muted transition-all duration-200 group-hover:text-accent group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>
      <div style={{ borderTop: "1px solid var(--border)" }} />

      {/* Availability note */}
      <motion.p
        {...makeScrollReveal(prefersReducedMotion, 0.1)}
        className="mt-14 text-sm text-muted"
        style={{ fontFamily: "var(--font-body)" }}
      >
        Typically respond within one business day. Best reached by email for
        project inquiries.
      </motion.p>
    </div>
  );
}
