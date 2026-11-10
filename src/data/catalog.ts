// Regions, stays, experiences, services and FAQs. Placeholder copy — edit freely.
import colombo from "@/assets/tuktuk.jpg";
import sigiriya from "@/assets/hero-sigiriya.jpg";
import tea from "@/assets/tea-hills.jpg";
import galle from "@/assets/galle-fort.jpg";
import east from "@/assets/east-coast.jpg";
import jaffna from "@/assets/jaffna.jpg";
import beach from "@/assets/hero-beach.jpg";
import boutique from "@/assets/stay-boutique.jpg";
import villa from "@/assets/stay-villa.jpg";
import heritage from "@/assets/stay-heritage.jpg";
import nature from "@/assets/stay-nature.jpg";
import ayurveda from "@/assets/ayurveda.jpg";
import leopard from "@/assets/leopard-yala.jpg";
import whale from "@/assets/whale.jpg";
import cooking from "@/assets/cooking.jpg";
import kandy from "@/assets/kandyan-dance.jpg";
import tuktuk from "@/assets/tuktuk.jpg";
import elephants from "@/assets/elephants.jpg";
import train from "@/assets/train.jpg";

export interface Region {
  name: string;
  places: string;
  description: string;
  image: string;
  alt: string;
  style?: string;
}

export const regions: Region[] = [
  {
    name: "Colombo & Negombo",
    places: "Colombo, Negombo",
    description: "A buzzing capital of colonial landmarks, markets and rooftop dining.",
    image: colombo,
    alt: "A colourful tuk-tuk on a palm-lined Colombo street at sunset",
  },
  {
    name: "Cultural Triangle",
    places: "Sigiriya, Dambulla, Anuradhapura, Polonnaruwa",
    description: "Ancient capitals, rock fortresses and cave temples in the dry-zone heartland.",
    image: sigiriya,
    alt: "Sigiriya rock fortress above the jungle",
    style: "culture",
  },
  {
    name: "Kandy & Hill Country",
    places: "Kandy, Ella, Nuwara Eliya",
    description: "Cool tea estates, waterfalls and the island's most scenic railway.",
    image: tea,
    alt: "Tea plantations rolling over misty hills",
    style: "adventure",
  },
  {
    name: "South Coast",
    places: "Galle, Mirissa, Yala",
    description: "Dutch forts, whale watching, leopard safaris and long golden beaches.",
    image: galle,
    alt: "The Galle Fort lighthouse at sunset",
    style: "beach",
  },
  {
    name: "East Coast",
    places: "Trincomalee, Pasikudah, Arugam Bay",
    description: "Calm turquoise bays from May to September and world-class surf.",
    image: east,
    alt: "A wooden boat on a white-sand east coast beach",
    style: "water-sports",
  },
  {
    name: "The North",
    places: "Jaffna, Mannar",
    description: "Tamil temples, island causeways and a distinct, welcoming culture.",
    image: jaffna,
    alt: "The golden gopuram of Nallur temple in Jaffna",
    style: "culture",
  },
  {
    name: "West Coast",
    places: "Bentota, Kalpitiya, Beruwala",
    description: "Lagoons, river safaris, kitesurfing and Ayurveda resorts.",
    image: beach,
    alt: "Palm trees leaning over a west coast beach",
    style: "beach",
  },
];

export interface Stay {
  type: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
}

export const stays: Stay[] = [
  {
    type: "Boutique hotel",
    name: "Courtyard hideaways",
    location: "Galle Fort & Colombo",
    description: "Intimate, design-led hotels in restored merchant houses, with just a handful of rooms.",
    image: boutique,
    alt: "A lantern-lit boutique hotel courtyard with a reflecting pool",
  },
  {
    type: "Private villa",
    name: "Ocean-view villas",
    location: "South Coast",
    description: "Exclusive-use villas with pools, gardens and staff — ideal for families and celebrations.",
    image: villa,
    alt: "A villa infinity pool overlooking palm trees and the sea",
  },
  {
    type: "Beach resort",
    name: "Barefoot beach resorts",
    location: "East & South Coasts",
    description: "Relaxed resorts right on the sand, chosen for their setting and service.",
    image: beach,
    alt: "A palm-fringed beach at golden hour",
  },
  {
    type: "Heritage",
    name: "Tea planters' bungalows",
    location: "Hill Country",
    description: "Colonial-era bungalows on working tea estates, with butlers, fires and four-poster beds.",
    image: heritage,
    alt: "A heritage bungalow surrounded by tea bushes in the mist",
  },
  {
    type: "Nature retreat",
    name: "Rainforest & safari lodges",
    location: "Sinharaja, Yala, Wilpattu",
    description: "Eco lodges and tented camps that put you close to the wild, comfortably.",
    image: nature,
    alt: "A wooden jungle lodge deck above a misty rainforest valley",
  },
  {
    type: "Ayurvedic retreat",
    name: "Healing garden retreats",
    location: "West & South Coasts",
    description: "Authentic Ayurveda centres with resident doctors, yoga and nourishing food.",
    image: ayurveda,
    alt: "An Ayurveda treatment room opening onto a garden",
  },
];

export interface Experience {
  name: string;
  location: string;
  duration: string;
  description: string;
  image: string;
  alt: string;
}

export const experiences: Experience[] = [
  {
    name: "Tea plantation visit",
    location: "Nuwara Eliya",
    duration: "Half day",
    description: "Walk the estate with a planter, see the factory at work and taste fresh-picked teas.",
    image: tea,
    alt: "A tea picker on a hillside estate",
  },
  {
    name: "Leopard safari",
    location: "Yala National Park",
    duration: "Half or full day",
    description: "Track leopards, elephants and sloth bears with an experienced park naturalist.",
    image: leopard,
    alt: "A leopard resting on a rock",
  },
  {
    name: "Whale watching",
    location: "Mirissa",
    duration: "4–5 hours",
    description: "Head out at dawn in search of blue whales, sperm whales and spinner dolphins (Nov–Apr).",
    image: whale,
    alt: "A whale's tail rising out of the ocean",
  },
  {
    name: "Village cooking class",
    location: "Sigiriya or Galle",
    duration: "3 hours",
    description: "Pick vegetables, grind spices and cook a full rice and curry feast with a local family.",
    image: cooking,
    alt: "Clay pots of colourful Sri Lankan curries",
  },
  {
    name: "Kandyan dance evening",
    location: "Kandy",
    duration: "1.5 hours",
    description: "Drummers, fire-walkers and dancers in a spirited celebration of hill-country culture.",
    image: kandy,
    alt: "Kandyan dancers performing in silver headdresses",
  },
  {
    name: "Tuk-tuk city tour",
    location: "Colombo",
    duration: "3 hours",
    description: "Zip between colonial landmarks, temples, markets and street-food stalls.",
    image: tuktuk,
    alt: "A painted tuk-tuk on a Colombo street",
  },
  {
    name: "Village cycling",
    location: "Polonnaruwa & Habarana",
    duration: "Half day",
    description: "Pedal past paddy fields and ancient ruins, stopping at village homes along the way.",
    image: elephants,
    alt: "Elephants grazing in open grassland",
  },
  {
    name: "Scenic train journey",
    location: "Kandy to Ella",
    duration: "6–7 hours",
    description: "One of the world's great rail rides, through tea estates, tunnels and waterfalls.",
    image: train,
    alt: "A traveller looking out of a blue train in the hills",
  },
];

export const services = [
  { icon: "hotel", title: "Hotel & villa booking", text: "Handpicked stays, from boutique hotels to private villas." },
  { icon: "car", title: "Private transport", text: "Chauffeur-driven standard and VIP vehicles." },
  { icon: "guide", title: "Local guides", text: "Licensed, knowledgeable guides at every key site." },
  { icon: "compass", title: "Special-interest tours", text: "Wildlife, heritage, wellness, birding and more." },
  { icon: "shield", title: "Full ground handling", text: "Every detail arranged, from arrival to departure." },
] as const;

export const homeFaqs = [
  {
    q: "When is the best time to visit Sri Lanka?",
    a: "Sri Lanka is a year-round destination thanks to two monsoons. December to April is best for the west and south coasts and the hill country; May to September is ideal for the east coast and the Cultural Triangle. We'll help you plan around your dates.",
  },
  {
    q: "Do I need a visa or ETA?",
    a: "Most visitors need an Electronic Travel Authorisation (ETA) before arrival. Rules change from time to time, so please check the official ETA portal at eta.gov.lk for the latest requirements for your nationality.",
  },
  {
    q: "How does tailor-made planning work?",
    a: "Tell us what inspires you through our enquiry form or WhatsApp. A travel specialist will reply with ideas and a draft itinerary, then refine it with you until it's just right. There's no obligation until you're happy.",
  },
  {
    q: "What's included in a journey?",
    a: "Typically your accommodation, private transport with a chauffeur-guide, airport transfers and the activities listed. Each itinerary shows clear inclusions and exclusions, and your quotation will confirm everything in writing.",
  },
  {
    q: "How does payment work?",
    a: "Once you're happy with your itinerary, we'll send a written quotation with the payment schedule and accepted methods. Nothing is charged online on this website — there's no checkout.",
  },
];
