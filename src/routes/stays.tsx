import { createFileRoute } from "@tanstack/react-router";
import { Info, MapPin } from "lucide-react";

import heroImage from "@/assets/stay-villa.jpg";
import heritage from "@/assets/stay-heritage.jpg";
import { CtaBanner } from "@/components/site/CtaBanner";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { stays } from "@/data/catalog";

export const Route = createFileRoute("/stays")({
  head: () => ({
    meta: [
      { title: "Boutique Hotels, Villas & Retreats in Sri Lanka | Hector Voyages" },
      {
        name: "description",
        content:
          "Stays with character across Sri Lanka — boutique hotels, private villas, beach resorts, heritage bungalows and nature retreats.",
      },
      { property: "og:title", content: "Stays with character | Hector Voyages" },
      { property: "og:description", content: "Handpicked boutique hotels, villas and retreats across Sri Lanka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StaysPage,
});

function StaysPage() {
  return (
    <>
      <PageHero
        eyebrow="Stays"
        title="Stays with character"
        intro="We choose places for their setting, soul and service — then match them to how you like to travel."
        image={heroImage}
        imageAlt="A villa infinity pool overlooking palm trees and the Indian Ocean"
      />

      <section className="container-site mt-20">
        <SectionHeading
          eyebrow="By property type"
          title="Where you'll rest your head"
          intro="Mix and match across your journey — a heritage bungalow in the hills, a lodge by the national park and a villa by the sea."
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stays.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative">
                  <div className="mask-brush aspect-[4/3] overflow-hidden">
                    <img src={s.image} alt={s.alt} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent-foreground">
                    {s.type}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
                  <h3 className="text-2xl font-medium">{s.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {s.location}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <EnquiryDialog
                    source="stay"
                    title={`Ask about ${s.name.toLowerCase()}`}
                    subject={`${s.type}: ${s.name} (${s.location})`}
                    trigger={
                      <Button variant="cta" className="mt-6 w-full">
                        Ask about this stay
                      </Button>
                    }
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex gap-3 rounded-2xl border border-dashed border-primary/25 bg-card/60 p-5 text-sm text-muted-foreground">
          <Info className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p>
            Partner hotel names and photographs are shown only with each property's permission. The images on this page
            are illustrative. Availability, room categories and inclusions are confirmed with you before booking.
          </p>
        </div>
      </section>

      <CtaBanner
        image={heritage}
        imageAlt="A heritage tea planter's bungalow surrounded by tea in the mist"
        title="Looking for somewhere special?"
        text="Tell us the mood you're after — barefoot luxury, family space, total seclusion — and we'll suggest stays to match."
      />
    </>
  );
}
