import { useEffect, useState } from "react";

import { ProjectVisual } from "@/components/project-visual";
import type { ProjectVisualKind } from "@/data/portfolio";

export function projectPreviewSrc(slug: string) {
  return `/assets/project-preview/${slug}.webp`;
}

type ProjectPreviewProps = {
  slug: string;
  kind?: ProjectVisualKind;
  alt: string;
};

export function ProjectPreview({ slug, kind, alt }: ProjectPreviewProps) {
  const src = projectPreviewSrc(slug);
  const [state, setState] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    let cancelled = false;
    setState("loading");
    const image = new Image();
    image.onload = () => {
      if (!cancelled) setState("ready");
    };
    image.onerror = () => {
      if (!cancelled) setState("fallback");
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (state !== "ready") {
    return <ProjectVisual kind={kind} />;
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden border border-border bg-background">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="size-full object-contain object-center"
      />
    </div>
  );
}
