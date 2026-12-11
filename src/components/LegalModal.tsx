import { CONTACT } from "../data/content";
import { Modal } from "./Modal";

export type LegalType = "privacy" | "terms";

const UPDATED = "1 December 2026";

type Section = { heading: string; body: string[] };

const PRIVACY: Section[] = [
  {
    heading: "1. What we collect",
    body: [
      "When you send a booking or enquiry we collect your name, email address, phone number if you give it, and the details of your request. If you join the Table Club we also keep a record of your plan and visit preferences.",
      "Our website does not process payments. Card details are taken on site by our payment terminal and are never stored on this website.",
    ],
  },
  {
    heading: "2. Why we use your data",
    body: [
      "We use your details to confirm bookings, answer your questions, prepare for dietary needs, and manage your membership. With your consent, we send occasional news about menus and events. You can stop these messages at any time.",
    ],
  },
  {
    heading: "3. How long we keep it",
    body: [
      "Booking records are kept for 12 months so we can look after returning guests. Membership records are kept while your plan is active and for 24 months after it ends, for accounting and tax purposes.",
    ],
  },
  {
    heading: "4. Who we share it with",
    body: [
      "We never sell your data. We share only what is needed with our booking system, email provider and accountant, and only to run the restaurant, bar and rooms. We may disclose information if the law requires it.",
    ],
  },
  {
    heading: "5. Your choices",
    body: [
      "You may ask us for a copy of your data, ask us to correct it, or ask us to delete it. Email hello@bekebar.co.ke and we will respond within 14 days. You may also complain to the Office of the Data Protection Commissioner in Kenya.",
    ],
  },
  {
    heading: "6. Cookies",
    body: [
      "This website stores a single preference in your browser: your choice of light or dark theme. It is not shared with anyone. We do not use advertising cookies.",
    ],
  },
  {
    heading: "7. Security",
    body: [
      "Access to guest records is limited to team members who need it. Our systems are password protected and backed up. If a breach affects your data, we will tell you without undue delay.",
    ],
  },
];

const TERMS: Section[] = [
  {
    heading: "1. About these terms",
    body: [
      "These terms apply when you use this website, book a table, book a room or join the Table Club at Beke Bar and Restaurant, Beke House, 24 Riverside Drive, Nairobi. By booking you accept them.",
    ],
  },
  {
    heading: "2. Tables and bookings",
    body: [
      "A table request is a request, not a confirmed booking. We confirm by phone or email. Tables are held for 20 minutes after the booked time. For groups of eight or more we may ask for a deposit, which we will explain in writing first.",
    ],
  },
  {
    heading: "3. Rooms",
    body: [
      "Check-in is from 14:00 and checkout is by 11:00. A valid ID is required at check-in. The room rate includes breakfast. We ask for card details on arrival as security for the room, and lodge a hold of one night's rate.",
    ],
  },
  {
    heading: "4. Changes and cancellations",
    body: [
      "Table bookings may be changed or cancelled free of charge up to four hours before the booking. Room bookings may be cancelled free of charge up to 48 hours before check-in; later cancellations are charged the first night. Event bookings have their own written terms.",
    ],
  },
  {
    heading: "5. Membership",
    body: [
      "Table Club plans are monthly or yearly and start on the day we confirm your payment. Benefits apply to the named member and one guest. You may cancel before your next payment date by calling or emailing us. We do not refund a period already paid.",
      "We may change member benefits with 30 days' notice. If a benefit is removed, you may cancel and we will refund the unused part of your yearly fee.",
    ],
  },
  {
    heading: "6. Prices and payment",
    body: [
      "All prices on this website are in Kenyan shillings and include VAT. We accept card, M-Pesa and cash. Prices for food and rooms may change; the price we confirm for your booking applies to that booking.",
    ],
  },
  {
    heading: "7. Conduct and safety",
    body: [
      "We want every guest to feel comfortable. We may refuse service or ask a guest to leave for abusive behaviour, excessive drinking, or damage to property. Guests are responsible for the cost of damage they cause.",
      "Only guests registered to a room may stay in that room overnight. Smoking is not permitted inside the building.",
    ],
  },
  {
    heading: "8. Allergens",
    body: [
      "Our kitchen handles nuts, dairy, gluten, eggs, fish and shellfish. We take allergies seriously and will explain how a dish is made, but we cannot guarantee a completely allergen-free environment. Please tell us about allergies before you order.",
    ],
  },
  {
    heading: "9. Liability",
    body: [
      "We take care of our guests' property, but we are not liable for items left unattended. Items found are kept for 30 days. Our liability for any claim is limited to the amount you paid for the booking, except where the law says otherwise.",
    ],
  },
  {
    heading: "10. Changes to these terms",
    body: [
      "We may update these terms from time to time. The date at the top of this page shows the latest version. Terms in force when you book apply to that booking.",
    ],
  },
  {
    heading: "11. Contact and law",
    body: [
      "Questions about these terms: hello@bekebar.co.ke or +254 712 345 678. These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction over any dispute.",
    ],
  },
];

const COPY = {
  privacy: {
    title: "Privacy Policy",
    description: `Last updated ${UPDATED} · How Beke handles your information`,
    sections: PRIVACY,
  },
  terms: {
    title: "Terms & Conditions",
    description: `Last updated ${UPDATED} · Bookings, rooms, membership and more`,
    sections: TERMS,
  },
};

export function LegalModal({ type, onClose }: { type: LegalType | null; onClose: () => void }) {
  const content = type ? COPY[type] : COPY.privacy;
  return (
    <Modal open={Boolean(type)} onClose={onClose} title={content.title} description={content.description} size="lg">
      <div className="space-y-6">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <div className="rounded-2xl border border-ember-200/70 bg-ember-50/70 p-4 dark:border-ember-400/20 dark:bg-ember-500/10">
          <p className="text-sm font-semibold text-ink-950 dark:text-white">Questions?</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
            Write to{" "}
            <a href={CONTACT.emailHref} className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400">
              {CONTACT.email}
            </a>{" "}
            or call{" "}
            <a href={CONTACT.phoneHref} className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400">
              {CONTACT.phone}
            </a>
            . Our team is happy to explain anything on this page.
          </p>
        </div>
      </div>
    </Modal>
  );
}
