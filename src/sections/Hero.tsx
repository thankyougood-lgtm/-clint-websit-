import { ArrowRight, CalendarDays, Clock3, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { Button } from "../components/Button";
import { SmartImage } from "../components/SmartImage";

type HeroProps = {
  onBook: () => void;
};

export function Hero({ onBook }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      {/* Background treatment */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-ember-100/70 via-[#fbf8f4] to-[#fbf8f4] dark:from-ember-950/40 dark:via-[#0d0b09] dark:to-[#0d0b09]" />
        <div className="absolute inset-0 surface-grid" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-ember-300/30 blur-[90px] dark:bg-ember-600/15" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-200/40 blur-[110px] dark:bg-ember-500/10" />
      </div>

      <div className="container-page grid items-center gap-14 pb-16 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6 xl:col-span-6">
          <span className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open today · Riverside Drive, Nairobi
          </span>

          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.02em] text-ink-950 sm:text-6xl lg:text-[4.1rem] dark:text-white">
            Warm food, good drinks, and a room for the night.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-400">
            Beke is a restaurant, bar and twelve-room guesthouse on Riverside Drive. Local ingredients, cocktails
            mixed to order, and calm rooms just a few steps from your table.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" onClick={onBook} className="group w-full sm:w-auto">
              Reserve a table
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button size="lg" variant="secondary" href="#services" className="w-full sm:w-auto">
              Explore dining &amp; rooms
            </Button>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-ink-200/80 pt-6 text-sm sm:grid-cols-3 dark:border-white/10">
            <div>
              <dt className="sr-only">Guest rating</dt>
              <dd className="flex items-center gap-1.5 font-semibold text-ink-950 dark:text-white">
                <Star size={15} className="fill-ember-500 text-ember-500" aria-hidden="true" />
                4.9 rating
              </dd>
              <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">1,240+ guest reviews</p>
            </div>
            <div>
              <dt className="sr-only">Opening days</dt>
              <dd className="flex items-center gap-1.5 font-semibold text-ink-950 dark:text-white">
                <Clock3 size={15} className="text-ember-500" aria-hidden="true" />
                Open daily
              </dd>
              <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">Until 01:00 Fri &amp; Sat</p>
            </div>
            <div>
              <dt className="sr-only">Location and parking</dt>
              <dd className="flex items-center gap-1.5 font-semibold text-ink-950 dark:text-white">
                <MapPin size={15} className="text-ember-500" aria-hidden="true" />
                Free parking
              </dd>
              <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">24 spaces on site</p>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto max-w-[34rem]">
            <div
              className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-ember-500/20 via-amber-300/10 to-transparent blur-2xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-ink-200 shadow-lift dark:border-white/10 dark:bg-white/5 sm:rounded-[2.5rem]">
              <div className="aspect-[4/5] sm:aspect-[5/5]">
                <SmartImage
                  src="/images/food-table.webp"
                  alt="Grilled steak, roasted vegetables and a citrus cocktail on a warm wooden table at Beke"
                  sizes="(max-width: 1024px) 90vw, 520px"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-ink-950/10" aria-hidden="true" />

              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink-950/40 px-3 py-1.5 text-[0.7rem] font-medium text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Kitchen open now
                </span>
                <span className="hidden items-center gap-1 rounded-full border border-white/25 bg-white/90 px-2.5 py-1.5 text-[0.7rem] font-semibold text-ink-900 shadow-sm backdrop-blur sm:inline-flex">
                  <Star size={12} className="fill-ember-500 text-ember-500" aria-hidden="true" />
                  4.9 · Google
                </span>
              </div>

              <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <div className="rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-xl backdrop-blur-xl sm:p-4 dark:border-white/10 dark:bg-[#12100e]/95">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                      Reserve your evening
                    </p>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[0.65rem] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      Tables free
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { icon: CalendarDays, label: "Tonight", value: "Fri 12" },
                      { icon: Clock3, label: "Time", value: "19:30" },
                      { icon: Users, label: "Guests", value: "2 people" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-ink-200/80 bg-[#fbf8f4] px-2.5 py-2 dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        <div className="flex items-center gap-1 text-[0.6rem] font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
                          <item.icon size={11} aria-hidden="true" />
                          {item.label}
                        </div>
                        <p className="mt-0.5 text-[0.8rem] font-semibold text-ink-950 dark:text-white">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Button size="sm" onClick={onBook} className="mt-3 w-full">
                    Check availability
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="absolute -right-2 top-24 hidden animate-float items-center gap-2.5 rounded-2xl border border-white/60 bg-white/90 px-3.5 py-3 shadow-lift backdrop-blur-xl dark:border-white/10 dark:bg-[#1b1815]/90 xl:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold text-ink-950 dark:text-white">Free to book</span>
                <span className="block text-[0.68rem] text-ink-500 dark:text-ink-400">No card needed</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
