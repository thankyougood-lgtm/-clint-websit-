import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { PLANS } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { cn } from "../lib/utils";

type Billing = "monthly" | "yearly";

const format = (value: number) => new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(value);

type PricingProps = {
  onJoin: (planName: string, billing: Billing) => void;
};

export function Pricing({ onJoin }: PricingProps) {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="pricing" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(253,126,20,0.07),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Membership & pricing"
            title="Join the table, or just come for dinner."
            description="Walk in and pay for what you order, or join the Table Club for priority tables and steady savings. No joining fee, cancel any time."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex justify-center">
            <div
              role="group"
              aria-label="Billing period"
              className="relative inline-flex items-center rounded-full border border-ink-200/80 bg-white p-1 shadow-soft dark:border-white/10 dark:bg-white/[0.05]"
            >
              {(["monthly", "yearly"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBilling(option)}
                  aria-pressed={billing === option}
                  className={cn(
                    "relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                    billing === option
                      ? "text-white"
                      : "text-ink-600 hover:text-ink-950 dark:text-ink-400 dark:hover:text-white",
                  )}
                >
                  {option === "monthly" ? "Monthly" : "Yearly"}
                  {option === "yearly" && (
                    <span
                      className={cn(
                        "ml-1.5 rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide",
                        billing === "yearly"
                          ? "bg-white/20 text-white"
                          : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
                      )}
                    >
                      −17%
                    </span>
                  )}
                </button>
              ))}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-ember-600 shadow-[0_4px_14px_-4px_rgba(238,95,7,0.7)] transition-transform duration-300 ease-out",
                  billing === "monthly" ? "translate-x-0" : "translate-x-[calc(100%+8px)]",
                )}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-5">
          {PLANS.map((plan, index) => {
            const price = billing === "monthly" ? plan.monthly : plan.yearly;
            const isFree = price === 0;
            return (
              <Reveal key={plan.id} delay={index * 90} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl p-[1px] transition-transform duration-300 hover:-translate-y-1",
                    plan.featured
                      ? "bg-gradient-to-b from-ember-400 via-ember-500 to-ember-700 shadow-glow lg:-mt-2"
                      : "bg-ink-200/80 dark:bg-white/10",
                  )}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-ember-600 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white shadow-lg">
                      <Sparkles size={11} aria-hidden="true" />
                      Recommended
                    </span>
                  )}
                  <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-white p-6 sm:p-7 dark:bg-[#12100e]">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-ink-950 dark:text-white">{plan.name}</h3>
                      {plan.featured && (
                        <span className="rounded-full bg-ember-50 px-2 py-0.5 text-[0.65rem] font-semibold text-ember-700 dark:bg-ember-500/10 dark:text-ember-400">
                          Most chosen
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 min-h-[2.5rem] text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                      {plan.blurb}
                    </p>

                    <div className="mt-5 border-t border-ink-200/70 pt-5 dark:border-white/10">
                      <p className="flex items-end gap-1">
                        <span className="font-display text-[2.4rem] font-semibold leading-none tracking-tight text-ink-950 dark:text-white">
                          {isFree ? "Free" : `KSh ${format(price)}`}
                        </span>
                        {!isFree && (
                          <span className="pb-1 text-xs text-ink-500 dark:text-ink-400">
                            /{billing === "monthly" ? "month" : "year"}
                          </span>
                        )}
                      </p>
                      <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
                        {isFree
                          ? "Pay only for what you order"
                          : billing === "yearly"
                            ? `About KSh ${format(Math.round(price / 12))} a month, paid yearly`
                            : "Billed monthly, cancel any time"}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                          <span
                            className={cn(
                              "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                              plan.featured
                                ? "bg-ember-600 text-white"
                                : "bg-ember-100 text-ember-700 dark:bg-ember-500/15 dark:text-ember-400",
                            )}
                          >
                            <Check size={10} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <Button
                        onClick={() => onJoin(plan.name, billing)}
                        variant={plan.featured ? "primary" : "secondary"}
                        className="group w-full"
                      >
                        {plan.cta}
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Button>
                      <p className="mt-2 text-center text-[0.7rem] text-ink-500 dark:text-ink-400">{plan.note}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center text-xs text-ink-500 dark:text-ink-400">
            All prices include VAT. Rooms are charged per night. Call us on +254 712 345 678 to change or cancel a
            plan.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
