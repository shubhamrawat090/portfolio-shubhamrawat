import type { ProjectVisualKind } from "@/data/portfolio";

function Chrome({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="project-visual relative aspect-[16/10] overflow-hidden border border-border bg-background">
      <div className="absolute left-[8%] top-[13%] w-[84%] border border-border bg-background p-3 shadow-2xl">
        <div className="mb-4 flex gap-1.5">
          <i /><i /><i />
        </div>
        {children}
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3 font-mono text-[8px] uppercase text-muted-foreground">
          <span>{label}</span>
          <span>ILLUSTRATIVE</span>
        </div>
      </div>
    </div>
  );
}

const bar = "block h-2 bg-muted-foreground/25";

export function ProjectVisual({ kind = "grid" }: { kind?: ProjectVisualKind }) {
  if (kind === "chat")
    return (
      <Chrome label="PROMPT / RESPONSE">
        <div className="space-y-2">
          <div className="ml-auto w-2/3 border border-border bg-secondary/60 p-2"><b className={`${bar} w-full`} /><b className={`${bar} mt-1.5 w-1/2`} /></div>
          <div className="w-3/4 border border-primary/40 bg-primary/10 p-2"><b className={`${bar} w-full`} /><b className={`${bar} mt-1.5 w-5/6`} /><b className={`${bar} mt-1.5 w-2/3`} /></div>
          <div className="ml-auto w-1/2 border border-border bg-secondary/60 p-2"><b className={`${bar} w-3/4`} /></div>
        </div>
      </Chrome>
    );

  if (kind === "dashboard")
    return (
      <Chrome label="DASHBOARD">
        <div className="grid grid-cols-[0.4fr_1fr] gap-3">
          <div className="space-y-2"><b className={`${bar} w-3/4`} /><b className={`${bar} w-1/2`} /><b className="block h-16 bg-primary/15" /></div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((index) => <span key={index} className="block h-11 border border-border bg-secondary/50" />)}
          </div>
        </div>
      </Chrome>
    );

  if (kind === "tree")
    return (
      <Chrome label="TREE / TRAVERSAL">
        <svg viewBox="0 0 200 84" className="h-[84px] w-full" aria-hidden="true">
          <g stroke="currentColor" className="text-border" strokeWidth="1">
            <line x1="100" y1="14" x2="55" y2="44" /><line x1="100" y1="14" x2="145" y2="44" />
            <line x1="55" y1="44" x2="32" y2="72" /><line x1="55" y1="44" x2="78" y2="72" /><line x1="145" y1="44" x2="168" y2="72" />
          </g>
          {[[100, 14], [55, 44], [145, 44], [32, 72], [78, 72], [168, 72]].map(([cx, cy], index) => (
            <circle key={index} cx={cx} cy={cy} r="7" className={index < 3 ? "fill-primary/70" : "fill-muted-foreground/25"} />
          ))}
        </svg>
      </Chrome>
    );

  if (kind === "graph")
    return (
      <Chrome label="DAG / KAHN'S ALGORITHM">
        <svg viewBox="0 0 200 84" className="h-[84px] w-full" aria-hidden="true">
          <g stroke="currentColor" className="text-border" strokeWidth="1">
            <line x1="28" y1="42" x2="78" y2="18" /><line x1="28" y1="42" x2="78" y2="66" />
            <line x1="78" y1="18" x2="130" y2="42" /><line x1="78" y1="66" x2="130" y2="42" /><line x1="130" y1="42" x2="176" y2="42" />
          </g>
          {[[28, 42], [78, 18], [78, 66], [130, 42], [176, 42]].map(([cx, cy], index) => (
            <circle key={index} cx={cx} cy={cy} r="8" className={index % 2 === 0 ? "fill-primary/70" : "fill-muted-foreground/25"} />
          ))}
        </svg>
      </Chrome>
    );

  if (kind === "board")
    return (
      <Chrome label="GRID / GAME STATE">
        <div className="grid grid-cols-8 gap-px bg-border">
          {Array.from({ length: 32 }).map((_, index) => (
            <span key={index} className={`aspect-square ${index % 7 === 0 ? "bg-primary/60" : (Math.floor(index / 8) + index) % 2 === 0 ? "bg-secondary/70" : "bg-background"}`} />
          ))}
        </div>
      </Chrome>
    );

  return (
    <Chrome label="SYSTEM STATE">
      <div className="grid grid-cols-[0.45fr_1fr] gap-3">
        <div className="space-y-2"><b className={`${bar} w-3/4`} /><b className={`${bar} w-1/2`} /><b className="block h-16 bg-primary/15" /></div>
        <div className="flex items-end gap-1 border-l border-border p-3">
          {[38, 70, 48, 90, 58, 82, 44, 68].map((height, index) => <span key={index} className="flex-1 bg-primary/70" style={{ height: `${height}%` }} />)}
        </div>
      </div>
    </Chrome>
  );
}
