"use client";

import { cn } from "@/lib/utils";
import { BlurReveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <BlurReveal
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "eyebrow mb-5 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-8 bg-violet-500" />
        {eyebrow.replace(/^\/\/\s*/, "")}
      </div>
      <h2 className="font-display text-4xl font-medium tracking-[-0.025em] text-mist-100 md:text-6xl">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="serif-accent">{highlight}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-mist-400 md:text-lg">
          {description}
        </p>
      )}
    </BlurReveal>
  );
}
