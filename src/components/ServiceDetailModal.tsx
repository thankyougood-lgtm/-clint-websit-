import { ArrowRight, Check, Phone } from "lucide-react";
import type { Service } from "../data/content";
import { CONTACT } from "../data/content";
import { Modal } from "./Modal";
import { SmartImage } from "./SmartImage";
import { Button } from "./Button";

type ServiceDetailModalProps = {
  service: Service | null;
  onClose: () => void;
  onBook: (service: Service) => void;
};

export function ServiceDetailModal({ service, onClose, onBook }: ServiceDetailModalProps) {
  return (
    <Modal
      open={Boolean(service)}
      onClose={onClose}
      title={service?.title ?? "Service"}
      description={service?.meta}
      size="lg"
    >
      {service && (
        <div>
          <div className="overflow-hidden rounded-2xl">
            <div className="aspect-[16/9]">
              <SmartImage
                src={service.image}
                alt={service.imageAlt}
                sizes="(max-width: 640px) 100vw, 640px"
                className="transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-700 dark:text-ink-300">
            {service.description}
          </p>

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
            What is included
          </h3>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl border border-ink-200/70 bg-white p-3 text-sm text-ink-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-300"
              >
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ember-100 text-ember-700 dark:bg-ember-500/15 dark:text-ember-400">
                  <Check size={10} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 border-t border-ink-200/70 pt-6 sm:flex-row dark:border-white/10">
            <Button onClick={() => onBook(service)} className="group flex-1">
              Enquire about {service.tagline.toLowerCase()}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            <Button href={CONTACT.phoneHref} variant="secondary">
              <Phone size={16} aria-hidden="true" />
              Call the team
            </Button>
          </div>
          <p className="mt-3 text-center text-xs text-ink-500 dark:text-ink-400 sm:text-left">
            We answer every enquiry within one working day.
          </p>
        </div>
      )}
    </Modal>
  );
}
