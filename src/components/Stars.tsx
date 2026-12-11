import { Star } from "lucide-react";

export function Stars({ rating, label, size = 14 }: { rating: number; label?: string; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={label ?? `${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          size={size}
          aria-hidden="true"
          className={
            value <= Math.round(rating)
              ? "fill-ember-500 text-ember-500"
              : "fill-transparent text-ink-300 dark:text-ink-600"
          }
        />
      ))}
    </span>
  );
}
