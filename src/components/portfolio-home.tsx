import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.65 } };

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase text-muted-foreground"><span className="text-primary">{number}</span><span>{children}</span><span className="h-px flex-1 bg-border" /></div>;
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
      const next = Math.min(100, Math.round(((performance.now() - started) / 1050) * 100));
      setCount(next);
      if (next < 100) requestAnimationFrame(tick);
      else window.setTimeout(() => { sessionStorage.setItem("portfolio-seen", "1"); setShow(false); }, 280);
    };
    requestAnimationFrame(tick);
  }, [reduce]);
  return <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-foreground text-background" initial={false} animate={{ y: show ? 0 : "-100%" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} aria-hidden={!show}><div className="w-[min(82vw,460px)]"><div className="mb-4 flex justify-between font-mono text-xs"><span>INITIALIZING</span><span>{String(count).padStart(3, "0")}%</span></div><div className="h-px bg-background/25"><div className="h-full bg-primary transition-[width]" style={{ width: `${count}%` }} /></div></div></motion.div>;
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[min(900px,100svh)] flex-col justify-end overflow-hidden px-5 pb-12 pt-28 md:px-10 md:pb-16">
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto w-full max-w-[1440px]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase text-muted-foreground"><span className="size-2 animate-pulse rounded-full bg-primary" />Product-minded engineer</motion.div>
        <div className="overflow-hidden"><motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} className="max-w-6xl text-[clamp(3.3rem,9.6vw,9rem)] font-semibold leading-[0.86]">Shubham<br /><span className="text-muted-foreground">Rawat.</span></motion.h1></div>
        <div className="mt-10 grid gap-8 border-t border-border pt-6 md:grid-cols-[1fr_1.25fr] md:items-end">
          <div className="font-mono text-xs uppercase text-muted-foreground"><span className="text-foreground">Full-stack developer</span><br />React · Angular · Node.js</div>
          <div>
            <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{portfolio.personal.statement}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#projects" data-cursor="link">View projects <ArrowDown /></a></Button>
              <Button asChild size="lg" variant="outline"><Link to="/resume" data-cursor="link">View resume <ArrowUpRight /></Link></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return <section id="about" className="section-pad"><div className="content-wrap"><SectionLabel number="01">About</SectionLabel><motion.div {...reveal} className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]"><p className="font-mono text-xs uppercase text-muted-foreground">Building products<br />through systems thinking</p><div><h2 className="text-balance text-4xl font-medium leading-tight md:text-6xl">I turn operational complexity into <span className="text-muted-foreground">clear, scalable products.</span></h2><div className="mt-10 grid gap-6 text-muted-foreground sm:grid-cols-2"><p>My work spans interface engineering, asynchronous processing, content infrastructure, and regional delivery systems.</p><p>I focus on measurable outcomes: faster processing, lower response times, reliable workflows, and maintainable foundations.</p></div></div></motion.div></div></section>;
}

function Skills() {
  const skills = useMemo(() => ["TypeScript", "React", "Angular", "Node.js", "Next.js", "AWS SQS", "AWS S3", "WebSockets", "Firecrawl", "Docker", "MongoDB", "Tailwind CSS"], []);
  const [active, setActive] = useState<string>(skills[0] ?? "TypeScript");
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" ? 3 : -3;
    const next = (index + delta + skills.length) % skills.length;
    setActive(skills[next] ?? "TypeScript");
    document.getElementById(`skill-${next}`)?.focus();
  };
  return <section id="skills" className="section-pad bg-secondary/35"><div className="content-wrap"><SectionLabel number="02">Technical repertoire</SectionLabel><div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center"><motion.div {...reveal} role="grid" aria-label="Interactive skills" className="grid grid-cols-2 gap-2 sm:grid-cols-3">{skills.map((skill, index) => <button id={`skill-${index}`} role="gridcell" key={skill} onMouseEnter={() => setActive(skill)} onFocus={() => setActive(skill)} onClick={() => setActive(skill)} onKeyDown={(event) => onKeyDown(event, index)} data-cursor="link" className={`skill-key ${active === skill ? "skill-key-active" : ""}`}><span className="font-mono text-[10px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span><span>{skill}</span></button>)}</motion.div><motion.div {...reveal} className="min-h-56 border-l border-border pl-7"><span className="font-mono text-xs text-primary">SELECTED SKILL</span><h3 className="mt-8 text-4xl font-medium">{active}</h3><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{portfolio.skillContext[active]}</p></motion.div></div><div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-7">{Object.values(portfolio.skills).flat().map((skill) => <span key={skill} className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground" data-cursor="link">{skill}</span>)}</div></div></section>;
}

function Experience() {
  return <section id="experience" className="section-pad"><div className="content-wrap"><SectionLabel number="03">Experience</SectionLabel><div>{portfolio.experience.map((job, index) => <motion.article key={job.company} {...reveal} className="grid gap-6 border-t border-border py-10 lg:grid-cols-[0.35fr_0.65fr_1fr]"><div className="font-mono text-xs text-muted-foreground">0{index + 1}<br />{job.period}</div><div><h3 className="text-3xl font-medium">{job.company}</h3><p className="mt-2 text-primary">{job.role}</p></div><div><p className="mb-7 text-xl leading-relaxed">{job.summary}</p><ul className="space-y-4 text-sm leading-relaxed text-muted-foreground">{job.highlights.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 bg-primary" />{item}</li>)}</ul><div className="mt-7 flex flex-wrap gap-2">{job.technologies.map((tech) => <span key={tech} className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase text-muted-foreground">{tech}</span>)}</div></div></motion.article>)}</div></div></section>;
}

function ProjectVisual() {
  return <div className="project-visual relative aspect-[16/10] overflow-hidden border border-border bg-secondary/60"><div className="absolute left-[8%] top-[14%] w-[84%] border border-border bg-background p-3 shadow-2xl"><div className="mb-4 flex gap-1.5"><i /><i /><i /></div><div className="grid grid-cols-[0.45fr_1fr] gap-3"><div className="space-y-2"><b className="block h-2 w-3/4 bg-muted-foreground/30"/><b className="block h-2 w-1/2 bg-muted-foreground/20"/><b className="block h-20 bg-primary/15"/></div><div className="flex items-end gap-1 border-l border-border p-3">{[38,70,48,90,58,82,44,68].map((height, index) => <span key={index} className="flex-1 bg-primary/70" style={{ height: `${height}%` }} />)}</div></div><div className="mt-3 flex items-center justify-between border-t border-border pt-3 font-mono text-[8px] text-muted-foreground"><span>TOKEN BUCKET</span><span>LRU / O(1)</span></div></div></div>;
}

function Projects() {
  const project = portfolio.projects[0];
  return <section id="projects" className="section-pad bg-foreground text-background"><div className="content-wrap"><SectionLabel number="04">Selected project</SectionLabel><motion.div {...reveal}><Link to="/projects/$projectId" params={{ projectId: project.slug }} data-cursor="view" className="group grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"><ProjectVisual /><div><div className="font-mono text-xs text-primary">JAN—MAR / 2026</div><h2 className="mt-5 text-4xl font-medium leading-tight md:text-6xl">{project.name}</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-background/60">{project.description}</p><div className="mt-8 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="border border-background/20 px-3 py-1.5 font-mono text-[10px] uppercase">{tech}</span>)}</div><div className="mt-10 inline-flex items-center gap-3 border-b border-primary pb-2 text-sm uppercase">Explore project <ArrowRight className="transition-transform group-hover:translate-x-2" /></div></div></Link></motion.div></div></section>;
}

function GitHubStats() {
  const [stats, setStats] = useState<{ repos: number; followers: number } | null>(null);
  useEffect(() => { fetch("https://api.github.com/users/shubhamrawat090").then((response) => response.ok ? response.json() : Promise.reject()).then((data: { public_repos: number; followers: number }) => setStats({ repos: data.public_repos, followers: data.followers })).catch(() => setStats(null)); }, []);
  return <section className="section-pad"><div className="content-wrap"><SectionLabel number="05">Beyond the day job</SectionLabel><div className="grid gap-px bg-border md:grid-cols-3"><a href={portfolio.social.github} target="_blank" rel="noreferrer" className="metric-block" data-cursor="link"><Github /><span className="text-4xl font-medium">{stats ? stats.repos : "GitHub"}</span><span>{stats ? "Public repositories" : "View public profile"}</span></a><div className="metric-block"><span className="font-mono text-xs text-primary">OPEN SOURCE</span><span className="text-4xl font-medium">7 PRs</span><span>Hacktoberfest contributions</span></div><div className="metric-block"><span className="font-mono text-xs text-primary">COMMUNITY</span><span className="text-4xl font-medium">Stylelint</span><span>VSCode extension issue resolved</span></div></div><div className="mt-20 grid gap-10 lg:grid-cols-2"><div><SectionLabel number="06">Education</SectionLabel><h3 className="text-2xl font-medium">{portfolio.education.degree}</h3><p className="mt-2 text-muted-foreground">{portfolio.education.school}</p><p className="mt-6 font-mono text-xs">{portfolio.education.period} · {portfolio.education.result} · {portfolio.education.location}</p></div><div><SectionLabel number="07">Certification</SectionLabel><a href={portfolio.certification.url} target="_blank" rel="noreferrer" className="group block" data-cursor="link"><h3 className="flex items-start justify-between gap-4 text-2xl font-medium">{portfolio.certification.name}<ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></h3><p className="mt-2 text-muted-foreground">{portfolio.certification.issuer}</p></a></div></div></div></section>;
}

function Contact() {
  return <section id="contact" className="section-pad border-t border-border"><div className="content-wrap"><SectionLabel number="08">Contact</SectionLabel><motion.div {...reveal}><p className="font-mono text-xs uppercase text-muted-foreground">Have a role, product, or problem worth solving?</p><h2 className="mt-7 max-w-5xl text-[clamp(3.2rem,8vw,8rem)] font-medium leading-[0.92]">Let’s build something that <span className="text-muted-foreground">holds up.</span></h2><div className="mt-12 flex flex-wrap gap-3"><Button asChild size="lg"><a href={`mailto:${portfolio.personal.email}`} data-cursor="link"><Mail /> Email me</a></Button><Button asChild size="lg" variant="outline"><a href={portfolio.social.linkedin} target="_blank" rel="noreferrer" data-cursor="link"><Linkedin /> LinkedIn</a></Button><Button asChild size="lg" variant="outline"><a href={portfolio.social.github} target="_blank" rel="noreferrer" data-cursor="link"><Github /> GitHub</a></Button></div></motion.div></div></section>;
}

function Footer() {
  return <footer className="border-t border-border px-5 py-7 md:px-10"><div className="mx-auto flex max-w-[1440px] flex-col gap-4 font-mono text-[10px] uppercase text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><span>© 2026 {portfolio.personal.name}</span><span>Built with React + TypeScript</span><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 text-left hover:text-foreground">Back to top <ArrowDown className="rotate-180" /></button></div></footer>;
}

export function PortfolioHome() { return <><Loader /><main><Hero /><About /><Skills /><Experience /><Projects /><GitHubStats /><Contact /></main><Footer /></>; }

export { ProjectVisual };