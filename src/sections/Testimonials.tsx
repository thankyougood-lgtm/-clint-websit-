import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Stars } from "../components/Stars";
import { Reveal } from "../components/Reveal";
import { usePrefersReducedMotion } from "../hooks/useInView";
import { cn, initials } from "../lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const go = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % total), 7000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, total]);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-b border-ink-200/60 py-20 sm:py-24 lg:py-28 dark:border-white/[0.07]"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-ember-300/20 blur-[110px] dark:bg-ember-600/10"
        aria-hidden="true"
      />
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Guest stories"
            title="What our guests say after the last course."
            description="We ask every guest for honest feedback. These words come from people who book again, not from a script."
          />

          <div className="mt-8 flex flex-wrap items-center gap-6 rounded-2xl border border-ink-200/80 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
            <div>
              <div className="flex items-end gap-2">
                <span className="font-display text-3xl font-semibold text-ink-950 dark:text-white">4.9</span>
                <span className="pb-1 text-xs text-ink-500 dark:text-ink-400">/ 5</span>
              </div>
              <Stars rating={5} label="Average rating 4.9 out of 5" size={15} />
            </div>
            <div className="h-10 w-px bg-ink-200 dark:bg-white/10" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-ink-950 dark:text-white">1,240+ reviews</p>
              <p className="text-xs text-ink-500 dark:text-ink-400">Google, TripAdvisor and guest books</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Guest testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                go(index + 1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(index - 1);
              }
            }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-6 shadow-lift sm:p-9 dark:border-white/10 dark:bg-white/[0.045]">
              <Quote
                size={48}
                className="absolute right-8 top-7 text-ember-100 dark:text-ember-500/15"
                aria-hidden="true"
              />
              <div aria-live="polite" aria-atomic="true">
                <div key={current.id} className="animate-fade-up">
                  <Stars rating={current.rating} label={`${current.rating} out of 5 stars`} size={16} />
                  <blockquote className="mt-5">
                    <p className="font-display text-xl font-medium leading-relaxed tracking-tight text-ink-900 sm:text-[1.55rem] sm:leading-[1.45] dark:text-ink-100">
                      “{current.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3.5">
                    <span
                      className={cn(
                        "grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br text-sm font-semibold text-white shadow-sm",
                        current.accent,
                      )}
                      aria-hidden="true"
                    >
                      {initials(current.name)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink-950 dark:text-white">{current.name}</span>
                      <span className="block text-xs text-ink-500 dark:text-ink-400">{current.role}</span>
                    </span>
                    <span className="ml-auto hidden rounded-full border border-ink-200/80 px-2.5 py-1 text-[0.65rem] font-medium text-ink-500 sm:inline dark:border-white/10 dark:text-ink-400">
                      Verified guest
                    </span>
                  </figcaption>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="group" aria-label="Choose a testimonial">
                {TESTIMONIALS.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(dotIndex)}
                    aria-label={`Show testimonial from ${item.name}`}
                    aria-current={dotIndex === index}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      dotIndex === index
                        ? "w-7 bg-ember-600 dark:bg-ember-400"
                        : "w-2 bg-ink-300 hover:bg-ink-400 dark:bg-white/20 dark:hover:bg-white/35",
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-600 transition hover:border-ink-300 hover:text-ink-950 dark:border-white/15 dark:bg-white/[0.05] dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-600 transition hover:border-ink-300 hover:text-ink-950 dark:border-white/15 dark:bg-white/[0.05] dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
