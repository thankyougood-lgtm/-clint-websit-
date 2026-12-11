import type { ReactNode } from "react";
import { cn } from "../lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  tone = "default",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <span className={cn("eyebrow", tone === "light" && "border-white/20 bg-white/10 text-ember-200")}>
        <span className="h-1.5 w-1.5 rounded-full bg-ember-500" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-5 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink-950 sm:text-[2.5rem] lg:text-[2.9rem] dark:text-white",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[0.9375rem] leading-relaxed text-ink-600 sm:text-base dark:text-ink-400",
            tone === "light" && "text-white/70",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
