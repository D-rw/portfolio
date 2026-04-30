import type { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of projects built by D.RW — from public-facing platforms to internal operations systems.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
      {/* Page header */}
      <div className="mb-16 md:mb-20">
        <h1
          className="font-display font-extrabold leading-none tracking-tight text-fg"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.5rem, 10vw, 10rem)",
            letterSpacing: "-0.02em",
          }}
        >
          PROJECTS
        </h1>
        <p
          className="mt-5 text-base text-muted max-w-prose"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Two live systems built and maintained solo — one public-facing, one
          internal. Both in production.
        </p>
      </div>

      <ProjectsGrid projects={projects} />
    </div>
  );
}
