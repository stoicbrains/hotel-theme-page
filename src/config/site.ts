/**
 * Site content + booking configuration.
 * Template users: change names, copy, images and every booking URL here.
 * No component hard-codes a link.
 */

const img = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Saltwood House",
  tagline: "A quiet house by the sea",
  description:
    "Saltwood House is a small coastal retreat of eleven rooms, built for slow mornings, long tables and the sound of the tide.",
  location: "Coastal Road 14, Kerala, India",

  /* ---- Booking links (external) ---------------------------------------- */
  booking: {
    // Main booking engine. The booking bar appends ?checkin=&checkout=&guests=
    engineUrl: "https://booking.example.com/saltwood",
    phone: "+91 98765 43210",
    email: "stay@saltwoodhouse.com",
    whatsapp: "https://wa.me/919876543210",
    channels: [
      { label: "Book direct", href: "https://booking.example.com/saltwood" },
      { label: "Airbnb", href: "https://www.airbnb.com/" },
      { label: "Booking.com", href: "https://www.booking.com/" },
      { label: "Expedia", href: "https://www.expedia.com/" },
    ],
    giftVoucherUrl: "https://booking.example.com/saltwood/gift",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/#rooms" },
    { label: "Experiences", href: "/#experiences" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Pinterest", href: "https://pinterest.com/" },
    { label: "Tripadvisor", href: "https://tripadvisor.com/" },
  ],

  images: {
    hero: img("1613490493576-7fde63acd811", 2400),
    intro: img("1600596542815-ffad4c1539a9"),
    introDetail: img("1505693416388-ac5ce068fe85", 1200),
    band: img("1540541338287-41700207dee6", 2400),
    aboutHero: img("1600585154340-be6161a56a0c", 2400),
    aboutStory: img("1564501049412-61c2a3083791", 1400),
    aboutBand: img("1520250497591-112f2f40a3f4", 2400),
    contactHero: img("1542314831-068cd1dbfeeb", 2400),
    gallery: [
      img("1566073771259-6a8506099945", 1200),
      img("1584132967334-10e028bd69f7", 1200),
      img("1414235077428-338989a2e8c0", 1200),
      img("1544161515-4ab6ce6db874", 1200),
      img("1507652313519-d4e9174996dd", 1200),
      img("1445019980597-93fa8acb246c", 1200),
    ],
  },
} as const;

export type Room = {
  slug: string;
  name: string;
  summary: string;
  size: string;
  guests: number;
  bed: string;
  priceFrom: number;
  image: string;
  bookingUrl: string;
};

export const rooms: Room[] = [
  {
    slug: "garden-room",
    name: "Garden Room",
    summary: "Ground floor, linen and lime-plaster walls, a private terrace onto the frangipani garden.",
    size: "32 m²",
    guests: 2,
    bed: "King",
    priceFrom: 14500,
    image: img("1582719478250-c89cae4dc85b", 1400),
    bookingUrl: "https://booking.example.com/saltwood?room=garden-room",
  },
  {
    slug: "sea-suite",
    name: "Sea Suite",
    summary: "Corner suite with a deep soaking tub and floor-to-ceiling windows facing the water.",
    size: "54 m²",
    guests: 3,
    bed: "King + daybed",
    priceFrom: 24000,
    image: img("1590490360182-c33d57733427", 1400),
    bookingUrl: "https://booking.example.com/saltwood?room=sea-suite",
  },
  {
    slug: "loft",
    name: "The Loft",
    summary: "Top-floor hideaway under timber beams, with a reading nook and a rooftop shower.",
    size: "46 m²",
    guests: 2,
    bed: "King",
    priceFrom: 19500,
    image: img("1611892440504-42a792e24d32", 1400),
    bookingUrl: "https://booking.example.com/saltwood?room=loft",
  },
  {
    slug: "family-house",
    name: "Family House",
    summary: "Two bedrooms around a shared living room and a plunge pool, for families or friends.",
    size: "96 m²",
    guests: 5,
    bed: "King + 2 twins",
    priceFrom: 38000,
    image: img("1631049307264-da0ec9d70304", 1400),
    bookingUrl: "https://booking.example.com/saltwood?room=family-house",
  },
];

export const experiences = [
  { n: "01", title: "Morning swim", body: "Calm water before breakfast, towels and coffee waiting on the steps." },
  { n: "02", title: "The long table", body: "Dinner from the morning catch and the kitchen garden, served at one shared table." },
  { n: "03", title: "Slow spa", body: "Two treatment rooms, oils pressed locally, no clock on the wall." },
  { n: "04", title: "Backwater days", body: "A wooden boat, a packed lunch and the inland canals at their quietest." },
];

export const testimonials = [
  { quote: "The kind of place you stop checking your phone without noticing.", name: "Ananya R.", source: "Condé Nast Traveller" },
  { quote: "Eleven rooms, and every one of them feels like the best one.", name: "James P.", source: "Guest, March" },
  { quote: "Unhurried, beautiful, honest. We booked again before we left.", name: "Mira & Tom", source: "Guests, December" },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
