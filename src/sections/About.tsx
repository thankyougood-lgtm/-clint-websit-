import { ArrowUpRight, Compass, Heart, Leaf, MapPin, Sparkles, Target } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SmartImage } from "../components/SmartImage";
import { Button } from "../components/Button";

const VALUES = [
  { icon: Leaf, label: "Local first" },
  { icon: Heart, label: "Real hospitality" },
  { icon: Sparkles, label: "Quiet comfort" },
  { icon: MapPin, label: "Part of the neighbourhood" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-ink-200/60 bg-white/60 py-20 sm:py-24 lg:py-28 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-lg">
            <div className="overflow-hidden rounded-[2rem] border border-white/60 shadow-lift dark:border-white/10">
              <div className="aspect-[4/5]">
                <SmartImage
                  src="/images/bar-night.webp"
                  alt="The warm bar at Beke with backlit shelves and a bartender at work"
                  sizes="(max-width: 1024px) 90vw, 480px"
                />
              </div>
            </div>

            <div className="absolute -bottom-8 -right-2 hidden w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:block dark:border-[#12100e] lg:-right-8">
              <div className="aspect-square">
                <SmartImage
                  src="/images/breakfast.webp"
                  alt="Fresh breakfast pastries and coffee on a sunlit table"
                  sizes="200px"
                />
              </div>
            </div>

            <div className="absolute -left-3 top-6 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-lift backdrop-blur dark:border-white/10 dark:bg-[#1b1815]/95 sm:-left-6">
              <p className="font-display text-2xl font-semibold text-ink-950 dark:text-white">2013</p>
              <p className="text-[0.68rem] font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
                Serving since
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" aria-hidden="true" />
              Our story
            </span>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink-950 sm:text-[2.6rem] dark:text-white">
              A neighbourhood table that became a place to stay.
            </h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-600 sm:text-base dark:text-ink-400">
              Beke opened in 2013 with fourteen tables, a small grill and one idea: cook good food for the people
              who live nearby, and treat every guest like a neighbour. Word travelled. The kitchen grew, the bar
              found its rhythm, and in 2018 we added twelve rooms upstairs.
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-600 sm:text-base dark:text-ink-400">
              Today the same family runs the place, with a team of 34 people. We still buy from the same farms, still
              greet guests by name, and still believe a good evening starts with a warm welcome.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-ink-200/80 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                  <Target size={17} aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-ink-950 dark:text-white">Our mission</h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-600 dark:text-ink-400">
                  To give every guest a warm, well-run evening: food they trust, drinks they enjoy and a room that
                  helps them rest.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="h-full rounded-2xl border border-ink-200/80 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                  <Compass size={17} aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-ink-950 dark:text-white">Our vision</h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-600 dark:text-ink-400">
                  To be the most loved neighbourhood restaurant, bar and guesthouse in Nairobi — known for care,
                  not noise.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <ul className="mt-6 flex flex-wrap gap-2">
              {VALUES.map((value) => (
                <li
                  key={value.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200/80 bg-white px-3 py-1.5 text-xs font-medium text-ink-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-300"
                >
                  <value.icon size={13} className="text-ember-600 dark:text-ember-400" aria-hidden="true" />
                  {value.label}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" className="group">
                Plan your visit
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button variant="secondary" href="#services">
                See what we offer
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
