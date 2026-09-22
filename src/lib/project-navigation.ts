import { portfolio, type Project } from "@/data/portfolio";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function projectRecency(project: Project) {
  const match = /([A-Za-z]{3,})\s+(\d{4})/.exec(project.date);
  const month = match?.[1];
  const year = match?.[2];
  if (!month || !year) return -1;
  const monthIndex = MONTHS.findIndex((entry) => month.startsWith(entry));
  return monthIndex < 0 ? -1 : Number(year) * 12 + monthIndex;
}

function byNewestFirst(a: Project, b: Project) {
  return projectRecency(b) - projectRecency(a);
}

/** Same order as the home page: featured (newest first), then additional (newest first). */
export function getOrderedProjects(): Project[] {
  const featured = portfolio.projects.filter((item) => item.featured).sort(byNewestFirst);
  const additional = portfolio.projects.filter((item) => !item.featured).sort(byNewestFirst);
  return [...featured, ...additional];
}

export function getAdjacentProjects(slug: string) {
  const ordered = getOrderedProjects();
  const index = ordered.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? ordered[index - 1]! : null,
    next: index < ordered.length - 1 ? ordered[index + 1]! : null,
  };
}
