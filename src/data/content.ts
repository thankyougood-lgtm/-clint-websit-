export type Service = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  icon: "utensils" | "wine" | "bed" | "party" | "coffee";
  meta: string;
  ctaSubject: string;
};

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  featured?: boolean;
  features: string[];
  cta: string;
  note: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  accent: string;
};

export const CONTACT = {
  phone: "+254 712 345 678",
  phoneHref: "tel:+254712345678",
  email: "hello@bekebar.co.ke",
  emailHref: "mailto:hello@bekebar.co.ke",
  address: "Beke House, 24 Riverside Drive, Nairobi, Kenya",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Riverside+Drive+Nairobi",
};

export const HOURS = [
  { day: "Monday – Thursday", time: "11:00 – 23:00" },
  { day: "Friday – Saturday", time: "10:00 – 01:00" },
  { day: "Sunday", time: "10:00 – 22:00" },
  { day: "Kitchen closes", time: "1 hour before" },
];

export const SERVICES: Service[] = [
  {
    id: "dining",
    title: "Restaurant & Dining",
    tagline: "Kitchen",
    description:
      "A seasonal menu built around local farms and a wood-fired grill. Share a slow lunch, a family dinner or a quiet meal at the counter.",
    image: "/images/food-table.webp",
    imageAlt: "Grilled steak, vegetables and a cocktail on a warm wooden table",
    highlights: [
      "Seasonal menus that change every eight weeks",
      "Wood-fired grill and fresh coastal fish",
      "Vegetarian and vegan dishes on every menu",
      "Children's plates and high chairs available",
    ],
    icon: "utensils",
    meta: "Open daily from 11:00",
    ctaSubject: "Table reservation",
  },
  {
    id: "bar",
    title: "Bar & Drinks",
    tagline: "Bar",
    description:
      "Cocktails made from fresh fruit and house syrups, a short list of natural wines, and local beers on tap. Live music on Fridays.",
    image: "/images/bar-night.webp",
    imageAlt: "Warmly lit cocktail bar with a bartender pouring a drink",
    highlights: [
      "16 signature cocktails, mixed to order",
      "Low-alcohol and alcohol-free options",
      "Local craft beer and a curated wine list",
      "Live acoustic sets every Friday night",
    ],
    icon: "wine",
    meta: "Happy hour 17:00 – 19:00",
    ctaSubject: "Bar enquiry",
  },
  {
    id: "rooms",
    title: "Rooms & Suites",
    tagline: "Stay",
    description:
      "Twelve calm rooms above the restaurant. Linen sheets, strong showers, fast Wi-Fi and breakfast served until 11:00.",
    image: "/images/room-suite.webp",
    imageAlt: "Warm boutique hotel room with a linen bed and evening light",
    highlights: [
      "Twelve rooms, from classic to garden suite",
      "Breakfast included with every stay",
      "Late checkout on Sundays",
      "Quiet floors, desk space and fast Wi-Fi",
    ],
    icon: "bed",
    meta: "Check-in from 14:00",
    ctaSubject: "Room booking",
  },
  {
    id: "events",
    title: "Events & Private Hire",
    tagline: "Celebrate",
    description:
      "Birthdays, team dinners, weddings and launch nights. Our team plans the room, the menu and the timing so you can enjoy the evening.",
    image: "/images/private-event.webp",
    imageAlt: "Long private dining table set for a celebration with candles and string lights",
    highlights: [
      "Private dining room for up to 40 guests",
      "Garden terrace for up to 90 guests",
      "Set menus, canapés and a dedicated host",
      "Sound system, screen and projector on site",
    ],
    icon: "party",
    meta: "Book 14 days ahead",
    ctaSubject: "Event enquiry",
  },
  {
    id: "breakfast",
    title: "Coffee & Breakfast",
    tagline: "Morning",
    description:
      "Start early with single-origin coffee, fresh pastries and a full breakfast. The terrace opens at 07:30 on weekdays.",
    image: "/images/breakfast.webp",
    imageAlt: "Breakfast spread with fruit, pastries and coffee in morning light",
    highlights: [
      "Single-origin coffee, roasted weekly",
      "Full breakfast served until 11:00",
      "Fresh pastries baked in house",
      "Laptop-friendly terrace with sockets",
    ],
    icon: "coffee",
    meta: "Weekdays from 07:30",
    ctaSubject: "Breakfast booking",
  },
];

export const PLANS: Plan[] = [
  {
    id: "guest",
    name: "Guest",
    blurb: "For the first visit. No fee, no commitment.",
    monthly: 0,
    yearly: 0,
    features: [
      "Table booking by phone or web form",
      "Full food and bar menus",
      "Children's plates on request",
      "Card and mobile money accepted",
    ],
    cta: "Reserve a table",
    note: "Always free",
  },
  {
    id: "regular",
    name: "Regular",
    blurb: "For guests who come back. Priority, perks and a saved table.",
    monthly: 3500,
    yearly: 35000,
    featured: true,
    features: [
      "Priority table booking, 7 days ahead",
      "10% off food all week",
      "A welcome drink on every visit",
      "Two seats at member tasting nights",
      "10% off room stays",
    ],
    cta: "Join the Table Club",
    note: "Most chosen by our guests",
  },
  {
    id: "host",
    name: "Host",
    blurb: "For celebrations and regular guests who bring people together.",
    monthly: 9500,
    yearly: 95000,
    features: [
      "Everything in Regular",
      "One private dining booking each quarter",
      "Event planning with a dedicated host",
      "15% off food and rooms",
      "Late checkout on Sunday stays",
      "Two welcome drinks per visit",
    ],
    cta: "Talk to our host",
    note: "Best for families and teams",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Amina Wanjiru",
    role: "Regular guest, Kilimani",
    quote:
      "The grilled fish and the mango salad are the best I have had in Nairobi. The team remembers how I like my tea, and the terrace is calm enough for a real conversation.",
    rating: 5,
    accent: "from-ember-400 to-rose-400",
  },
  {
    id: 2,
    name: "Daniel Otieno",
    role: "Stayed in the Garden Suite",
    quote:
      "We booked one night and stayed three. The room was quiet, breakfast was fresh, and walking downstairs for dinner made the whole trip easy.",
    rating: 5,
    accent: "from-amber-400 to-ember-500",
  },
  {
    id: 3,
    name: "Priya Shah",
    role: "Birthday dinner, 22 guests",
    quote:
      "Beke planned the whole evening: the room, the menu, the timing. I did not check a single thing on the night. My guests still talk about the short ribs.",
    rating: 5,
    accent: "from-rose-400 to-orange-400",
  },
  {
    id: 4,
    name: "Mark & Lisa Brown",
    role: "Weekend visitors",
    quote:
      "A proper cocktail bar without the noise. We came for one drink after dinner and stayed for the live set. Fair prices and staff who know the menu.",
    rating: 4,
    accent: "from-teal-400 to-emerald-400",
  },
  {
    id: 5,
    name: "Grace Kimani",
    role: "Table Club member",
    quote:
      "I book lunch here twice a week. Priority booking means I always get my table by the window, and the loyalty discount adds up quickly.",
    rating: 5,
    accent: "from-violet-400 to-ember-400",
  },
];

export const FAQS = [
  {
    q: "Do I need a reservation?",
    a: "Walk-ins are welcome at the bar and on the terrace. For dinner in the restaurant we recommend booking one day ahead, and for groups of eight or more please book three days ahead so we can set the table properly.",
  },
  {
    q: "What are your opening hours?",
    a: "We open at 11:00 Monday to Thursday, 10:00 on Friday and Saturday, and 10:00 on Sunday. Last orders in the kitchen are one hour before closing. Breakfast is served from 07:30 on weekdays and 08:00 on weekends.",
  },
  {
    q: "Can you cater for dietary needs?",
    a: "Yes. Every menu has vegetarian and vegan dishes, and we can cook gluten-free meals. Please tell us about allergies when you book so the kitchen can prepare.",
  },
  {
    q: "How does the monthly membership work?",
    a: "Choose Regular or Host and pay monthly or for a full year. Your benefits start the same day. You can cancel before your next payment date by calling or emailing us, and there is no exit fee.",
  },
  {
    q: "Is there parking at Beke?",
    a: "We have free parking for 24 cars behind the building, with two accessible bays near the entrance. Our team can call a taxi or arrange a driver for the evening.",
  },
  {
    q: "Can I host a private event?",
    a: "Yes. Our private dining room seats 40 guests and the garden terrace holds 90. We can plan set menus, canapés, a sound system and a dedicated host. Contact us 14 days before your date.",
  },
];

export const PARTNERS = [
  "Savanna Fresh",
  "Highland Dairy",
  "Nairobi Coffee Co.",
  "Craft & Co. Brewing",
  "Riverside Greens",
];
