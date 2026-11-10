// Contact details are placeholders until the client confirms the real ones.
export const site = {
  name: "Hector Voyages",
  tagline: "Extraordinary journeys. Unforgettable stays.",
  phoneDisplay: "+94 77 000 0000",
  phoneHref: "tel:+94770000000",
  email: "hello@hectorvoyages.com",
  whatsappNumber: "94770000000",
  address: "Colombo, Sri Lanka",
  hours: "Mon–Sat, 9am–6pm (Sri Lanka time)",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
} as const;

export const defaultWhatsappMessage =
  "Hello Hector Voyages! I'm planning a trip to Sri Lanka and would love some help.";

export function whatsappLink(message: string = defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "Journeys", to: "/journeys" },
  { label: "Stays", to: "/stays" },
  { label: "Experiences", to: "/experiences" },
  { label: "Private Transport", to: "/private-transport" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export const policyPages = [
  { slug: "privacy", label: "Privacy Policy" },
  { slug: "terms", label: "Terms & Conditions" },
  { slug: "cancellation-refund", label: "Cancellation & Refund" },
  { slug: "booking-payment", label: "Booking & Payment" },
] as const;
