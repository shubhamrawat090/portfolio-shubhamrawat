import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Code2, Download, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { ProjectPreview } from "@/components/project-preview";
import { GithubIcon, LinkedinIcon } from "./ui/icons";
const RESUME_DRIVE_DOWNLOAD =
  "https://drive.google.com/uc?export=download&id=10iwO9cF1RBOQDaQKkQ-V8SEncJxTpQCG";

const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.4 } };

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="mb-9 flex items-center gap-4 font-mono text-[11px] uppercase text-muted-foreground"><span className="text-primary">{number}</span><span>{children}</span><span className="h-px flex-1 bg-border" /></div>;
}

function Loader() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || sessionStorage.getItem("portfolio-seen")) return;
    setShow(true);
    const started = performance.now();
    const tick = () => {
      const next = Math.min(100, Math.round(((performance.now() - started) / 450) * 100));
      setCount(next);
      if (next < 100) requestAnimationFrame(tick);
      else window.setTimeout(() => { sessionStorage.setItem("portfolio-seen", "1"); setShow(false); }, 100);
    };
    requestAnimationFrame(tick);
  }, [reduce]);
  return <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-foreground text-background" initial={false} animate={{ y: show ? 0 : "-100%" }} transition={{ duration: 0.3 }} aria-hidden={!show}><div className="w-[min(82vw,420px)]"><div className="mb-4 flex justify-between font-mono text-xs"><span>SHUBHAM RAWAT</span><span>{String(count).padStart(3, "0")}%</span></div><div className="h-px bg-background/25"><div className="h-full bg-primary" style={{ width: `${count}%` }} /></div></div></motion.div>;
}

function Hero() {
  return <section id="home" className="relative overflow-hidden px-5 pb-12 pt-24 md:px-10 md:pb-16 md:pt-32">
    <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-40" />
    <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase text-muted-foreground md:mb-6 md:text-[11px]"><span className="inline-flex items-center gap-2 text-foreground"><span className="size-2 rounded-full bg-primary" />{portfolio.personal.availability}</span><span>{portfolio.personal.location}</span></div>
        <h1 className="text-[clamp(3.1rem,8vw,7.5rem)] font-semibold leading-[0.88]">Shubham<br /><span className="text-muted-foreground">Rawat.</span></h1>
        <p className="mt-5 text-xl font-medium md:mt-7 md:text-2xl">{portfolio.personal.title}</p>
        <p className="mt-2 font-mono text-sm text-primary">{portfolio.personal.experience}</p>
      </div>
      <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <p className="max-w-xl text-base leading-relaxed md:text-xl">{portfolio.personal.statement}</p>
        <div className="mt-4 flex flex-wrap gap-2 md:mt-6">{portfolio.focus.map((item) => <span key={item} className="border border-border bg-background/70 px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground md:px-2.5 md:py-1.5 md:text-[10px]">{item}</span>)}</div>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-7"><Button asChild><Link to="/resume" data-cursor="link">View resume <ArrowUpRight /></Link></Button><Button asChild variant="outline"><a href={`mailto:${portfolio.personal.email}`}><Mail /> Contact me</a></Button></div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 font-mono text-xs text-muted-foreground md:mt-6">
          <a
            href={portfolio.social.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="open"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            GitHub ↗
          </a>

          <a
            href={portfolio.social.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="open"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-3.5" />
            LinkedIn ↗
          </a>

          <a
            href={portfolio.social.leetcode}
            target="_blank"
            rel="noreferrer"
            data-cursor="open"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Code2 className="size-3.5" />
            LeetCode ↗
          </a>
        </div>

      </div>
    </div>
    <div className="relative mx-auto mt-12 grid max-w-[1440px] grid-cols-2 gap-px border border-border bg-border md:grid-cols-3 lg:grid-cols-6">{portfolio.core.slice(0, 6).map((item, index) => <div key={item} className="bg-background p-4 font-mono text-xs uppercase"><span className="mr-3 text-primary">0{index + 1}</span>{item}</div>)}</div>
  </section>;
}

function Impact() {
  return <section id="impact" className="section-pad bg-foreground text-background"><div className="content-wrap"><SectionLabel number="01">Selected engineering impact</SectionLabel><div className="grid gap-px bg-background/20 sm:grid-cols-2 xl:grid-cols-4">{portfolio.impact.map((metric) => <motion.article {...reveal} key={metric.value} className="impact-card"><strong>{metric.value}</strong><span className="text-sm text-background/80">{metric.label}</span><p>{metric.context}</p></motion.article>)}</div></div></section>;
}

function ExperienceItem({ item, index, defaultOpen }: { item: (typeof portfolio.experience)[number]["work"][number]; index: number; defaultOpen: boolean }) {
  return <details className="experience-item group" open={defaultOpen}><summary><span className="font-mono text-[10px] text-primary">{String(index + 1).padStart(2, "0")}</span><span><strong>{item.impact}</strong><small>{item.title}</small></span><span aria-hidden="true" className="ml-auto">+</span></summary><div className="experience-detail"><p>{item.detail}</p><div>{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div></details>;
}

function Experience() {
  return <section id="experience" className="section-pad"><div className="content-wrap"><SectionLabel number="02">Experience / What I built</SectionLabel><div className="space-y-20">{portfolio.experience.map((job, jobIndex) => <motion.article {...reveal} key={job.company} className={jobIndex === 2 ? "opacity-90" : ""}><header className="grid gap-4 border-t border-border py-7 md:grid-cols-[0.8fr_1fr_1.1fr]"><div><span className="font-mono text-[11px] text-primary">0{jobIndex + 1}</span><h2 className="mt-2 text-3xl font-medium">{job.company}</h2></div><div><p className="text-lg font-medium">{job.role}</p><p className="mt-1 font-mono text-xs text-muted-foreground">{job.period}</p></div><div><p className="text-muted-foreground">{job.summary}</p><p className="mt-3 flex items-center gap-2 font-mono text-xs text-muted-foreground"><MapPin className="size-3.5" />{job.location}</p></div></header><div className="lg:hidden">{job.work.map((item, index) => <ExperienceItem key={item.title} item={item} index={index} defaultOpen={jobIndex === 0 && index < 2} />)}</div><div className="hidden items-start lg:grid lg:grid-cols-2">{[0, 1].map((column) => <div key={column} className={column === 1 ? "border-l border-border" : ""}>{job.work.map((item, index) => index % 2 === column ? <ExperienceItem key={item.title} item={item} index={index} defaultOpen={jobIndex === 0 && index < 2} /> : null)}</div>)}</div></motion.article>)}</div><RecruiterCta /></div></section>;
}

function RecruiterCta() {
  return <div className="mt-20 flex flex-col gap-6 border-y border-border py-8 md:flex-row md:items-center md:justify-between"><div><span className="font-mono text-xs uppercase text-primary">Available for opportunities</span><p className="mt-2 text-2xl font-medium">Want the complete resume or a direct conversation?</p></div><div className="flex flex-wrap gap-3"><Button asChild variant="outline"><a href={RESUME_DRIVE_DOWNLOAD} target="_blank" rel="noreferrer"><Download /> Download resume</a></Button><Button asChild><a href={`mailto:${portfolio.personal.email}`}><Mail /> Contact me</a></Button></div></div>;
}

function ProjectLinks({ project, size }: { project: (typeof portfolio.projects)[number]; size?: "sm" }) {
  const links = project.links as { github?: string; live?: string; linkedin?: string };
  return <div className={`flex flex-wrap gap-2 ${size === "sm" ? "mt-5" : "mt-7"}`}>
    <Button asChild size={size === "sm" ? "sm" : "default"}><Link to="/projects/$projectId" params={{ projectId: project.slug }} data-cursor="view" aria-label={`View details for ${project.name}`}>View details <ArrowRight /></Link></Button>
    {links.github && <Button asChild size={size === "sm" ? "sm" : "default"} variant="outline"><a href={links.github} target="_blank" rel="noreferrer" data-cursor="open" aria-label={`${project.name} source code on GitHub`}><GithubIcon /> GitHub</a></Button>}
    {links.live && <Button asChild size={size === "sm" ? "sm" : "default"} variant="ghost"><a href={links.live} target="_blank" rel="noreferrer" data-cursor="open" aria-label={`${project.name} live demo`}>Live demo <ArrowUpRight /></a></Button>}
  </div>;
}

function FeaturedProject({ project, index }: { project: (typeof portfolio.projects)[number]; index: number }) {
  const flip = index % 2 === 1;
  return <motion.article {...reveal} className="grid items-center gap-8 border-t border-border pt-10 lg:grid-cols-[0.95fr_1.05fr]">
    <Link to="/projects/$projectId" params={{ projectId: project.slug }} data-cursor="view" aria-label={`View details for ${project.name}`} className={flip ? "lg:order-2" : ""}><ProjectPreview slug={project.slug} kind={project.visual} alt={`Preview of ${project.name}`} /></Link>
    <div className={flip ? "lg:order-1" : ""}>
      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase text-muted-foreground"><span className="text-primary">0{index + 1}</span>{project.date ? <span>{project.date}</span> : null}</div>
      <h3 className="mt-3 text-3xl font-medium leading-tight md:text-5xl">{project.name}</h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{project.description}</p>
      <p className="mt-4 border-l-2 border-primary pl-4 text-sm leading-relaxed">{project.engineeringDetail}</p>
      <div className="mt-5 flex flex-wrap gap-2">{project.technologies.slice(0, 6).map((tech) => <span key={tech} className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase text-muted-foreground">{tech}</span>)}</div>
      <ProjectLinks project={project} />
    </div>
  </motion.article>;
}

function AdditionalProject({ project }: { project: (typeof portfolio.projects)[number] }) {
  return <article className="border border-border bg-background/60 p-6 transition-colors duration-200 hover:border-primary/60">
    {project.date ? <p className="font-mono text-[10px] uppercase text-muted-foreground">{project.date}</p> : null}
    <h4 className="mt-2 text-xl font-medium">{project.name}</h4>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
    <p className="mt-3 text-xs leading-relaxed text-foreground/80">{project.engineeringDetail}</p>
    <div className="mt-4 flex flex-wrap gap-2">{project.technologies.slice(0, 4).map((tech) => <span key={tech} className="border border-border px-2 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">{tech}</span>)}</div>
    <ProjectLinks project={project} size="sm" />
  </article>;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function projectRecency(project: (typeof portfolio.projects)[number]) {
  const match = /([A-Za-z]{3,})\s+(\d{4})/.exec(project.date);
  const month = match?.[1];
  const year = match?.[2];
  if (!month || !year) return -1;
  const monthIndex = MONTHS.findIndex((entry) => month.startsWith(entry));
  return monthIndex < 0 ? -1 : Number(year) * 12 + monthIndex;
}
function byNewestFirst(a: (typeof portfolio.projects)[number], b: (typeof portfolio.projects)[number]) {
  return projectRecency(b) - projectRecency(a);
}

function Projects() {
  const featured = portfolio.projects.filter((item) => item.featured).sort(byNewestFirst);
  const additional = portfolio.projects.filter((item) => !item.featured).sort(byNewestFirst);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? additional : additional.slice(0, 4);
  return <section id="projects" className="section-pad bg-secondary/35"><div className="content-wrap">
    <SectionLabel number="03">Projects</SectionLabel>
    <p className="mb-12 max-w-2xl text-lg text-muted-foreground">Selected projects exploring AI, full-stack systems, developer tools, and interactive problem solving.</p>
    <div className="space-y-14">{featured.map((project, index) => <FeaturedProject key={project.slug} project={project} index={index} />)}</div>
    <h3 className="mb-6 mt-20 font-mono text-[11px] uppercase text-muted-foreground">Additional projects</h3>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visible.map((project) => <AdditionalProject key={project.slug} project={project} />)}</div>
    {additional.length > 4 && <div className="mt-8"><Button variant="outline" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll}>{showAll ? "Show fewer projects" : `View all projects (${additional.length})`}</Button></div>}
    <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
      <p className="text-xl font-medium">Want to see more?</p>
      <Button asChild variant="outline"><a href={portfolio.social.github} target="_blank" rel="noreferrer" data-cursor="open"><GithubIcon /> View GitHub</a></Button>
    </div>
  </div></section>;
}

function Skills() {
  const skills = useMemo(() => portfolio.skillGroups.flatMap((group) => group.skills), []);
  const [active, setActive] = useState<string>(skills[0] ?? "React");
  return <section id="skills" className="section-pad"><div className="content-wrap"><SectionLabel number="04">Technical repertoire</SectionLabel><div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]"><div className="space-y-8">{portfolio.skillGroups.map((group) => <div key={group.name}><h3 className="mb-3 font-mono text-[11px] uppercase text-muted-foreground">{group.name}</h3><div className="flex flex-wrap gap-2">{group.skills.map((skill) => <Button key={skill} variant={active === skill ? "default" : "outline"} onMouseEnter={() => setActive(skill)} onFocus={() => setActive(skill)} onClick={() => setActive(skill)} className="skill-key" aria-pressed={active === skill}>{skill}</Button>)}</div></div>)}</div><motion.aside {...reveal} className="border-l border-border pl-7 lg:sticky lg:top-28 lg:self-start"><span className="font-mono text-xs text-primary">SELECTED SKILL</span><h3 className="mt-7 text-4xl font-medium">{active}</h3><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{portfolio.skillContext[active]}</p></motion.aside></div></div></section>;
}

function About() {
  return <section id="about" className="section-pad bg-foreground text-background"><div className="content-wrap"><SectionLabel number="05">About</SectionLabel><motion.div {...reveal} className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"><div className="font-mono text-xs uppercase text-background/55"><p>{portfolio.personal.location}</p><p className="mt-3">{portfolio.personal.experience}</p><p className="mt-3 text-primary">{portfolio.personal.availability}</p></div><div><h2 className="max-w-5xl text-4xl font-medium leading-tight md:text-6xl">Scalable systems and intelligent automation, built around <span className="text-background/55">practical engineering problems.</span></h2><div className="mt-9 grid gap-6 text-background/65 sm:grid-cols-2"><p>My work spans LLM-powered extraction, distributed processing, real-time internal tools, and high-performance web delivery.</p><p>I enjoy learning tools when they help solve meaningful problems, especially where software engineering meets scale, data, and intelligent automation.</p></div></div></motion.div></div></section>;
}

function Credentials() {
  return <section className="section-pad"><div className="content-wrap"><div className="grid gap-16 lg:grid-cols-2"><div><SectionLabel number="06">Education</SectionLabel>{portfolio.education.map((item, index) => <div key={`${item.school}-${item.period}`} className="border-t border-border py-5 first:border-t-0 first:pt-0"><h3 className={index === 0 ? "text-2xl font-medium" : "text-lg font-medium"}>{item.school}</h3><p className="mt-2 text-muted-foreground">{item.degree}</p><p className="mt-2 flex flex-wrap items-center gap-3 font-mono text-xs"><span>{item.period}</span>{"gpa" in item && item.gpa ? <span className="text-primary">{item.gpa}</span> : null}</p></div>)}</div><div><SectionLabel number="07">Certification & Profiles</SectionLabel><h3 className="text-2xl font-medium">{portfolio.certification.name}</h3><div className="mt-14 border-t border-border pt-8"><span className="font-mono text-xs text-primary">GITHUB</span><GitHubStats /></div><a href={portfolio.social.leetcode} target="_blank" rel="noreferrer" className="mt-8 flex items-end justify-between gap-5 border-t border-border pt-8" data-cursor="open"><div><span className="font-mono text-xs text-primary">LEETCODE</span><p className="mt-5 text-3xl font-medium">View coding profile</p><p className="mt-2 text-muted-foreground">leetcode.com/u/6rud9e</p></div><ArrowUpRight /></a></div></div></div></section>;
}

function GitHubStats() {
  const [stats, setStats] = useState<{ repos: number; followers: number } | null>(null);
  useEffect(() => { fetch("https://api.github.com/users/shubhamrawat090").then((response) => response.ok ? response.json() : Promise.reject()).then((data: { public_repos: number; followers: number }) => setStats({ repos: data.public_repos, followers: data.followers })).catch(() => setStats(null)); }, []);
  return <a href={portfolio.social.github} target="_blank" rel="noreferrer" className="mt-5 flex items-end justify-between gap-5" data-cursor="open"><div><p className="text-3xl font-medium">{stats ? `${stats.repos} public repositories` : "View GitHub profile"}</p>{stats && <p className="mt-2 text-muted-foreground">{stats.followers} followers</p>}</div><ArrowUpRight /></a>;
}

function Contact() {
  return <section id="contact" className="section-pad border-t border-border"><div className="content-wrap"><SectionLabel number="08">Contact</SectionLabel><motion.div {...reveal}><span className="font-mono text-xs uppercase text-primary">{portfolio.personal.availability}</span><h2 className="mt-6 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.94]">Let’s solve something <span className="text-muted-foreground">worth scaling.</span></h2><div className="mt-10 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-4"><a href={`mailto:${portfolio.personal.email}`} className="contact-link"><Mail /><span>Email</span><strong>{portfolio.personal.email}</strong></a><a href={portfolio.social.leetcode} target="_blank" rel="noreferrer" className="contact-link" data-cursor="open"><Code2 /><span>LeetCode</span><strong>6rud9e</strong></a><a href={portfolio.social.linkedin} target="_blank" rel="noreferrer" className="contact-link" data-cursor="open"><LinkedinIcon /><span>LinkedIn</span><strong>shubhamrawat090</strong></a><Link to="/resume" className="contact-link"><Download /><span>Resume</span><strong>View or download</strong></Link></div></motion.div></div></section>;
}

function Footer() {
  const links = [["Email", `mailto:${portfolio.personal.email}`], ["LinkedIn", portfolio.social.linkedin], ["GitHub", portfolio.social.github], ["LeetCode", portfolio.social.leetcode], ["X", portfolio.social.twitter], ["Website", portfolio.social.website]] as const;
  return <footer className="border-t border-border px-5 py-8 pb-24 md:px-10 md:pb-8"><div className="mx-auto flex max-w-[1440px] flex-col gap-6 font-mono text-[10px] uppercase text-muted-foreground lg:flex-row lg:items-center lg:justify-between"><div><span className="text-foreground">{portfolio.personal.name}</span><span className="ml-3">© 2026</span></div><div className="flex flex-wrap gap-x-5 gap-y-3">{links.map(([label, href]) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{label}</a>)}<Link to="/resume">Resume</Link><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-foreground">Back to top ↑</button></div></div></footer>;
}

export function PortfolioHome() { return <><Loader /><main><Hero /><Impact /><Experience /><Projects /><Skills /><About /><Credentials /><Contact /></main><Footer /></>; }