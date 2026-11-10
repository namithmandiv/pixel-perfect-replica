// Sample journeys. All text, prices and itineraries are placeholders for the client to replace.
// Edit this file to add, remove or change journeys — the pages read everything from here.
import sigiriya from "@/assets/hero-sigiriya.jpg";
import nineArch from "@/assets/hero-nine-arch.jpg";
import beach from "@/assets/hero-beach.jpg";
import tea from "@/assets/tea-hills.jpg";
import leopard from "@/assets/leopard-yala.jpg";
import elephants from "@/assets/elephants.jpg";
import galle from "@/assets/galle-fort.jpg";
import kandy from "@/assets/kandyan-dance.jpg";
import villa from "@/assets/stay-villa.jpg";
import ayurveda from "@/assets/ayurveda.jpg";
import honeymoon from "@/assets/honeymoon.jpg";
import dambulla from "@/assets/dambulla.jpg";
import train from "@/assets/train.jpg";
import whale from "@/assets/whale.jpg";
import bird from "@/assets/bird.jpg";
import heritage from "@/assets/stay-heritage.jpg";
import boutique from "@/assets/stay-boutique.jpg";
import nature from "@/assets/stay-nature.jpg";
import jaffna from "@/assets/jaffna.jpg";

import type { StyleKey } from "./styles";

export type Inclusion = "hotel" | "transport" | "guide" | "breakfast" | "safari" | "train";

export const inclusionLabels: Record<Inclusion, string> = {
  hotel: "Hotel",
  transport: "Private transport",
  guide: "Guide",
  breakfast: "Breakfast",
  safari: "Safari",
  train: "Train",
};

export interface ItineraryDay {
  day: string;
  location: string;
  highlights: string[];
  overnight: string;
  meals: string;
}

export interface JourneyImage {
  src: string;
  alt: string;
}

export interface Journey {
  slug: string;
  title: string;
  tagline: string;
  badge: string;
  styles: StyleKey[];
  /** Number of days, or null for flexible-length journeys. */
  days: number | null;
  durationLabel: string;
  route: string[];
  inclusions: Inclusion[];
  description: string;
  overview: string[];
  /** Indicative "from" price in USD per person, twin share. null shows "Price on request". */
  priceFrom: number | null;
  images: JourneyImage[];
  itinerary: ItineraryDay[];
  accommodation: { place: string; stay: string; note: string }[];
  included: string[];
  excluded: string[];
  importantInfo: string[];
  cancellation: string[];
  featured: boolean;
}

const commonExcluded = [
  "International flights",
  "Sri Lanka ETA / visa fees",
  "Travel insurance (strongly recommended)",
  "Lunches and dinners unless stated",
  "Tips, drinks and personal expenses",
];

const commonImportant = [
  "Some sites involve stairs, uneven paths or climbs in heat; let us know about any mobility needs.",
  "Modest dress (shoulders and knees covered) is required at temples.",
  "All hotels, activities and train seats are subject to availability at the time of booking.",
  "Itineraries can be adjusted to your pace, interests and travel dates.",
];

const commonCancellation = [
  "Placeholder terms — the final cancellation policy will be confirmed in your written quotation.",
  "Some hotels, safaris and train seats have their own non-refundable conditions, which we will flag before you pay.",
  "We recommend travel insurance that covers cancellation from the moment you confirm.",
];

export const journeys: Journey[] = [
  {
    slug: "island-highlights",
    title: "Island Highlights",
    tagline: "The essential Sri Lanka, beautifully paced.",
    badge: "Private Tour",
    styles: ["culture", "beach", "family"],
    days: 7,
    durationLabel: "7 days / 6 nights",
    route: ["Negombo", "Sigiriya", "Kandy", "Nuwara Eliya", "Galle"],
    inclusions: ["hotel", "transport", "guide", "breakfast", "train"],
    description:
      "Rock fortresses, temple cities, misty tea country and the old Dutch fort at Galle — a first taste of the island with time to breathe.",
    overview: [
      "A balanced first journey that strings together Sri Lanka's best-known sights with a private chauffeur-guide and handpicked stays.",
      "Climb Sigiriya at dawn, watch the evening ceremony in Kandy, ride the hill-country train and finish with sunsets on the Galle Fort ramparts.",
    ],
    priceFrom: 1450,
    images: [
      { src: sigiriya, alt: "Sigiriya rock fortress rising above misty jungle at sunrise" },
      { src: kandy, alt: "Kandyan dancers performing outside the Temple of the Tooth" },
      { src: tea, alt: "A tea picker working on a hillside estate" },
      { src: galle, alt: "Galle Fort lighthouse at sunset" },
    ],
    itinerary: [
      {
        day: "Day 1",
        location: "Negombo",
        highlights: ["Meet & greet at the airport", "Sunset by the lagoon", "Welcome briefing with your chauffeur-guide"],
        overnight: "Boutique hotel, Negombo",
        meals: "—",
      },
      {
        day: "Day 2",
        location: "Sigiriya",
        highlights: ["Drive into the Cultural Triangle", "Dambulla cave temple", "Village walk at golden hour"],
        overnight: "Nature lodge, Sigiriya",
        meals: "Breakfast",
      },
      {
        day: "Day 3",
        location: "Sigiriya & Polonnaruwa",
        highlights: ["Early climb of Sigiriya Rock", "Cycle the ancient city of Polonnaruwa", "Optional elephant safari"],
        overnight: "Nature lodge, Sigiriya",
        meals: "Breakfast",
      },
      {
        day: "Day 4",
        location: "Kandy",
        highlights: ["Spice garden visit en route", "Temple of the Tooth Relic", "Kandyan dance performance"],
        overnight: "Heritage hotel, Kandy",
        meals: "Breakfast",
      },
      {
        day: "Day 5",
        location: "Nuwara Eliya",
        highlights: ["Scenic train through the hills", "Tea factory tour and tasting", "Evening by the fire"],
        overnight: "Tea planter's bungalow",
        meals: "Breakfast",
      },
      {
        day: "Day 6",
        location: "Galle",
        highlights: ["Descend to the south coast", "Stroll the Galle Fort ramparts", "Sunset at the lighthouse"],
        overnight: "Boutique hotel, Galle Fort",
        meals: "Breakfast",
      },
      {
        day: "Day 7",
        location: "Departure",
        highlights: ["Leisurely morning", "Private transfer to the airport"],
        overnight: "—",
        meals: "Breakfast",
      },
    ],
    accommodation: [
      { place: "Negombo", stay: "Boutique lagoon hotel", note: "Or similar" },
      { place: "Sigiriya", stay: "Nature lodge with jungle views", note: "Or similar" },
      { place: "Kandy", stay: "Heritage hotel above the lake", note: "Or similar" },
      { place: "Nuwara Eliya", stay: "Restored tea planter's bungalow", note: "Or similar" },
      { place: "Galle", stay: "Boutique hotel inside the fort", note: "Or similar" },
    ],
    included: [
      "6 nights' accommodation with breakfast",
      "Private air-conditioned vehicle with English-speaking chauffeur-guide",
      "Reserved train seats (subject to availability)",
      "Airport meet & greet and transfers",
      "24/7 local support while you travel",
    ],
    excluded: [...commonExcluded, "Entrance fees to sites (can be added on request)"],
    importantInfo: commonImportant,
    cancellation: commonCancellation,
    featured: true,
  },
  {
    slug: "wild-sri-lanka",
    title: "Wild Sri Lanka",
    tagline: "Leopards, elephants and blue whales.",
    badge: "Wildlife",
    styles: ["wildlife", "birding", "adventure", "family"],
    days: 8,
    durationLabel: "8 days / 7 nights",
    route: ["Colombo", "Wilpattu", "Minneriya", "Udawalawe", "Yala", "Mirissa"],
    inclusions: ["hotel", "transport", "guide", "breakfast", "safari"],
    description:
      "Track leopards in Wilpattu and Yala, watch elephant herds gather at Minneriya and head out to sea in search of blue whales.",
    overview: [
      "Designed for wildlife lovers, this route visits four national parks with experienced naturalist guides and comfortable safari camps.",
      "Game drives are timed for the best light and sightings, with whale watching off Mirissa in season.",
    ],
    priceFrom: 1890,
    images: [
      { src: leopard, alt: "A leopard resting on a rock in golden light" },
      { src: elephants, alt: "A herd of elephants walking by a lake" },
      { src: bird, alt: "A kingfisher perched over a wetland" },
      { src: whale, alt: "A whale's tail rising from the ocean off Mirissa" },
    ],
    itinerary: [
      { day: "Day 1", location: "Colombo", highlights: ["Arrival and transfer", "Evening briefing with your naturalist"], overnight: "City hotel, Colombo", meals: "—" },
      { day: "Day 2", location: "Wilpattu", highlights: ["Drive north to Wilpattu", "Afternoon game drive among the villus (lakes)"], overnight: "Safari camp, Wilpattu", meals: "Breakfast, dinner" },
      { day: "Day 3", location: "Wilpattu", highlights: ["Full-day leopard tracking", "Picnic lunch in the park"], overnight: "Safari camp, Wilpattu", meals: "All meals" },
      { day: "Day 4", location: "Minneriya", highlights: ["Transfer to the Cultural Triangle", "The elephant gathering (seasonal)"], overnight: "Eco lodge, Habarana", meals: "Breakfast" },
      { day: "Day 5", location: "Udawalawe", highlights: ["Elephant Transit Home feeding", "Afternoon jeep safari"], overnight: "Nature lodge, Udawalawe", meals: "Breakfast" },
      { day: "Day 6", location: "Yala", highlights: ["Dawn safari in Yala", "Sloth bear and crocodile spotting"], overnight: "Luxury tented camp, Yala", meals: "Breakfast, dinner" },
      { day: "Day 7", location: "Mirissa", highlights: ["Whale watching at sunrise (Nov–Apr)", "Afternoon on the beach"], overnight: "Beach hotel, Mirissa", meals: "Breakfast" },
      { day: "Day 8", location: "Departure", highlights: ["Expressway transfer to the airport"], overnight: "—", meals: "Breakfast" },
    ],
    accommodation: [
      { place: "Wilpattu", stay: "Tented safari camp", note: "Or similar" },
      { place: "Habarana", stay: "Eco lodge near Minneriya", note: "Or similar" },
      { place: "Yala", stay: "Luxury tented camp", note: "Or similar" },
      { place: "Mirissa", stay: "Beachfront hotel", note: "Or similar" },
    ],
    included: [
      "7 nights' accommodation, meals as listed",
      "Private vehicle and chauffeur-guide throughout",
      "Five jeep safaris with park naturalists",
      "Whale-watching excursion (seasonal)",
      "All park entrance fees on listed safaris",
    ],
    excluded: commonExcluded,
    importantInfo: [
      "Wildlife sightings are never guaranteed — we time drives for the best chances.",
      "Some parks close for part of the year (e.g. Yala usually in September); we will advise on dates.",
      ...commonImportant.slice(2),
    ],
    cancellation: commonCancellation,
    featured: true,
  },
  {
    slug: "tea-country-and-coast",
    title: "Tea Country & Coast",
    tagline: "Misty hills by train, then the sea.",
    badge: "Small Group",
    styles: ["adventure", "beach", "culture"],
    days: 9,
    durationLabel: "9 days / 8 nights",
    route: ["Kandy", "Nuwara Eliya", "Ella", "Yala", "Mirissa", "Galle"],
    inclusions: ["hotel", "transport", "guide", "breakfast", "train", "safari"],
    description:
      "Ride the famous blue train through tea estates, hike Ella's peaks and unwind on the golden beaches of the south.",
    overview: [
      "A journey of contrasts — cool tea country with colonial bungalows and waterfalls, followed by safari and the sunny south coast.",
      "Includes the classic Kandy to Ella train, a sunrise hike and plenty of unhurried beach time.",
    ],
    priceFrom: 1650,
    images: [
      { src: nineArch, alt: "The blue train crossing Nine Arch Bridge in Ella" },
      { src: train, alt: "A traveller leaning out of the train door in tea country" },
      { src: heritage, alt: "A heritage tea planter's bungalow in the mist" },
      { src: beach, alt: "Palm trees over a turquoise bay" },
    ],
    itinerary: [
      { day: "Day 1", location: "Kandy", highlights: ["Arrival and drive to Kandy", "Royal Botanical Gardens"], overnight: "Boutique hotel, Kandy", meals: "—" },
      { day: "Day 2", location: "Nuwara Eliya", highlights: ["Train to Nanu Oya", "Tea estate walk and tasting"], overnight: "Planter's bungalow", meals: "Breakfast" },
      { day: "Day 3", location: "Horton Plains", highlights: ["World's End hike at dawn", "Afternoon at leisure"], overnight: "Planter's bungalow", meals: "Breakfast" },
      { day: "Day 4", location: "Ella", highlights: ["Scenic train to Ella", "Nine Arch Bridge"], overnight: "Hillside hotel, Ella", meals: "Breakfast" },
      { day: "Day 5", location: "Ella", highlights: ["Little Adam's Peak sunrise", "Ravana Falls"], overnight: "Hillside hotel, Ella", meals: "Breakfast" },
      { day: "Day 6", location: "Yala", highlights: ["Descend to the lowlands", "Afternoon safari"], overnight: "Safari lodge, Yala", meals: "Breakfast, dinner" },
      { day: "Day 7", location: "Mirissa", highlights: ["Coastal drive", "Beach afternoon"], overnight: "Beach hotel, Mirissa", meals: "Breakfast" },
      { day: "Day 8", location: "Galle", highlights: ["Galle Fort walking tour", "Sunset on the ramparts"], overnight: "Fort hotel, Galle", meals: "Breakfast" },
      { day: "Day 9", location: "Departure", highlights: ["Transfer to the airport"], overnight: "—", meals: "Breakfast" },
    ],
    accommodation: [
      { place: "Kandy", stay: "Boutique hillside hotel", note: "Or similar" },
      { place: "Nuwara Eliya", stay: "Tea planter's bungalow", note: "Or similar" },
      { place: "Ella", stay: "Hillside hotel with valley views", note: "Or similar" },
      { place: "Yala", stay: "Safari lodge", note: "Or similar" },
      { place: "Mirissa & Galle", stay: "Beach hotel and fort boutique hotel", note: "Or similar" },
    ],
    included: [
      "8 nights' accommodation with breakfast",
      "Small-group travel (max. 12) with a dedicated tour leader",
      "Reserved train seats (subject to availability)",
      "One jeep safari in Yala",
      "Galle Fort walking tour",
    ],
    excluded: commonExcluded,
    importantInfo: [
      "The Horton Plains hike is around 9 km on uneven ground.",
      ...commonImportant,
    ],
    cancellation: commonCancellation,
    featured: true,
  },
  {
    slug: "private-celebration-escape",
    title: "Private Celebration Escape",
    tagline: "For honeymoons, anniversaries and milestones.",
    badge: "Honeymoon",
    styles: ["honeymoon", "beach", "wellness"],
    days: null,
    durationLabel: "Flexible length",
    route: ["Colombo", "Sigiriya", "Ella", "South Coast villa"],
    inclusions: ["hotel", "transport", "breakfast"],
    description:
      "Romantic hideaways, private dinners and slow days by the ocean — built entirely around the two of you.",
    overview: [
      "A fully tailor-made escape. Tell us the occasion and how you like to travel, and we'll design a journey of private moments and beautiful places.",
      "Typical highlights include a sunrise balloon flight, a candlelit dinner in the tea hills and a private villa on the south coast.",
    ],
    priceFrom: null,
    images: [
      { src: honeymoon, alt: "A couple walking hand in hand on a beach at sunset" },
      { src: villa, alt: "An infinity pool overlooking the ocean at a private villa" },
      { src: boutique, alt: "A lantern-lit boutique hotel courtyard" },
      { src: ayurveda, alt: "A couple's Ayurveda treatment room" },
    ],
    itinerary: [
      { day: "Arrival", location: "Colombo", highlights: ["VIP airport welcome", "Private transfer to your first stay"], overnight: "Boutique hotel", meals: "—" },
      { day: "Days 2–3", location: "Sigiriya", highlights: ["Hot-air balloon at sunrise (seasonal)", "Private jungle dinner"], overnight: "Luxury lodge with plunge pool", meals: "Breakfast" },
      { day: "Days 4–5", location: "Ella", highlights: ["First-class train journey", "Couple's spa ritual"], overnight: "Hilltop retreat", meals: "Breakfast" },
      { day: "Days 6+", location: "South Coast", highlights: ["Private villa with chef", "Sunset catamaran cruise"], overnight: "Private beach villa", meals: "Breakfast" },
    ],
    accommodation: [
      { place: "Sigiriya", stay: "Luxury lodge with private plunge pool", note: "Or similar" },
      { place: "Ella", stay: "Hilltop retreat", note: "Or similar" },
      { place: "South Coast", stay: "Private villa with staff", note: "Or similar" },
    ],
    included: [
      "Accommodation with breakfast",
      "Private vehicle and chauffeur throughout",
      "Celebration touches arranged with each hotel",
      "24/7 local support",
    ],
    excluded: commonExcluded,
    importantInfo: commonImportant,
    cancellation: commonCancellation,
    featured: true,
  },
  {
    slug: "culture-and-heritage-trail",
    title: "Culture & Heritage Trail",
    tagline: "2,500 years of kingdoms, temples and faith.",
    badge: "Private Tour",
    styles: ["culture", "ramayana"],
    days: 10,
    durationLabel: "10 days / 9 nights",
    route: ["Negombo", "Anuradhapura", "Jaffna", "Sigiriya", "Polonnaruwa", "Kandy", "Colombo"],
    inclusions: ["hotel", "transport", "guide", "breakfast"],
    description:
      "From the sacred city of Anuradhapura to the Tamil north and the hill capital of Kandy — Sri Lanka's story, told on the ground.",
    overview: [
      "A deeper journey for travellers curious about history, faith and architecture, with expert local guides at each site.",
      "Includes the rarely visited north around Jaffna, plus all five UNESCO-listed cultural sites in the island's heartland.",
    ],
    priceFrom: 1980,
    images: [
      { src: dambulla, alt: "Rows of Buddha statues inside Dambulla cave temple" },
      { src: jaffna, alt: "The golden tower of Nallur temple in Jaffna" },
      { src: sigiriya, alt: "Sigiriya rock fortress at sunrise" },
      { src: kandy, alt: "Kandyan dancers in traditional costume" },
    ],
    itinerary: [
      { day: "Day 1", location: "Negombo", highlights: ["Arrival and rest"], overnight: "Boutique hotel, Negombo", meals: "—" },
      { day: "Day 2", location: "Anuradhapura", highlights: ["Sacred Bodhi tree", "Great stupas by bicycle"], overnight: "Heritage hotel", meals: "Breakfast" },
      { day: "Day 3", location: "Jaffna", highlights: ["Drive north via Elephant Pass", "Nallur Kandaswamy temple"], overnight: "Colonial villa, Jaffna", meals: "Breakfast" },
      { day: "Day 4", location: "Jaffna", highlights: ["Jaffna Fort and market", "Island hop to Nainativu"], overnight: "Colonial villa, Jaffna", meals: "Breakfast" },
      { day: "Day 5", location: "Sigiriya", highlights: ["Return south", "Evening village experience"], overnight: "Nature lodge, Sigiriya", meals: "Breakfast" },
      { day: "Day 6", location: "Sigiriya", highlights: ["Sigiriya Rock", "Dambulla cave temple"], overnight: "Nature lodge, Sigiriya", meals: "Breakfast" },
      { day: "Day 7", location: "Polonnaruwa", highlights: ["Medieval capital with a historian", "Gal Vihara rock carvings"], overnight: "Nature lodge, Sigiriya", meals: "Breakfast" },
      { day: "Day 8", location: "Kandy", highlights: ["Aluvihare rock temple", "Temple of the Tooth evening puja"], overnight: "Heritage hotel, Kandy", meals: "Breakfast" },
      { day: "Day 9", location: "Colombo", highlights: ["Ramayana sites en route (optional)", "Colombo city walk"], overnight: "Boutique hotel, Colombo", meals: "Breakfast" },
      { day: "Day 10", location: "Departure", highlights: ["Transfer to the airport"], overnight: "—", meals: "Breakfast" },
    ],
    accommodation: [
      { place: "Anuradhapura", stay: "Heritage hotel", note: "Or similar" },
      { place: "Jaffna", stay: "Restored colonial villa", note: "Or similar" },
      { place: "Sigiriya", stay: "Nature lodge", note: "Or similar" },
      { place: "Kandy & Colombo", stay: "Heritage and boutique hotels", note: "Or similar" },
    ],
    included: [
      "9 nights' accommodation with breakfast",
      "Private vehicle with chauffeur-guide",
      "Specialist site guides at major monuments",
      "Airport transfers",
    ],
    excluded: [...commonExcluded, "Entrance fees to sites (can be added on request)"],
    importantInfo: commonImportant,
    cancellation: commonCancellation,
    featured: false,
  },
  {
    slug: "wellness-and-ayurveda-retreat",
    title: "Wellness & Ayurveda Retreat",
    tagline: "Rest, restore and return renewed.",
    badge: "Wellness",
    styles: ["wellness", "beach"],
    days: 7,
    durationLabel: "7 days / 6 nights",
    route: ["Colombo", "Ayurveda retreat", "Bentota"],
    inclusions: ["hotel", "transport", "breakfast"],
    description:
      "Daily treatments guided by an Ayurvedic doctor, yoga at sunrise and nourishing food in a tranquil garden retreat.",
    overview: [
      "A restorative week based at a respected Ayurveda retreat, with a personal consultation and a treatment plan tailored to you.",
      "Finish with a couple of quiet nights by the ocean before your flight home.",
    ],
    priceFrom: 1350,
    images: [
      { src: ayurveda, alt: "An Ayurveda treatment room with herbal oils" },
      { src: nature, alt: "A rainforest lodge deck surrounded by mist" },
      { src: villa, alt: "An infinity pool overlooking the sea" },
      { src: tea, alt: "Rolling tea plantation hills" },
    ],
    itinerary: [
      { day: "Day 1", location: "Arrival", highlights: ["Private transfer to the retreat", "Welcome herbal tea"], overnight: "Ayurveda retreat", meals: "All meals" },
      { day: "Days 2–5", location: "Ayurveda retreat", highlights: ["Doctor's consultation", "Daily treatments", "Yoga and meditation"], overnight: "Ayurveda retreat", meals: "All meals" },
      { day: "Day 6", location: "Bentota", highlights: ["Transfer to the coast", "Free day by the ocean"], overnight: "Beach hotel, Bentota", meals: "Breakfast" },
      { day: "Day 7", location: "Departure", highlights: ["Transfer to the airport"], overnight: "—", meals: "Breakfast" },
    ],
    accommodation: [
      { place: "South Coast", stay: "Garden Ayurveda retreat", note: "Or similar" },
      { place: "Bentota", stay: "Beachfront hotel", note: "Or similar" },
    ],
    included: [
      "6 nights' accommodation",
      "Full board and treatments at the retreat",
      "Ayurvedic consultation",
      "Private transfers",
    ],
    excluded: commonExcluded,
    importantInfo: [
      "Please share any medical conditions in advance so the retreat can plan safely.",
      ...commonImportant.slice(2),
    ],
    cancellation: commonCancellation,
    featured: false,
  },
];

export function getJourney(slug: string) {
  return journeys.find((j) => j.slug === slug);
}

export function formatPrice(price: number | null) {
  if (price == null) return null;
  return `USD ${price.toLocaleString("en-US")}`;
}

export type JourneySort = "recommended" | "duration-asc" | "duration-desc" | "price-asc" | "price-desc";

/** Filter by travel style and sort. Flexible-length journeys and price-on-request sort last. */
export function filterAndSortJourneys(list: Journey[], style: string | undefined, sort: JourneySort) {
  const filtered = style ? list.filter((j) => j.styles.includes(style as StyleKey)) : [...list];
  const last = Number.POSITIVE_INFINITY;
  const by = (get: (j: Journey) => number | null, dir: 1 | -1) =>
    filtered.sort((a, b) => {
      const av = get(a);
      const bv = get(b);
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return (av - bv) * dir;
    });
  switch (sort) {
    case "duration-asc":
      return by((j) => j.days, 1);
    case "duration-desc":
      return by((j) => j.days, -1);
    case "price-asc":
      return by((j) => j.priceFrom, 1);
    case "price-desc":
      return by((j) => j.priceFrom, -1);
    default:
      void last;
      return filtered;
  }
}
