import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import resumeAsset from "@/assets/shubham-profile.pdf.asset.json";
import page1 from "@/assets/shubham-profile-page-1.jpg.asset.json";
import page2 from "@/assets/shubham-profile-page-2.jpg.asset.json";
import page3 from "@/assets/shubham-profile-page-3.jpg.asset.json";
import page4 from "@/assets/shubham-profile-page-4.jpg.asset.json";
import page5 from "@/assets/shubham-profile-page-5.jpg.asset.json";
import { portfolio } from "@/data/portfolio";

const pages = [page1, page2, page3, page4, page5];

export function ResumeViewer() {
  return <main className="px-5 pb-16 pt-28 md:px-10"><div className="content-wrap"><div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between"><div><Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back to portfolio</Link><h1 className="mt-8 text-5xl font-medium md:text-7xl">Resume</h1><p className="mt-3 text-muted-foreground">{portfolio.personal.name} · {portfolio.personal.title} · {portfolio.personal.experience}</p></div><div className="flex flex-wrap gap-3"><Button asChild variant="outline"><a href={`mailto:${portfolio.personal.email}`}><Mail /> Contact</a></Button><Button asChild variant="outline"><a href={resumeAsset.url} target="_blank" rel="noreferrer">Open PDF <ExternalLink /></a></Button><Button asChild><a href={resumeAsset.url} download="Shubham_Rawat_Profile.pdf">Download PDF <Download /></a></Button></div></div><div className="mx-auto mt-8 grid max-w-5xl gap-5">{pages.map((page, index) => <img key={page.asset_id} src={page.url} alt={`Shubham Rawat profile page ${index + 1} of ${pages.length}`} className="h-auto w-full border border-border bg-background shadow-xl" loading={index === 0 ? "eager" : "lazy"} />)}</div></div></main>;
}