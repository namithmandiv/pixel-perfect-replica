import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  Car,
  Compass,
  HeartHandshake,
  MapPinned,
  MessageCircleHeart,
  Quote,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import heroSigiriya from "@/assets/hero-sigiriya.jpg";
import heroNineArch from "@/assets/hero-nine-arch.jpg";
import heroBeach from "@/assets/hero-beach.jpg";
import elephants from "@/assets/elephants.jpg";
import teaHills from "@/assets/tea-hills.jpg";
import { BrushUnderline } from "@/components/site/Brand";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PackageCard } from "@/components/site/PackageCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { homeFaqs, regions, services, stays } from "@/data/catalog";
import { journeys } from "@/data/journeys";
import { travelStyles } from "@/data/styles";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hector Voyages — Private, tailor-made Sri Lanka journeys" },
      {
        name: "description",
        content:
          "Extraordinary journeys. Unforgettable stays. Tailor-made Sri Lanka holidays with private transport, handpicked hotels and local support.",
      },
      { property: "og:title", content: "Hector Voyages — Extraordinary journeys. Unforgettable stays." },
      {
        property: "og:description",
        content: "Private, tailor-made journeys across Sri Lanka, planned by a local team. Send an enquiry or chat on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const slides = [
  { src: heroSigiriya, alt: "Sigiriya rock fortress rising above misty jungle at sunrise" },
  { src: heroNineArch, alt: "A blue train crossing the Nine Arch Bridge in Ella through tea country" },
  { src: heroBeach, alt: "Palm trees leaning over a turquoise bay on Sri Lanka's south coast" },
];

const serviceIcons = { hotel: BedDouble, car: Car, guide: UserRound, compass: Compass, shield: ShieldCheck };

function HomePage() {
  return (
    <>
      <Hero />
      <QuickEnquiryBar />
      <DiscoverStyles />
      <FeaturedJourneys />
      <WhereToGo />
      <StaysRow />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Faq />
      <CtaBanner
        image={elephants}
        imageAlt="A herd of wild elephants walking beside a lake"
        withNewsletter
      />
    </>
  );
}

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-primary-deep" aria-label="Discover Sri Lanka">
      {slides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={i === active ? s.alt : ""}
          aria-hidden={i !== active}
          width={1920}
          height={1088}
          fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"}
          className={cn(
            "absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-[1600ms]",
            i === active ? "animate-ken-burns opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-hero-scrim" aria-hidden="true" />

      <div className="container-site pb-40 pt-36">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow text-accent">Discover Sri Lanka, privately</p>
          <h1 className="mt-4 text-balance text-5xl font-medium leading-[1.02] text-on-dark sm:text-6xl lg:text-7xl">
            Extraordinary journeys.
            <br />
            <em className="font-normal italic">Unforgettable stays.</em>
          </h1>
          <BrushUnderline static className="mt-6 w-56" />
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-on-dark-muted">
            Tailor-made holidays across the island — ancient cities, wild national parks, misty tea hills and quiet
            beaches — planned by a local team who look after you every step of the way.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="xl">
              <Link to="/plan-your-journey">Design Your Journey</Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link to="/experiences">Explore Our Experiences</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 right-5 flex gap-2 md:right-8" role="tablist" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              i === active ? "w-10 bg-accent" : "w-5 bg-on-dark/50 hover:bg-on-dark",
            )}
          />
        ))}
      </div>
    </section>
  );
}

const selectClass =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30";

function QuickEnquiryBar() {
  const navigate = useNavigate();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const style = String(fd.get("style") ?? "") || undefined;
    const month = String(fd.get("month") ?? "") || undefined;
    const travellers = Number(fd.get("travellers")) || undefined;
    navigate({ to: "/plan-your-journey", search: { style, month, travellers } });
  }

  return (
    <section aria-label="Quick enquiry" className="container-site relative z-10 -mt-24">
      <form
        onSubmit={onSubmit}
        className="grid gap-4 rounded-3xl bg-card p-5 shadow-lift sm:grid-cols-2 md:p-7 lg:grid-cols-[1.3fr_1fr_0.8fr_auto] lg:items-end"
      >
        <div>
          <label htmlFor="qe-style" className="eyebrow text-[11px] text-muted-foreground">
            Travel style
          </label>
          <select id="qe-style" name="style" className={cn(selectClass, "mt-2")} defaultValue="">
            <option value="">Any style</option>
            {travelStyles.map((s) => (
              <option key={s.key} value={s.key}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qe-month" className="eyebrow text-[11px] text-muted-foreground">
            Travel month
          </label>
          <input id="qe-month" name="month" type="month" className={cn(selectClass, "mt-2")} />
        </div>
        <div>
          <label htmlFor="qe-travellers" className="eyebrow text-[11px] text-muted-foreground">
            Travellers
          </label>
          <input
            id="qe-travellers"
            name="travellers"
            type="number"
            min={1}
            max={30}
            defaultValue={2}
            className={cn(selectClass, "mt-2")}
          />
        </div>
        <Button type="submit" variant="cta" size="lg" className="h-12 sm:col-span-2 lg:col-span-1">
          Start Planning <ArrowRight aria-hidden="true" />
        </Button>
      </form>
    </section>
  );
}

function DiscoverStyles() {
  return (
    <section className="container-site mt-24 md:mt-32">
      <SectionHeading
        eyebrow="Find your kind of journey"
        title="Discover your Sri Lanka"
        intro="One small island, endless ways to experience it. Choose a style to see journeys we've designed — or mix several into your own."
      />
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {travelStyles.map((s, i) => (
          <Reveal key={s.key} delay={(i % 4) * 80} className={cn(i === 0 && "col-span-2 row-span-2 md:col-span-1 lg:col-span-2")}>
            <Link
              to="/journeys"
              search={{ style: s.key }}
              className="group relative flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-3xl bg-primary-deep p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:min-h-64"
            >
              <img
                src={s.image}
                alt={s.alt}
                loading="lazy"
                width={1280}
                height={960}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-card-scrim" aria-hidden="true" />
              <div className="relative">
                <h3 className={cn("font-medium text-on-dark", i === 0 ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>
                  {s.name}
                </h3>
                <p className="mt-1 text-sm text-on-dark-muted">{s.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  See journeys <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedJourneys() {
  const featured = journeys.filter((j) => j.featured).slice(0, 4);
  return (
    <section className="mt-28 bg-secondary/60 py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Handcrafted itineraries"
            title="Featured journeys"
            intro="Starting points, not set menus — every journey can be reshaped around your dates, pace and interests."
          />
          <Button asChild variant="outline" size="lg" className="shrink-0 self-start md:self-auto">
            <Link to="/journeys">
              View all journeys <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((j, i) => (
            <Reveal key={j.slug} delay={i * 90}>
              <PackageCard journey={j} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhereToGo() {
  return (
    <section className="container-site mt-28">
      <SectionHeading
        eyebrow="Seven regions, one island"
        title="Where to go"
        intro="From the Tamil north to the surf breaks of the east and the forts of the south, each corner has its own character — and its own best season."
      />
      <div className="mt-14 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {regions.map((r, i) => (
          <Reveal
            key={r.name}
            delay={(i % 4) * 80}
            className={cn(i === 1 && "lg:col-span-2 lg:row-span-2", i === 3 && "sm:col-span-2 lg:col-span-1")}
          >
            <article className="group relative h-full overflow-hidden rounded-3xl bg-primary-deep">
              <img
                src={r.image}
                alt={r.alt}
                loading="lazy"
                width={1280}
                height={960}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-card-scrim" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{r.places}</p>
                <h3 className={cn("mt-1 font-medium text-on-dark", i === 1 ? "text-3xl" : "text-2xl")}>{r.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-on-dark-muted">{r.description}</p>
                <Link
                  to="/journeys"
                  search={r.style ? { style: r.style } : {}}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-on-dark underline-offset-4 hover:text-accent hover:underline"
                  aria-label={`Explore ${r.name}`}
                >
                  Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StaysRow() {
  return (
    <section className="container-site mt-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_2fr] lg:items-center">
        <SectionHeading
          align="left"
          eyebrow="Places worth the journey"
          title="Stays with character"
          intro="Boutique hotels, private villas, beach resorts, heritage bungalows and Ayurvedic retreats — chosen for their setting, soul and service."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stays.slice(0, 4).map((s, i) => (
            <Reveal key={s.name} delay={i * 90}>
              <Link to="/stays" className="group block">
                <div className="mask-brush-full aspect-[3/4] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-deep">{s.type}</p>
                <h3 className="mt-1 text-xl font-medium">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.location}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <p className="mt-10 rounded-2xl border border-dashed border-primary/25 bg-card/60 px-5 py-4 text-sm text-muted-foreground">
        <Sparkles className="mr-2 inline h-4 w-4 text-accent-deep" aria-hidden="true" />
        Availability, room types and inclusions are always confirmed with you in writing before anything is booked.
      </p>
    </section>
  );
}

function Services() {
  return (
    <section className="mt-28 bg-primary py-20 text-on-dark">
      <div className="container-site">
        <SectionHeading
          tone="light"
          eyebrow="Every detail, handled"
          title="Travel, thoughtfully arranged"
        />
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal as="li" key={s.title} delay={i * 80} className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-on-dark/10 text-accent ring-1 ring-on-dark/15">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-medium text-on-dark">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{s.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Tell us what inspires you", text: "Share your dates, interests and travel style through our form or on WhatsApp." },
    { title: "We design your itinerary", text: "A local specialist crafts a draft journey, then refines it with you until it feels just right." },
    { title: "We look after you", text: "From the airport welcome to your final transfer, our team is on the ground and a message away." },
  ];
  return (
    <section className="container-site mt-28">
      <SectionHeading eyebrow="Simple, personal, unhurried" title="How it works" />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <div className="absolute left-[16%] right-[16%] top-9 hidden border-t-2 border-dashed border-accent/40 md:block" aria-hidden="true" />
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 120} className="relative text-center">
            <div className="relative mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-card font-serif text-3xl text-primary shadow-soft ring-4 ring-background">
              {i + 1}
            </div>
            <h3 className="mt-6 text-2xl font-medium">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-muted-foreground">{s.text}</p>
          </Reveal>
        ))}
      </ol>
      <div className="mt-14 text-center">
        <Button asChild variant="cta" size="xl">
          <Link to="/plan-your-journey">Start Planning Your Escape</Link>
        </Button>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    { icon: MapPinned, title: "Local knowledge", text: "We live here. Our advice comes from knowing the roads, seasons and quiet corners first-hand." },
    { icon: Compass, title: "Private & tailor-made", text: "Your own vehicle, your own pace and an itinerary built entirely around you." },
    { icon: BedDouble, title: "Carefully selected stays", text: "Hotels and villas we've visited ourselves, chosen for character and comfort." },
    { icon: HeartHandshake, title: "Support on the ground", text: "A real person to call or message any time while you're travelling." },
  ];
  return (
    <section className="container-site mt-28">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading align="left" eyebrow="Why travel with us" title="Why Hector Voyages" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <p.icon className="h-8 w-8 text-accent-deep" aria-hidden="true" />
                <h3 className="mt-3 text-xl font-medium">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="relative">
          <div className="mask-brush-full aspect-[4/5] overflow-hidden">
            <img src={teaHills} alt="A tea picker working among the hills at dawn" loading="lazy" width={1280} height={960} className="h-full w-full object-cover" />
          </div>
          {/* Placeholder for genuine guest reviews — replace with real, verifiable reviews only */}
          <div className="absolute -bottom-8 left-4 right-4 rounded-2xl border-2 border-dashed border-accent/60 bg-card p-6 shadow-lift sm:left-auto sm:right-8 sm:max-w-sm">
            <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">Guest reviews — coming soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              This space is reserved for genuine reviews from our guests, which we'll add once they're collected and
              verified.
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <MessageCircleHeart className="h-4 w-4" aria-hidden="true" /> Placeholder
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="container-site mt-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          align="left"
          eyebrow="Good to know"
          title="Frequently asked questions"
          intro={
            <>
              More detail on seasons, visas and travelling responsibly in our{" "}
              <Link to="/travel-information" className="font-semibold text-primary underline underline-offset-4">
                travel information
              </Link>{" "}
              guide.
            </>
          }
        />
        <Reveal>
          <Accordion type="single" collapsible className="rounded-3xl bg-card px-6 shadow-soft md:px-8">
            {homeFaqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="last:border-b-0">
                <AccordionTrigger className="py-6 font-serif text-lg font-medium text-primary hover:no-underline md:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                  {f.q.includes("visa") && (
                    <>
                      {" "}
                      <a
                        href="https://www.eta.gov.lk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline underline-offset-4"
                      >
                        Visit the official ETA portal
                      </a>
                      .
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
