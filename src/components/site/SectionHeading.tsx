import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { BrushUnderline } from "./Brand";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "default",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "default" | "light";
  className?: string;
  as?: "h1" | "h2";
}) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("font-script text-xl", tone === "light" ? "text-accent" : "text-accent-deep")}>
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "mt-1 text-balance text-3xl font-medium leading-[1.1] sm:text-4xl md:text-5xl",
          tone === "light" && "text-on-dark",
        )}
      >
        {title}
      </Heading>
      <BrushUnderline className={cn("mt-4", centered && "mx-auto")} />
      {intro && (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-on-dark-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
