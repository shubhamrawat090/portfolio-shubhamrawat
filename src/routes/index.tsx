import { createFileRoute } from "@tanstack/react-router";
import { PortfolioHome } from "@/components/portfolio-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham Rawat — Full-stack Developer" },
      { name: "description", content: "Portfolio of Shubham Rawat, a full-stack developer building scalable systems and thoughtful product interfaces." },
      { property: "og:title", content: "Shubham Rawat — Full-stack Developer" },
      { property: "og:description", content: "Scalable systems, thoughtful interfaces, and measurable product outcomes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});
