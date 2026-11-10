import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { BrushUnderline } from "./Brand";

/** Banner hero used at the top of inner pages. Sits under the transparent header. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
  size = "default",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  size?: "default" | "small";
}) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-primary-deep",
        size === "small" ? "min-h-[46vh] md:min-h-[52vh]" : "min-h-[62vh] md:min-h-[70vh]",
      )}
    >
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-10 h-full w-full animate-ken-burns object-cover"
        width={1920}
        height={1080}
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-hero-scrim" aria-hidden="true" />
      <div className="container-site pb-14 pt-40 md:pb-20">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && <p className="eyebrow text-accent">{eyebrow}</p>}
          <h1 className="mt-3 text-balance text-4xl font-medium leading-[1.05] text-on-dark sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <BrushUnderline static className="mt-5" />
          {intro && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-on-dark-muted">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
