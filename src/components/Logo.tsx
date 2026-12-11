import { cn } from "../lib/utils";

export function Logo({
  className,
  compact = false,
  tone = "auto",
}: {
  className?: string;
  compact?: boolean;
  tone?: "auto" | "light";
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-ember-400 via-ember-500 to-ember-700 shadow-[0_6px_18px_-6px_rgba(238,95,7,0.75)]">
        <span className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-white/25 blur-md" />
        <svg viewBox="0 0 32 32" className="relative h-6 w-6" aria-hidden="true">
          <path
            d="M10 7.5h6.6c3 0 5 1.7 5 4.3 0 1.8-.9 3.1-2.4 3.8 2 .6 3.3 2.1 3.3 4.2 0 2.9-2.2 4.8-5.6 4.8H10V7.5Zm4 6.7h2.2c1.2 0 1.9-.6 1.9-1.6 0-1-.7-1.6-1.9-1.6H14v3.2Zm0 6.9h2.6c1.3 0 2.1-.7 2.1-1.8 0-1.1-.8-1.8-2.1-1.8H14v3.6Z"
            fill="white"
          />
          <circle cx="23.4" cy="8.6" r="1.6" fill="#ffe3bf" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={cn(
              "block font-display text-[1.4rem] font-semibold tracking-tight",
              tone === "light" ? "text-white" : "text-ink-950 dark:text-white",
            )}
          >
            Beke
          </span>
          <span
            className={cn(
              "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.26em]",
              tone === "light" ? "text-white/50" : "text-ink-500 dark:text-ink-400",
            )}
          >
            Bar &amp; Restaurant
          </span>
        </span>
      )}
    </span>
  );
}
