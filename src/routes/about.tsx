import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, HeartHandshake, MapPinned, Leaf } from "lucide-react";

import beach from "@/assets/hero-beach.jpg";
import heritage from "@/assets/stay-heritage.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Hector Voyages | Your Local Sri Lanka Travel Team" },
    { name: "description", content: "Meet the approach behind Hector Voyages: local knowledge, thoughtfully chosen stays and private Sri Lanka journeys shaped around you." },
    { property: "og:title", content: "About Hector Voyages | Sri Lanka, Personally Planned" },
    { property: "og:description", content: "Discover our local, personal approach to tailor-made travel in Sri Lanka." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <>
    <PageHero size="small" eyebrow="About us" title="Hector Voyages" intro="Sri Lanka, personally planned. Extraordinary journeys. Unforgettable stays." image={beach} imageAlt="Palm-fringed Sri Lankan coastline overlooking the Indian Ocean" />
    <section className="container-site mt-14 grid items-center gap-10 lg:grid-cols-2">
      <Reveal>
        <SectionHeading align="left" eyebrow="An island we call home" title="Local knowledge. A personal touch." />
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
          <p>From the ancient cities of the Cultural Triangle to the tea-covered hills and the coast, Sri Lanka rewards a little curiosity — and someone who knows the way.</p>
          <p>Hector Voyages arranges private, tailor-made journeys for international travellers. We bring together stays, experiences, local guides and chauffeur-driven transport, with time for the things that matter to you.</p>
          <p>Some travellers come for wildlife. Others for heritage, a celebration or a quiet week by the sea. We start by listening, not by choosing a package for you.</p>
        </div>
      </Reveal>
      <Reveal><img src={heritage} alt="A heritage bungalow among Sri Lanka’s green tea hills" width={1280} height={960} loading="lazy" className="mask-brush-full aspect-[4/3] w-full object-cover" /></Reveal>
    </section>
    <section className="mt-20 bg-secondary py-16">
      <div className="container-site">
        <SectionHeading eyebrow="The way we travel" title="Thoughtfully arranged, never one-size-fits-all" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MapPinned, title: "Knowledge on the ground", text: "Routes that make sense, seasonal advice and time to enjoy each place rather than rushing through it." },
            { icon: Compass, title: "Your pace, your interests", text: "A private itinerary shaped around your dates, budget, interests and the people travelling with you." },
            { icon: HeartHandshake, title: "Care from start to finish", text: "One conversation that brings your stays, transport and experiences together, from arrival to departure." },
            { icon: Leaf, title: "Respect for the island", text: "Considerate visits to cultural sites, respect for wildlife and opportunities to connect with local communities." },
          ].map(({ icon: Icon, title, text }) => <Reveal key={title}><Icon className="size-8 text-accent-deep" aria-hidden="true" /><h3 className="mt-5 text-2xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></Reveal>)}
        </div>
      </div>
    </section>
    <section className="container-site mt-16 grid gap-10 md:grid-cols-[1fr_1.4fr]">
      <SectionHeading align="left" eyebrow="Our beginnings" title="The story behind the journeys" />
      <div className="self-center border-l-2 border-accent pl-6">
        <p className="text-sm font-semibold text-accent-deep">Founder story — coming soon</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">Our founder’s personal story and photograph will be shared here once confirmed. In the meantime, explore the island with us and discover our approach to travel.</p>
      </div>
    </section>
    <section className="container-site mt-20 border-t pt-12 text-center">
      <h2 className="text-3xl sm:text-4xl">Your Sri Lanka starts with a conversation</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Tell us what inspires you. We’ll help turn it into a journey that feels like yours.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild variant="cta" size="lg"><Link to="/plan-your-journey">Plan Your Journey <ArrowRight aria-hidden="true" /></Link></Button><Button asChild variant="outline" size="lg"><Link to="/contact">Meet us in conversation</Link></Button></div>
    </section>
  </>;
}