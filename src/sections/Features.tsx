import {
  BedDouble,
  CalendarCheck2,
  Check,
  HeartHandshake,
  PartyPopper,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  benefit: string;
};

const FEATURES: Feature[] = [
  {
    icon: UtensilsCrossed,
    title: "A seasonal kitchen",
    description:
      "Our chefs build the menu around what local farms deliver that week. Fresh fish, garden vegetables and a wood-fired grill.",
    benefit: "New menu every eight weeks",
  },
  {
    icon: Wine,
    title: "Drinks made to order",
    description:
      "Sixteen signature cocktails, house syrups from fresh fruit, local craft beer and a short list of natural wines.",
    benefit: "Happy hour 17:00 – 19:00",
  },
  {
    icon: BedDouble,
    title: "Twelve calm rooms",
    description:
      "Stay above the restaurant in a quiet room with linen sheets, a strong shower and fast Wi-Fi. Breakfast is included.",
    benefit: "Sleep well, eat well",
  },
  {
    icon: CalendarCheck2,
    title: "Booking that takes a minute",
    description:
      "Choose your table, time and number of guests in one step. Our team confirms by phone or email the same day.",
    benefit: "Free to book, no card needed",
  },
  {
    icon: PartyPopper,
    title: "Room for a celebration",
    description:
      "Private dining for 40 guests and a garden terrace for 90. We plan the menu, the room and the timing with you.",
    benefit: "Dedicated event host",
  },
  {
    icon: HeartHandshake,
    title: "Service that remembers you",
    description:
      "Our team learns your table, your drink and your allergies. Staff who know the menu and answer real questions.",
    benefit: "Same team, most nights",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionHeading
              align="left"
              eyebrow="Why guests choose Beke"
              title="Everything we do, made with care."
              description="Good ingredients, careful drinks and rooms that help you rest. These are the details guests tell us they remember."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex items-center gap-3 rounded-2xl border border-ink-200/80 bg-white px-4 py-3 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                <Sparkles size={17} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.8rem] font-semibold text-ink-950 dark:text-white">Locally owned since 2013</p>
                <p className="text-xs text-ink-500 dark:text-ink-400">Two floors, one team</p>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal as="li" key={feature.title} delay={index * 60} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ember-300/70 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-ember-400/30 sm:p-7">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember-400/0 blur-2xl transition-colors duration-500 group-hover:bg-ember-400/15"
                  aria-hidden="true"
                />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-ember-200/70 bg-gradient-to-br from-ember-50 to-amber-50 text-ember-600 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-ember-400/20 dark:from-ember-500/15 dark:to-amber-500/5 dark:text-ember-400">
                  <feature.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-950 dark:text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">{feature.description}</p>
                <p className="mt-5 flex items-center gap-1.5 border-t border-ink-200/70 pt-4 text-xs font-semibold text-ember-700 dark:border-white/10 dark:text-ember-400">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-ember-100 dark:bg-ember-500/15">
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {feature.benefit}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
