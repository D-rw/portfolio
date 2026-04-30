import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import ProjectDetail from "./ProjectDetail";

export function generateStaticParams() {
  return projects
    .filter((p) => p.detail)
    .map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.title} — D.RW`,
    description: project.shortDesc,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project || !project.detail) notFound();

  const idx = projects.findIndex((p) => p.id === id);
  const next = projects[idx + 1] ?? projects[0];

  return <ProjectDetail project={project} next={next} />;
}
