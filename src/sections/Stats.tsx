import { useInView } from "../hooks/useInView";
import { useCountUp } from "../hooks/useCountUp";
import { Reveal } from "../components/Reveal";

const COUNTERS = [
  { value: 12, suffix: " yrs", label: "Serving the neighbourhood", sub: "Since 2013" },
  { value: 48, suffix: "", label: "Dishes on the seasonal menu", sub: "Local ingredients" },
  { value: 12, suffix: "", label: "Rooms above the restaurant", sub: "Breakfast included" },
  { value: 1240, suffix: "+", label: "Guests on our review pages", sub: "4.9 average rating" },
];

const PROGRESS = [
  { label: "Guests who rate us four stars or more", value: 98 },
  { label: "Guests who return within three months", value: 84 },
  { label: "Tables booked before the day of visit", value: 76 },
];

function Counter({ value, suffix, label, sub }: { value: number; suffix: string; label: string; sub: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const animated = useCountUp(value, inView);
  return (
    <div ref={ref}>
      <p className="font-display text-4xl font-semibold tracking-tight text-white sm:text-[2.9rem]">
        {Math.round(animated).toLocaleString("en-KE")}
        <span className="text-ember-400">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-white/80">{label}</p>
      <p className="mt-0.5 text-xs text-white/45">{sub}</p>
    </div>
  );
}

function ProgressRow({ label, value, delay }: { label: string; value: number; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.5 });
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-white/75">{label}</p>
        <p className="text-sm font-semibold text-white">{value}%</p>
      </div>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-ember-500 to-amber-400 transition-[width] duration-1000 ease-out"
          style={{ width: inView ? `${value}%` : "0%", transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="relative overflow-hidden bg-ink-950 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-ember-600/25 blur-[100px]" />
        <div className="absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="container-page relative">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow border-white/15 bg-white/[0.06] text-ember-300">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-400" aria-hidden="true" />
              Beke in numbers
            </span>
            <h2
              id="stats-heading"
              className="mt-5 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-[2.6rem]"
            >
              A place people come back to.
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/60">
              Numbers only mean something when they show real care. These are ours, updated every quarter.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {COUNTERS.map((counter) => (
            <Counter key={counter.label} {...counter} />
          ))}
        </div>

        <div className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-3 lg:gap-10">
          {PROGRESS.map((item, index) => (
            <ProgressRow key={item.label} {...item} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
