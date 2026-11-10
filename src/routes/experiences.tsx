import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";

import heroImage from "@/assets/kandyan-dance.jpg";
import whale from "@/assets/whale.jpg";
import { CtaBanner } from "@/components/site/CtaBanner";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { experiences } from "@/data/catalog";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: [
      { title: "Sri Lanka Experiences — Safaris, Tea, Trains & Culture | Hector Voyages" },
      {
        name: "description",
        content:
          "Add unforgettable experiences to your Sri Lanka journey: leopard safaris, whale watching, tea estates, cooking classes and the scenic train.",
      },
      { property: "og:title", content: "Sri Lanka Experiences | Hector Voyages" },
      { property: "og:description", content: "Safaris, whale watching, tea estates, cooking classes and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExperiencesPage,
});

function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Moments that make the journey"
        intro="Add any of these to your itinerary — or let us suggest the ones that suit your season and interests."
        image={heroImage}
        imageAlt="Kandyan dancers performing in silver headdresses with drummers"
      />

      <section className="container-site mt-20">
        <SectionHeading eyebrow="Handpicked by locals" title="Things to see, taste and do" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((x, i) => (
            <Reveal key={x.name} delay={(i % 4) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="mask-brush aspect-[4/3] overflow-hidden">
                  <img src={x.image} alt={x.alt} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
                  <h3 className="text-xl font-medium">{x.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" /> {x.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" /> {x.duration}</span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{x.description}</p>
                  <EnquiryDialog
                    source="experience"
                    title={`Add ${x.name.toLowerCase()} to your trip`}
                    subject={`Experience: ${x.name} (${x.location})`}
                    trigger={
                      <Button variant="outline" className="mt-5 w-full">
                        Add to my journey
                      </Button>
                    }
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Durations are approximate. Some experiences are seasonal or weather-dependent; we'll advise when planning.
        </p>
      </section>

      <CtaBanner image={whale} imageAlt="A whale's tail rising from the ocean off Mirissa" />
    </>
  );
}
