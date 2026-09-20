export const portfolio = {
  personal: {
    name: "Shubham Rawat",
    shortName: "SR",
    title: "Full-stack developer",
    email: "shubhamrawat.ofc@gmail.com",
    statement:
      "I build resilient product systems—from high-throughput processing pipelines to thoughtful, responsive interfaces.",
  },
  social: {
    github: "https://github.com/shubhamrawat090",
    linkedin: "https://www.linkedin.com/in/shubhamrawat090/",
    leetcode: "https://leetcode.com/u/6rud9e/",
  },
  experience: [
    {
      company: "Outscal",
      role: "Fullstack Developer",
      period: "Jul 2024 — Oct 2025",
      summary:
        "Re-architected job processing and delivery systems for throughput, reliability, and maintainability.",
      highlights: [
        "Scaled job processing from 20–30K jobs in two days to 55–60K jobs per day by redesigning the scraping architecture and replacing Selenium with Firecrawl.",
        "Separated extraction, AI enrichment, and job-monitoring into independently scalable processing pipelines.",
        "Built an asynchronous AWS SQS resume-processing pipeline that eliminated request blocking during upload spikes.",
        "Reduced job page response time for Indian users from about 500ms to under 100ms using regional S3 buckets, Next.js rewrites, and custom revalidation.",
        "Built reusable Strapi and JSON-LD infrastructure with automated indexing and scheduled AWS Lambda maintenance.",
      ],
      technologies: ["Next.js", "Node.js", "AWS S3", "AWS SQS", "AWS Lambda", "Firecrawl", "Strapi", "LLM Integration"],
    },
    {
      company: "SayaCare",
      role: "Angular Developer",
      period: "Aug 2022 — Jun 2024",
      summary:
        "Owned the internal staff portal end-to-end, translating operational needs into dependable workflows.",
      highlights: [
        "Served as the sole developer for the internal staff portal, including a Trello-inspired drag-and-drop ticketing system.",
        "Designed a WebSocket-driven, producer-consumer invoice printing system that replaced manual USB transfers and reduced a 30–60 minute process to near-real-time.",
      ],
      technologies: ["Angular", "TypeScript", "WebSockets"],
    },
    {
      company: "ESMSYS",
      role: "Frontend Intern",
      period: "Aug 2021 — Oct 2021",
      summary: "Built reusable Angular interface foundations connected to production APIs.",
      highlights: [
        "Developed reusable Angular components with REST APIs, data grids, and pagination while standardizing notification and feedback patterns.",
      ],
      technologies: ["Angular", "REST APIs"],
    },
  ],
  skills: {
    languages: ["JavaScript", "TypeScript", "SQL", "Java", "C++", "Python"],
    frameworks: ["React", "Angular", "Node.js", "Express.js", "Next.js", "Spring Boot", "Tailwind CSS"],
    tools: ["Git", "Postman", "Jenkins", "MongoDB", "Firecrawl", "WebSockets", "LLM Integration", "Docker", "Gemini AI API", "Langfuse"],
    platforms: ["AWS S3", "AWS SQS", "AWS Lambda", "Vercel", "Gemini CLI", "Claude Code"],
  },
  skillContext: {
    TypeScript: "Type-safe product interfaces and backend systems across React, Angular, and Node.js.",
    React: "Reusable interface architecture, custom hooks, and interactive product experiences.",
    Angular: "Production staff portals, reusable components, data grids, and business workflows.",
    "Node.js": "Asynchronous services, queue abstractions, and scalable processing pipelines.",
    "Next.js": "Page delivery, rewrites, revalidation, and full-stack product development.",
    "AWS SQS": "Asynchronous resume processing designed for reliability during upload spikes.",
    "AWS S3": "Regional page delivery that brought response times below 100ms for Indian users.",
    WebSockets: "Near-real-time invoice printing through producer-consumer queues.",
    Firecrawl: "High-throughput job extraction replacing Selenium-based scraping.",
    Docker: "Container tooling within the development workflow.",
    MongoDB: "Database tooling used across full-stack development.",
    "Tailwind CSS": "Responsive interface styling and design-system implementation.",
  } as Record<string, string>,
  projects: [
    {
      slug: "api-rate-limiter-lru-cache",
      name: "API Rate Limiter & LRU Cache Visualizer",
      period: "Jan 2026 — Mar 2026",
      description:
        "An interactive client-side system that makes request throttling and cache eviction behavior visible in real time.",
      solution:
        "Engineered a token bucket API rate limiter and O(1) LRU cache with visual request flow, refill cycles, MRU/LRU state, and cache eviction, organized through reusable custom hooks.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Git"],
      live: "https://client-side-api-rate-limiter-lru-ca.vercel.app/",
      github: "https://github.com/shubhamrawat090/Client_Side_API_Rate_Limiter_LRU_Cache",
    },
  ],
  education: {
    school: "JIMS Engineering Management Technical Campus",
    degree: "B.Tech in Computer Science",
    period: "Aug 2018 — Aug 2022",
    result: "CGPA 9.20",
    location: "Greater Noida",
  },
  certification: {
    name: "Software Developer — Product Development (Version 3.0)",
    issuer: "NASSCOM Certification",
    url: "https://drive.google.com/file/d/1hHv8nSDUmG73YWcLnMuxTZr7a_238DF4/view?usp=sharing",
  },
  achievements: [
    {
      title: "Open source contributor",
      detail: "7 pull requests during Hacktoberfest, including a merged contribution to 100xDevs.",
      url: "https://github.com/code100x/daily-code/pull/209",
    },
    {
      title: "Stylelint VSCode extension fix",
      detail: "Resolved a widely reported extension issue, improving linting reliability for the community.",
      url: "https://github.com/stylelint/vscode-stylelint/issues/397#issuecomment-2023194621",
    },
  ],
} as const;

export type Project = (typeof portfolio.projects)[number];