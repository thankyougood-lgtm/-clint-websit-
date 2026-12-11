import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Twitter } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./Navbar";
import { CONTACT, HOURS, SERVICES } from "../data/content";

type FooterProps = {
  onLegal: (type: "privacy" | "terms") => void;
  onService: (id: string) => void;
};

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook },
  { label: "X", href: "https://x.com/", icon: Twitter },
  { label: "WhatsApp", href: "https://wa.me/254712345678", icon: MessageCircle },
];

export function Footer({ onLegal, onService }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-ember-600/20 blur-[100px]"
        aria-hidden="true"
      />
      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Beke Bar and Restaurant — home">
              <Logo tone="light" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
              A warm table, a good drink and a quiet room in the heart of Nairobi. Beke has welcomed guests
              since 2013.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Beke on ${social.label}`}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink-300 transition hover:-translate-y-0.5 hover:border-ember-400/40 hover:bg-ember-500/10 hover:text-ember-300"
                >
                  <social.icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-ink-400 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">What we offer</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onService(service.id)}
                    className="text-left text-ink-400 transition hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Visit us</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-400">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-ember-400" aria-hidden="true" />
                <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer noopener" className="hover:text-white">
                  {CONTACT.address}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-ember-400" aria-hidden="true" />
                <a href={CONTACT.phoneHref} className="hover:text-white">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-ember-400" aria-hidden="true" />
                <a href={CONTACT.emailHref} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock size={16} className="mt-0.5 shrink-0 text-ember-400" aria-hidden="true" />
                <span>{HOURS[0].time} Mon–Thu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Beke Bar and Restaurant. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" onClick={() => onLegal("privacy")} className="transition hover:text-white">
              Privacy Policy
            </button>
            <button type="button" onClick={() => onLegal("terms")} className="transition hover:text-white">
              Terms &amp; Conditions
            </button>
            <span className="hidden text-ink-700 sm:inline">•</span>
            <span>Made with care in Nairobi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
