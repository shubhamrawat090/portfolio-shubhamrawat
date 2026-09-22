import { Link, useRouterState } from "@tanstack/react-router";
import { Mail, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { syncThemeFavicon } from "@/lib/theme-favicon";

const nav = [
  ["Work", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["About", "about"],
] as const;

function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
    syncThemeFavicon(isDark);
  }, []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    syncThemeFavicon(next);
    setDark(next);
  };
  return <Button variant="ghost" size="icon" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} data-cursor="link">{dark ? <Sun /> : <Moon />}</Button>;
}

function CustomCursor() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [position, setPosition] = useState({ x: -40, y: -40 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer:fine)").matches) return;
    setVisible(true);
    document.documentElement.classList.add("custom-cursor-active");
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY });
    const over = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const mode = target?.dataset["cursor"];
      setLabel(mode === "view" ? "VIEW →" : mode === "open" ? "OPEN ↗" : "");
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [reduce]);
  if (!visible) return null;
  return <motion.div aria-hidden="true" className="custom-cursor" animate={{ x: position.x, y: position.y, width: label ? 62 : 10, height: label ? 34 : 10 }} transition={{ duration: 0.12 }}>{label}</motion.div>;
}

function HomeSectionLink({ hash, children, className = "" }: { hash: string; children: React.ReactNode; className?: string }) {
  return <Link to="/" hash={hash} className={className} data-cursor="link">{children}</Link>;
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const update = () => setShowActions(window.scrollY > Math.min(window.innerHeight * 0.7, 620));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-primary" style={{ scaleX: progress }} />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 border border-border/70 bg-background/85 px-3 backdrop-blur-xl md:px-4">
          <Link to="/" className="mr-auto flex items-center gap-3 font-semibold uppercase" data-cursor="link">
            <span className="grid size-9 place-items-center bg-primary text-xs text-primary-foreground">{portfolio.personal.shortName}</span>
            <span className="hidden text-xs sm:inline">{portfolio.personal.name}</span>
          </Link>
          <nav className="hidden items-center lg:flex" aria-label="Main navigation">
            {nav.map(([label, hash]) => <HomeSectionLink key={hash} hash={hash} className="nav-link">{label}</HomeSectionLink>)}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="outline" size="sm"><Link to="/resume" data-cursor="link">Resume</Link></Button>
            <Button asChild size="sm"><a href={`mailto:${portfolio.personal.email}`}><Mail /> Contact</a></Button>
          </div>
          <ThemeToggle />
          <Button className="md:hidden" variant="ghost" size="icon" onClick={() => setMenuOpen(true)} aria-label="Open navigation" data-cursor="link"><Menu /></Button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <>
          <motion.button aria-label="Close navigation" className="fixed inset-0 z-[75] bg-foreground/30 backdrop-blur-sm md:hidden" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div className="fixed inset-x-3 top-3 z-[80] border border-border bg-background p-4 shadow-2xl md:hidden" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.22 }}>
            <div className="flex items-center justify-between border-b border-border pb-4"><span className="font-mono text-xs uppercase text-muted-foreground">Navigation</span><Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X /></Button></div>
            <div className="grid grid-cols-2 gap-2 py-4">
              <Button asChild><Link to="/resume">View resume</Link></Button>
              <Button asChild variant="outline"><a href={`mailto:${portfolio.personal.email}`}>Contact me</a></Button>
            </div>
            <nav className="grid" aria-label="Mobile navigation">
              {nav.map(([label, hash]) => <HomeSectionLink key={hash} hash={hash} className="border-t border-border py-3 text-lg font-medium">{label}</HomeSectionLink>)}
            </nav>
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
              <a href={portfolio.social.github} target="_blank" rel="noreferrer">GitHub</a><a href={portfolio.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={portfolio.social.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
            </div>
          </motion.div>
        </>}
      </AnimatePresence>
      <CustomCursor />
      {children}
      <AnimatePresence>
        {showActions && <motion.div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 border border-border bg-background/90 p-2 shadow-xl backdrop-blur-xl md:hidden" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.2 }}>
          <Button asChild variant="outline"><Link to="/resume">Resume</Link></Button><Button asChild><a href={`mailto:${portfolio.personal.email}`}>Contact</a></Button>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}