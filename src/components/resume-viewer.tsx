import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import resumeAsset from "@/assets/shubham-resume.pdf.asset.json";
import resumePreview from "@/assets/shubham-resume-preview.jpg.asset.json";

export function ResumeViewer() {
  return <main className="px-5 pb-12 pt-28 md:px-10"><div className="content-wrap"><div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between"><div><Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back to portfolio</Link><h1 className="mt-8 text-5xl font-medium md:text-7xl">Resume</h1><p className="mt-3 text-muted-foreground">Shubham Rawat · Full-stack developer</p></div><div className="flex flex-wrap gap-3"><Button asChild variant="outline"><a href={resumeAsset.url} target="_blank" rel="noreferrer">Open PDF <ExternalLink /></a></Button><Button asChild><a href={resumeAsset.url} download="Shubham_Rawat_Resume_2026.pdf">Download PDF <Download /></a></Button></div></div><div className="mt-8 border border-border bg-secondary p-3 md:p-8"><img src={resumePreview.url} alt="Preview of Shubham Rawat's resume" className="mx-auto h-auto w-full max-w-5xl shadow-2xl" /></div></div></main>;
}