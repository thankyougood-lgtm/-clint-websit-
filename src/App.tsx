import { useCallback, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { ServiceDetailModal } from "./components/ServiceDetailModal";
import { AuthModal, type AuthMode } from "./components/AuthModal";
import { LegalModal, type LegalType } from "./components/LegalModal";
import { SERVICES, type Service } from "./data/content";
import { scrollToId } from "./lib/utils";
import { Hero } from "./sections/Hero";
import { Trust } from "./sections/Trust";
import { Features } from "./sections/Features";
import { HowItWorks } from "./sections/HowItWorks";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Stats } from "./sections/Stats";
import { Testimonials } from "./sections/Testimonials";
import { Pricing } from "./sections/Pricing";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";

export default function App() {
  const [service, setService] = useState<Service | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [legal, setLegal] = useState<LegalType | null>(null);
  const [booking, setBooking] = useState({ subject: "Table reservation", token: 0 });

  const requestBooking = useCallback((subject: string) => {
    setService(null);
    setAuthMode(null);
    setLegal(null);
    setBooking((current) => ({ subject, token: current.token + 1 }));
    window.setTimeout(() => scrollToId("contact"), 120);
  }, []);

  const openService = useCallback((id: string) => {
    setService(SERVICES.find((item) => item.id === id) ?? null);
  }, []);

  const openLegal = (type: LegalType) => {
    setAuthMode(null);
    setLegal(type);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lg dark:focus:bg-white dark:focus:text-ink-950"
      >
        Skip to main content
      </a>

      <Navbar onLogin={() => setAuthMode("login")} onSignup={() => setAuthMode("signup")} />

      <main id="main">
        <Hero onBook={() => requestBooking("Table reservation")} />
        <Trust />
        <Features />
        <HowItWorks />
        <About />
        <Services onOpenService={openService} />
        <Stats />
        <Testimonials />
        <Pricing onJoin={(plan) => requestBooking(plan === "Guest" ? "Table reservation" : "Table Club membership")} />
        <Faq />
        <Contact presetSubject={booking.subject} presetToken={booking.token} />
      </main>

      <Footer onLegal={openLegal} onService={openService} />

      <ServiceDetailModal
        service={service}
        onClose={() => setService(null)}
        onBook={(item) => requestBooking(item.ctaSubject)}
      />
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitch={(mode) => setAuthMode(mode)}
        onLegal={openLegal}
      />
      <LegalModal type={legal} onClose={() => setLegal(null)} />
    </div>
  );
}
