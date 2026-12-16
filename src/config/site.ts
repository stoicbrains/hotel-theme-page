/**
 * Site content + booking configuration.
 * Template users: change names, copy, images and every booking URL here.
 * No component hard-codes a link.
 */

/** Photos live in /public/photos. Swap a file there, or point a slot below at a different one. */
const photo = (file: string) => `/photos/${file}`;
/** Room photos, in carousel order. */
const room = (file: string) => `/photos/rooms/${file}`;

export const site = {
  name: "Hotel Satyam Residency",
  tagline: "A peaceful stay in sacred Ujjain",
  description:
    "Hotel Satyam Residency is a top-rated hotel in Ujjain, ranked among the top 10 on Booking.com, with comfortable rooms for pilgrims, families and travellers.",
  location: "1 Mahesh Vihar Colony, Ujjain - Indore Road, Ujjain, Madhya Pradesh, India",

  /* ---- Booking links (external) ---------------------------------------- */
  booking: {
    // External booking pages only. No booking happens on this site.
    phone: "+91 79740 80841",
    whatsapp: "https://wa.me/917974080841",
    channels: [
      { label: "MakeMyTrip", href: "https://www.makemytrip.com/hotels/hotel-details/?hotelId=202508051833019477&topHtlId=202508051833019477&city=CTXUJ&country=IN&locusId=CTXUJ&locusType=city&searchText=Hotel+satyam+residency&isPropSearch=T" },
      { label: "Booking.com", href: "https://www.booking.com/hotel/in/satyam-residency-ujjain.en-gb.html" },
      { label: "Goibibo", href: "https://www.goibibo.com/hotels/hotel-details/?searchText=Hotel%20satyam%20residency&locusId=CTXUJ&locusType=city&cityCode=CTXUJ&cc=IN&giHotelId=5728180808727355621&mmtId=202508051833019477&topHtlId=202508051833019477&sType=hotel" },
    ],
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/#rooms" },
    { label: "Nearby", href: "/#nearby" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  images: {
    hero: photo("room-swan-twin.jpg"),
    intro: photo("satyam-building-night.jpg"),
    introDetail: photo("room-red-twin-tv.jpg"),
    band: photo("room-red-double.jpg"),
    aboutHero: photo("room-swan-single.jpg"),
    aboutStory: photo("room-red-twin-tv.jpg"),
    aboutBand: photo("room-blue-single.jpg"),
    contactHero: photo("satyam-building-night.jpg"),
    gallery: [
      photo("room-red-bed-tv.jpg"),
      photo("room-blue-single.jpg"),
      photo("room-blue-twin-art.jpg"),
      photo("room-swan-single.jpg"),
      photo("room-red-twin-art.jpg"),
      photo("room-blue-twin.jpg"),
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
  /** First image is the cover. Add more for the arrow carousel. */
  images: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    summary: "A comfortable room with a queen bed, attached bathroom with jetspray, toiletries and towels, and a shaving mirror.",
    size: "100 sq ft (9 m²)",
    guests: 3,
    bed: "1 Queen bed",
    images: [room("deluxe-1.jpg"), room("deluxe-2.jpg"), room("deluxe-3.jpg")],
  },
  {
    slug: "triple-bedroom",
    name: "Triple Bedroom",
    summary: "Air-conditioned room with Wi-Fi, in-room dining, 24-hour room service and housekeeping.",
    size: "100 sq ft (9 m²)",
    guests: 3,
    bed: "1 Queen bed",
    images: [room("triple-1.jpg"), room("triple-2.jpg"), room("triple-3.jpg"), room("triple-4.jpg"), room("triple-5.jpg"), room("triple-6.jpg"), room("triple-7.jpg"), room("triple-8.jpg"), room("triple-9.jpg")],
  },
  {
    slug: "city-view-family-room",
    name: "City View Family Room",
    summary: "A larger city-view room for families, with Wi-Fi, mineral water, in-room dining and 24-hour room service.",
    size: "180 sq ft (17 m²)",
    guests: 4,
    bed: "2 Double beds",
    images: [room("cityview-1.jpg"), room("cityview-2.jpg"), room("cityview-3.jpg"), room("cityview-4.jpg"), room("cityview-5.jpg"), room("cityview-6.jpg"), room("cityview-7.jpg"), room("cityview-8.jpg"), room("cityview-9.jpg"), room("cityview-10.jpg")],
  },
];

export const nearby = [
  { n: "01", title: "Mahakaleshwar Temple", body: "One of the twelve Jyotirlingas and the spiritual heart of Ujjain, known for its early-morning Bhasma Aarti." },
  { n: "02", title: "Ram Ghat on the Shipra", body: "The riverfront ghat for a holy dip and the evening aarti, and a gathering place during the Simhastha Kumbh." },
  { n: "03", title: "Kal Bhairav Temple", body: "Dedicated to Kal Bhairav, the guardian of the city, and a regular stop on a pilgrimage to Ujjain." },
  { n: "04", title: "Harsiddhi Temple", body: "A revered Shakti Peetha, especially atmospheric when the lamp towers are lit in the evening." },
];
