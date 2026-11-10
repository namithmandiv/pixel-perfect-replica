import culture from "@/assets/dambulla.jpg";
import wildlife from "@/assets/leopard-yala.jpg";
import beach from "@/assets/hero-beach.jpg";
import adventure from "@/assets/adventure.jpg";
import family from "@/assets/family.jpg";
import honeymoon from "@/assets/honeymoon.jpg";
import wellness from "@/assets/ayurveda.jpg";
import water from "@/assets/surf.jpg";
import birding from "@/assets/bird.jpg";
import ramayana from "@/assets/ramayana.jpg";
import gems from "@/assets/gems.jpg";

export type StyleKey =
  | "culture"
  | "wildlife"
  | "beach"
  | "adventure"
  | "family"
  | "honeymoon"
  | "wellness"
  | "water-sports"
  | "birding"
  | "ramayana"
  | "gems";

export interface TravelStyle {
  key: StyleKey;
  name: string;
  chip: string;
  blurb: string;
  image: string;
  alt: string;
}

export const travelStyles: TravelStyle[] = [
  {
    key: "culture",
    name: "Culture & Heritage",
    chip: "Culture & Heritage",
    blurb: "Ancient cities, cave temples and living traditions.",
    image: culture,
    alt: "Golden Buddha statues inside the Dambulla cave temple",
  },
  {
    key: "wildlife",
    name: "Wildlife Safaris",
    chip: "Wildlife",
    blurb: "Leopards, elephants and sloth bears in the wild.",
    image: wildlife,
    alt: "A leopard resting on a rock in Yala National Park",
  },
  {
    key: "beach",
    name: "Beach Holidays",
    chip: "Beach",
    blurb: "Palm-fringed bays on both coasts, all year round.",
    image: beach,
    alt: "Palm trees leaning over a turquoise bay in Mirissa",
  },
  {
    key: "adventure",
    name: "Adventure",
    chip: "Adventure",
    blurb: "Rafting, hiking and climbing through rainforest.",
    image: adventure,
    alt: "Travellers white water rafting on the Kelani river",
  },
  {
    key: "family",
    name: "Family Journeys",
    chip: "Family",
    blurb: "Easy pacing and wide-eyed moments for every age.",
    image: family,
    alt: "A family watching elephants from a safari jeep",
  },
  {
    key: "honeymoon",
    name: "Honeymoons",
    chip: "Honeymoon",
    blurb: "Private villas, sunsets and slow, romantic days.",
    image: honeymoon,
    alt: "A couple walking along a beach at sunset",
  },
  {
    key: "wellness",
    name: "Wellness & Ayurveda",
    chip: "Wellness",
    blurb: "Time-honoured healing in tranquil retreats.",
    image: wellness,
    alt: "An Ayurveda treatment room with brass bowls and flowers",
  },
  {
    key: "water-sports",
    name: "Water Sports",
    chip: "Water Sports",
    blurb: "Surf, snorkel and dive in warm Indian Ocean waters.",
    image: water,
    alt: "A surfer riding a wave at Arugam Bay",
  },
  {
    key: "birding",
    name: "Bird Watching",
    chip: "Bird Watching",
    blurb: "Endemic species in wetlands and cloud forest.",
    image: birding,
    alt: "A kingfisher perched on a branch over a wetland",
  },
  {
    key: "ramayana",
    name: "Ramayana Trail",
    chip: "Ramayana Trail",
    blurb: "Sites woven into the epic, from hills to sea.",
    image: ramayana,
    alt: "The colourful Seetha Amman temple in the misty hills",
  },
  {
    key: "gems",
    name: "Gem & Craft Tours",
    chip: "Gem & Craft",
    blurb: "Sapphire mines, master jewellers and artisans.",
    image: gems,
    alt: "A craftsman holding raw and polished blue sapphires",
  },
];

/** Filter chips shown on the Journeys page, in order. */
export const journeyFilterKeys: StyleKey[] = [
  "culture",
  "wildlife",
  "beach",
  "adventure",
  "family",
  "honeymoon",
  "wellness",
  "water-sports",
  "birding",
];

export function getStyle(key: string | undefined) {
  return travelStyles.find((s) => s.key === key);
}
