import { Award, BadgeCheck, Leaf, Star } from "lucide-react";
import { PARTNERS } from "../data/content";
import { Reveal } from "../components/Reveal";

const INDICATORS = [
  {
    icon: Star,
    title: "4.9 on Google",
    detail: "From 1,240 guest reviews",
  },
  {
    icon: Award,
    title: "Traveller's Choice",
    detail: "Chosen by guests, 2025",
  },
  {
    icon: BadgeCheck,
    title: "Hygiene grade A",
    detail: "Checked every quarter",
  },
  {
    icon: Leaf,
    title: "Local sourcing",
    detail: "Nine farms within 80 km",
  },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="relative border-y border-ink-200/70 bg-white/60 py-12 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <div className="container-page">
        <h2 id="trust-heading" className="sr-only">
          Guest trust and partners
        </h2>

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDICATORS.map((item) => (
              <div key={item.title} className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ember-200/70 bg-ember-50 text-ember-600 dark:border-ember-400/20 dark:bg-ember-500/10 dark:text-ember-400">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-950 dark:text-white">{item.title}</p>
                  <p className="text-xs text-ink-500 dark:text-ink-400">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col items-center gap-6 border-t border-ink-200/70 pt-8 sm:flex-row sm:justify-between dark:border-white/[0.07]">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-500 dark:text-ink-500">
            Proud to serve with
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PARTNERS.map((partner) => (
              <li
                key={partner}
                className="font-display text-[0.95rem] font-semibold tracking-tight text-ink-500/80 transition-colors hover:text-ink-800 dark:text-ink-500 dark:hover:text-ink-300"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
