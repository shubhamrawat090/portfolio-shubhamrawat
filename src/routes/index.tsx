import { createFileRoute } from "@tanstack/react-router";
import { PortfolioHome } from "@/components/portfolio-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham Rawat — Full-stack Developer" },
      { name: "description", content: "Shubham Rawat is a full stack developer with 3+ years of experience building LLM-powered extraction, async processing, and scalable web systems." },
      { property: "og:title", content: "Shubham Rawat — Full-stack Developer" },
      { property: "og:description", content: "LLM systems, async processing, AWS infrastructure, and measurable performance outcomes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});
