import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Crown, Plane, Route as RouteIcon, Users } from "lucide-react";

import heroImage from "@/assets/chauffeur.jpg";
import train from "@/assets/train.jpg";
import { BrushUnderline } from "@/components/site/Brand";
import { CtaBanner } from "@/components/site/CtaBanner";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/private-transport")({
  head: () => ({
    meta: [
      { title: "Private Chauffeur & Airport Transfers in Sri Lanka | Hector Voyages" },
      {
        name: "description",
        content:
          "Private airport transfers and chauffeur-driven multi-day travel across Sri Lanka in standard or VIP vehicles, with clear inclusions.",
      },
      { property: "og:title", content: "Private Transport in Sri Lanka | Hector Voyages" },
      { property: "og:description", content: "Airport transfers and chauffeur-driven travel in standard and VIP vehicles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TransportPage,
});

const serviceTypes = [
  {
    icon: Plane,
    title: "Airport transfers",
    text: "Meet & greet in arrivals with a name board, help with luggage and a direct private transfer to your hotel — day or night.",
  },
  {
    icon: RouteIcon,
    title: "Chauffeur-driven touring",
    text: "Your own vehicle and English-speaking chauffeur for the whole journey, following your itinerary at your pace.",
  },
  {
    icon: Users,
    title: "Groups & families",
    text: "Vans and minicoaches for larger parties, with child seats available on request.",
  },
];

const vehicles = [
  {
    name: "Standard",
    icon: Check,
    tagline: "Comfortable, reliable and great value",
    examples: "Air-conditioned sedan (1–2 guests) or van (3–6 guests)",
    inclusions: [
      "Private vehicle with air conditioning",
      "Licensed English-speaking chauffeur",
      "Fuel, tolls, parking and driver's accommodation",
      "Bottled water on board",
      "Local SIM / Wi-Fi on request",
    ],
  },
  {
    name: "VIP",
    icon: Crown,
    tagline: "Premium vehicles and a more personal touch",
    examples: "Late-model premium SUV or luxury van",
    inclusions: [
      "Everything in Standard",
      "Premium late-model vehicle",
      "Senior chauffeur-guide",
      "Chilled towels, refreshments and on-board Wi-Fi",
      "Priority support line",
    ],
  },
];

function TransportPage() {
  return (
    <>
      <PageHero
        eyebrow="Private transport"
        title="Travel the island in comfort"
        intro="Private, chauffeur-driven transport is the easiest way to see Sri Lanka — door to door, at your own pace, with a local who knows the roads."
        image={heroImage}
        imageAlt="A chauffeur opening the door of a black premium SUV at a hotel entrance"
      />

      <section className="container-site mt-20">
        <div className="grid gap-6 md:grid-cols-3">
          {serviceTypes.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="rounded-3xl bg-card p-7 shadow-soft">
              <s.icon className="h-9 w-9 text-accent-deep" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-medium">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site mt-24">
        <SectionHeading eyebrow="Choose your comfort" title="Vehicle options" intro="Both options are fully private with your own chauffeur. Exact vehicles depend on group size and availability." />
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {vehicles.map((v, i) => (
            <Reveal key={v.name} delay={i * 100}>
              <article className={i === 1 ? "h-full rounded-3xl bg-primary p-8 text-on-dark shadow-lift" : "h-full rounded-3xl bg-card p-8 shadow-soft"}>
                <v.icon className={i === 1 ? "h-8 w-8 text-accent" : "h-8 w-8 text-primary"} aria-hidden="true" />
                <h3 className={i === 1 ? "mt-4 text-3xl text-on-dark" : "mt-4 text-3xl"}>{v.name} vehicle</h3>
                <p className={i === 1 ? "mt-1 text-on-dark-muted" : "mt-1 text-muted-foreground"}>{v.tagline}</p>
                <BrushUnderline static className="mt-4 w-24" />
                <p className={i === 1 ? "mt-5 text-sm font-semibold text-accent" : "mt-5 text-sm font-semibold text-accent-deep"}>{v.examples}</p>
                <ul className="mt-5 space-y-3">
                  {v.inclusions.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-sm">
                      <Check className={i === 1 ? "mt-0.5 h-4 w-4 shrink-0 text-accent" : "mt-0.5 h-4 w-4 shrink-0 text-whatsapp"} aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
                <EnquiryDialog
                  source="transport"
                  title={`Request a ${v.name.toLowerCase()} vehicle`}
                  subject={`Private transport: ${v.name} vehicle`}
                  trigger={
                    <Button variant={i === 1 ? "cta" : "default"} size="lg" className="mt-8 w-full">
                      Request a quote
                    </Button>
                  }
                />
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">
          Not included: entrance fees, meals and tips unless stated. Transport is included automatically in our{" "}
          <Link to="/journeys" className="font-semibold text-primary underline underline-offset-4">journeys</Link>.
        </p>
      </section>

      <CtaBanner image={train} imageAlt="A traveller looking out of a blue train through the hill country" />
    </>
  );
}
