import { createFileRoute } from "@tanstack/react-router";
import { ResumeViewer } from "@/components/resume-viewer";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Shubham Rawat" },
      { name: "description", content: "View and download Shubham Rawat's full stack developer profile and resume." },
      { property: "og:title", content: "Resume — Shubham Rawat" },
      { property: "og:description", content: "Experience, engineering impact, technologies, education, and contact details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumeViewer,
});