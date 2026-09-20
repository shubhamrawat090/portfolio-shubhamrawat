import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/project-detail";
import { portfolio } from "@/data/portfolio";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = portfolio.projects.find((item) => item.slug === params.projectId);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} — Shubham Rawat` : "Project not found — Shubham Rawat" },
      { name: "description", content: loaderData?.description ?? "Project by Shubham Rawat." },
      { property: "og:title", content: loaderData ? `${loaderData.name} — Shubham Rawat` : "Project — Shubham Rawat" },
      { property: "og:description", content: loaderData?.description ?? "Project by Shubham Rawat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  return <ProjectDetail project={project} />;
}