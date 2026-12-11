import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "../lib/utils";

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Features", id: "features" },
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Contact", id: "contact" },
];

type NavbarProps = {
  onLogin: () => void;
  onSignup: () => void;
};

export function Navbar({ onLogin, onSignup }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const marker = window.scrollY + 140;
      let current = "home";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= marker) current = link.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-all duration-300",
          scrolled || mobileOpen
            ? "border-b border-ink-200/70 bg-[#fbf8f4]/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0d0b09]/85"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <a href="#home" className="rounded-lg" aria-label="Beke Bar and Restaurant — home">
            <Logo />
          </a>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "page" : undefined}
                    className={cn(
                      "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      active === link.id
                        ? "text-ink-950 dark:text-white"
                        : "text-ink-600 hover:text-ink-950 dark:text-ink-400 dark:hover:text-white",
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-ember-500 transition-transform duration-300",
                        active === link.id ? "scale-x-100" : "scale-x-0",
                      )}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={onLogin}
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-100/80 hover:text-ink-950 sm:inline-flex dark:text-ink-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            >
              Login
            </button>
            <Button size="sm" onClick={onSignup} className="hidden sm:inline-flex">
              Sign Up
              <ArrowRight size={15} />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200/90 bg-white/80 text-ink-800 transition hover:bg-white lg:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-ink-100"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden",
          mobileOpen
            ? "max-h-[calc(100vh-72px)] overflow-y-auto border-b border-ink-200/70 bg-[#fbf8f4] shadow-xl dark:border-white/10 dark:bg-[#0d0b09]"
            : "hidden",
        )}
      >
        <nav aria-label="Mobile navigation" className="container-page py-5">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  aria-current={active === link.id ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition",
                    active === link.id
                      ? "bg-ember-50 text-ember-800 dark:bg-ember-500/10 dark:text-ember-300"
                      : "text-ink-700 hover:bg-ink-100/70 dark:text-ink-300 dark:hover:bg-white/5",
                  )}
                >
                  {link.label}
                  <ArrowRight size={16} className="opacity-50" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-200/70 pt-5 dark:border-white/10">
            <Button
              variant="secondary"
              onClick={() => {
                closeMenu();
                onLogin();
              }}
            >
              Login
            </Button>
            <Button
              onClick={() => {
                closeMenu();
                onSignup();
              }}
            >
              Sign Up
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-ink-500 dark:text-ink-400">
            Open daily · +254 712 345 678
          </p>
        </nav>
      </div>
    </header>
  );
}
