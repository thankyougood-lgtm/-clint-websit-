import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SmartImage } from "../components/SmartImage";
import { Button } from "../components/Button";
import { cn } from "../lib/utils";

const STEPS = [
  {
    title: "Choose your moment",
    summary: "Dinner, a drink at the bar or a room for the night.",
    description:
      "Pick the setting that suits the evening. The dining room for a slow dinner, the terrace for drinks, or one of twelve rooms if you plan to stay.",
    image: "/images/food-table.webp",
    alt: "Dinner table set with grilled food and warm lighting",
    points: ["Lunch and dinner tables", "Bar seats and terrace", "Rooms from one night"],
    action: "See dining options",
    target: "services",
  },
  {
    title: "Book in a minute",
    summary: "Send a request, call us, or use the Table Club.",
    description:
      "Tell us the date, time and number of guests. Our team checks the room and confirms the same day. Members get priority booking, seven days ahead.",
    image: "/images/bar-night.webp",
    alt: "Bartender preparing a drink behind a warmly lit bar",
    points: ["One form, four fields", "Same-day confirmation", "Members book earlier"],
    action: "Start a booking",
    target: "contact",
  },
  {
    title: "Arrive and settle in",
    summary: "A warm welcome, your table ready, your drink on its way.",
    description:
      "Our host shows you to your table and tells you about the menu. Coats go to the cloakroom, water arrives, and the kitchen starts on your first plate.",
    image: "/images/room-suite.webp",
    alt: "Calm guest room prepared for a guest with soft evening light",
    points: ["Clear dietary guidance", "Walk-ins welcome at the bar", "Free parking on site"],
    action: "Find us and opening hours",
    target: "contact",
  },
  {
    title: "Come back as a regular",
    summary: "We remember your table, your drink and your order.",
    description:
      "Most guests return within a month. Join the Table Club for priority tables, food discounts and tasting nights, or book a room and make a weekend of it.",
    image: "/images/breakfast.webp",
    alt: "Breakfast table with fresh fruit, pastries and coffee",
    points: ["10% off food as a member", "Member tasting nights", "Discounts on rooms"],
    action: "See membership plans",
    target: "pricing",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = STEPS[active];

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (active + 1) % STEPS.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (active - 1 + STEPS.length) % STEPS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = STEPS.length - 1;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(253,126,20,0.08),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From first click to the last good night."
            description="Four simple steps. No accounts to set up and no hidden fees. Tell us what you need and the team takes care of the rest."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div role="tablist" aria-label="How a visit works" aria-orientation="vertical" className="flex flex-col gap-2">
              {STEPS.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.title}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`step-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls={`step-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={onKeyDown}
                    className={cn(
                      "group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5",
                      isActive
                        ? "border-ember-300/80 bg-white shadow-soft dark:border-ember-400/30 dark:bg-white/[0.06]"
                        : "border-transparent hover:border-ink-200 hover:bg-white/60 dark:hover:border-white/10 dark:hover:bg-white/[0.03]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[0.8rem] font-semibold transition-colors",
                        isActive
                          ? "border-ember-600 bg-ember-600 text-white shadow-glow"
                          : "border-ink-200 bg-white text-ink-500 group-hover:border-ink-300 dark:border-white/15 dark:bg-white/5 dark:text-ink-400",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[0.95rem] font-semibold",
                          isActive ? "text-ink-950 dark:text-white" : "text-ink-700 dark:text-ink-300",
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                        {item.summary}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div
              role="tabpanel"
              id={`step-panel-${active}`}
              aria-labelledby={`step-tab-${active}`}
              tabIndex={0}
              className="overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-lift dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div key={active} className="animate-fade-up">
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <SmartImage src={step.image} alt={step.alt} sizes="(max-width: 1024px) 100vw, 640px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" aria-hidden="true" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink-950/40 px-3 py-1 text-[0.7rem] font-medium text-white backdrop-blur">
                    Step {active + 1} of {STEPS.length}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-400">{step.description}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 rounded-xl border border-ink-200/70 bg-[#fbf8f4] p-3 text-xs font-medium text-ink-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300"
                      >
                        <Check size={14} className="mt-0.5 shrink-0 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button
                      variant="secondary"
                      size="sm"
                      href={`#${step.target}`}
                      className="group"
                    >
                      {step.action}
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
