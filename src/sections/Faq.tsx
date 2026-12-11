import { useState } from "react";
import { ArrowRight, MessageCircleQuestion, Minus, Plus } from "lucide-react";
import { FAQS } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { cn } from "../lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-y border-ink-200/60 bg-white/60 py-20 sm:py-24 lg:py-28 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Good to know"
            title="Questions guests ask before they book."
            description="If you cannot find your answer here, call us. A real person answers the phone."
          />

          <div className="mt-8 rounded-2xl border border-ink-200/80 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
              <MessageCircleQuestion size={19} aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-sm font-semibold text-ink-950 dark:text-white">Still deciding?</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
              Tell us what you need and we will suggest the right table, room or menu.
            </p>
            <Button href="#contact" variant="secondary" size="sm" className="group mt-4">
              Ask our team
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <ul className="divide-y divide-ink-200/70 overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-soft dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.04]">
            {FAQS.map((item, index) => {
              const isOpen = open === index;
              return (
                <li key={item.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition hover:bg-ink-50/60 sm:px-6 dark:hover:bg-white/[0.03]"
                    >
                      <span
                        className={cn(
                          "text-[0.9375rem] font-semibold transition-colors",
                          isOpen ? "text-ember-800 dark:text-ember-300" : "text-ink-900 dark:text-ink-100",
                        )}
                      >
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-180 border-ember-600 bg-ember-600 text-white"
                            : "border-ink-200 text-ink-500 dark:border-white/15 dark:text-ink-400",
                        )}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pr-12 text-sm leading-relaxed text-ink-600 sm:px-6 dark:text-ink-400">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
