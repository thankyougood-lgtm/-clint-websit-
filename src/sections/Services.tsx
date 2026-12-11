import { ArrowUpRight, BedDouble, Coffee, PartyPopper, UtensilsCrossed, Wine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SERVICES } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SmartImage } from "../components/SmartImage";
import { cn } from "../lib/utils";

const ICONS: Record<string, LucideIcon> = {
  utensils: UtensilsCrossed,
  wine: Wine,
  bed: BedDouble,
  party: PartyPopper,
  coffee: Coffee,
};

const SPANS = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

type ServicesProps = {
  onOpenService: (id: string) => void;
};

export function Services({ onOpenService }: ServicesProps) {
  return (
    <section id="services" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="What we offer"
            title="One address for dinner, drinks and a good night's sleep."
            description="Choose what you need today. Every service is run by the same team, so the food, the drinks and the rooms feel like one place."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? UtensilsCrossed;
            return (
              <Reveal
                as="li"
                key={service.id}
                delay={index * 60}
                className={cn("h-full", SPANS[index])}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ember-300/70 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-ember-400/30">
                  <div className="relative h-44 overflow-hidden sm:h-48">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-ink-950/5 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {service.tagline}
                    </span>
                    <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-md">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-ink-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">{service.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink-200/70 pt-4 dark:border-white/10">
                      <span className="text-[0.7rem] font-medium text-ink-500 dark:text-ink-400">{service.meta}</span>
                      <button
                        type="button"
                        onClick={() => onOpenService(service.id)}
                        aria-label={`Learn more about ${service.title}`}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-ember-700 transition hover:bg-ember-50 hover:text-ember-800 dark:text-ember-400 dark:hover:bg-ember-500/10 dark:hover:text-ember-300"
                      >
                        Learn more
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
