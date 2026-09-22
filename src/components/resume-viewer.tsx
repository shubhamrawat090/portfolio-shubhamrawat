import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";

const RESUME_DRIVE_VIEW =
  "https://drive.google.com/file/d/10iwO9cF1RBOQDaQKkQ-V8SEncJxTpQCG/view?usp=sharing";
const RESUME_DRIVE_PREVIEW =
  "https://drive.google.com/file/d/10iwO9cF1RBOQDaQKkQ-V8SEncJxTpQCG/preview";
const RESUME_DRIVE_DOWNLOAD =
  "https://drive.google.com/uc?export=download&id=10iwO9cF1RBOQDaQKkQ-V8SEncJxTpQCG";

export function ResumeViewer() {
  return (
    <main className="px-5 pb-16 pt-28 md:px-10">
      <div className="content-wrap">
        <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> Back to portfolio
            </Link>
            <h1 className="mt-8 text-5xl font-medium md:text-7xl">Resume</h1>
            <p className="mt-3 text-muted-foreground">
              {portfolio.personal.name} · {portfolio.personal.title} · {portfolio.personal.experience}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href={`mailto:${portfolio.personal.email}`}>
                <Mail /> Contact
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={RESUME_DRIVE_VIEW} target="_blank" rel="noreferrer">
                Open PDF <ExternalLink />
              </a>
            </Button>
            <Button asChild>
              <a href={RESUME_DRIVE_DOWNLOAD} target="_blank" rel="noreferrer">
                Download PDF <Download />
              </a>
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden border border-border bg-background shadow-xl">
          <iframe
            title="Shubham Rawat resume"
            src={RESUME_DRIVE_PREVIEW}
            className="h-[min(85vh,1100px)] w-full"
            allow="autoplay"
          />
        </div>
      </div>
    </main>
  );
}
