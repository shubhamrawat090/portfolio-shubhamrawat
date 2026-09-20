import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";

const nav = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
] as const;

function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} data-cursor="link">
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}

function CustomCursor() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [position, setPosition] = useState({ x: -40, y: -40 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer:fine)").matches) return;
    setVisible(true);
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY });
    const over = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset["cursor"] === "view" ? "VIEW" : target ? "↗" : "");
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [reduce]);
  if (!visible) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor"
      animate={{ x: position.x, y: position.y, width: label ? 54 : 12, height: label ? 54 : 12 }}
      transition={{ type: "spring", stiffness: 500, damping: 32, mass: 0.4 }}
    >
      {label}
    </motion.div>
  );
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  useEffect(() => setMenuOpen(false), [pathname]);

  const goTo = (hash: string) => {
    setMenuOpen(false);
    window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 30);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-primary" style={{ scaleX: progress }} />
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-7">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between border border-border/70 bg-background/75 px-3 backdrop-blur-xl md:px-4">
          <Link to="/" className="flex items-center gap-3 font-semibold uppercase" data-cursor="link">
            <span className="grid size-8 place-items-center bg-primary text-xs text-primary-foreground">{portfolio.personal.shortName}</span>
            <span className="hidden text-xs tracking-[0.14em] sm:inline">{portfolio.personal.name}</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setMenuOpen(true)} aria-label="Open navigation" data-cursor="link"><Menu /></Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[80] bg-background" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}>
            <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col px-6 py-5 md:px-12">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-muted-foreground">Navigation / 01—07</span>
                <Button variant="outline" size="icon" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X /></Button>
              </div>
              <nav className="my-auto grid gap-1" aria-label="Main navigation">
                {nav.map(([label, hash], index) => pathname === "/" ? (
                  <button key={label} onClick={() => goTo(hash)} className="group flex w-full items-baseline gap-5 border-b border-border py-3 text-left text-[clamp(2.3rem,7vw,6.5rem)] font-medium leading-none transition-colors hover:text-primary">
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>{label}
                  </button>
                ) : (
                  <Link key={label} to="/" hash={hash.slice(1)} className="group flex items-baseline gap-5 border-b border-border py-3 text-[clamp(2.3rem,7vw,6.5rem)] font-medium leading-none transition-colors hover:text-primary">
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>{label}
                  </Link>
                ))}
                <Link to="/resume" className="group flex items-baseline gap-5 border-b border-border py-3 text-[clamp(2.3rem,7vw,6.5rem)] font-medium leading-none transition-colors hover:text-primary">
                  <span className="font-mono text-xs text-muted-foreground">07</span>Resume
                </Link>
              </nav>
              <a href={`mailto:${portfolio.personal.email}`} className="font-mono text-xs text-muted-foreground hover:text-foreground">{portfolio.personal.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CustomCursor />
      {children}
    </div>
  );
}