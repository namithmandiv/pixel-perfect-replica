import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Map as MapIcon, MapPin, X } from "lucide-react";
import type { ReactNode } from "react";

import { BrushUnderline } from "@/components/site/Brand";
import { ShortEnquiryForm } from "@/components/site/EnquiryForms";
import { InclusionRow, PackageCard, PriceBlock } from "@/components/site/PackageCard";
import { Reveal } from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getJourney, journeys } from "@/data/journeys";
import { getStyle } from "@/data/styles";

export const Route = createFileRoute("/journeys/$slug")({
  loader: ({ params }) => {
    const journey = getJourney(params.slug);
    if (!journey) throw notFound();
    return { slug: journey.slug };
  },
  head: ({ loaderData }) => {
    const j = loaderData ? getJourney(loaderData.slug) : undefined;
    if (!j) {
      return { meta: [{ title: "Journey not found | Hector Voyages" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${j.title} — ${j.durationLabel} | Hector Voyages`;
    return {
      meta: [
        { title },
        { name: "description", content: `${j.tagline} ${j.description}` },
        { property: "og:title", content: title },
        { property: "og:description", content: j.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="bg-primary-deep pb-24 pt-44 text-center">
      <h1 className="text-4xl text-on-dark">We couldn't find that journey</h1>
      <Button asChild variant="cta" size="lg" className="mt-8">
        <Link to="/journeys">Browse all journeys</Link>
      </Button>
    </div>
  ),
  component: JourneyDetail,
});

const sections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "accommodation", label: "Accommodation" },
  { id: "inclusions", label: "Inclusions" },
  { id: "exclusions", label: "Exclusions" },
  { id: "important-info", label: "Important Info" },
  { id: "cancellation", label: "Cancellation" },
];

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id}>
      <h2 className="text-3xl font-medium md:text-4xl">{children}</h2>
      <BrushUnderline static className="mt-3 w-28" />
    </div>
  );
}

function JourneyDetail() {
  const { slug } = Route.useLoaderData();
  const j = getJourney(slug)!;
  const [main, ...rest] = j.images;
  const related = journeys
    .filter((o) => o.slug !== j.slug)
    .sort((a, b) => b.styles.filter((s) => j.styles.includes(s)).length - a.styles.filter((s) => j.styles.includes(s)).length)
    .slice(0, 3);

  return (
    <>
      {/* Gallery hero */}
      <section className="bg-primary-deep pb-10 pt-32 md:pt-36">
        <div className="container-site">
          <div className="grid gap-3 md:h-[30rem] md:grid-cols-4 md:grid-rows-2">
            <div className="relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
              <img src={main.src} alt={main.alt} width={1920} height={1080} fetchPriority="high" className="h-72 w-full animate-ken-burns object-cover md:h-full" />
            </div>
            {rest.slice(0, 3).map((img, i) => (
              <div key={img.src} className={i === 2 ? "hidden overflow-hidden rounded-3xl md:col-span-2 md:block" : "hidden overflow-hidden rounded-3xl md:block"}>
                <img src={img.src} alt={img.alt} width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent-foreground">
                  {j.badge}
                </span>
                {j.styles.map((s) => (
                  <Link
                    key={s}
                    to="/journeys"
                    search={{ style: s }}
                    className="rounded-full border border-on-dark/30 px-3 py-1 text-xs font-medium text-on-dark hover:border-accent hover:text-accent"
                  >
                    {getStyle(s)?.name}
                  </Link>
                ))}
              </div>
              <h1 className="mt-4 text-balance text-4xl font-medium text-on-dark md:text-6xl">{j.title}</h1>
              <p className="mt-2 font-serif text-xl italic text-on-dark-muted">{j.tagline}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-on-dark-muted">
                <span className="rounded-full bg-on-dark/10 px-3 py-1 font-semibold text-on-dark">{j.durationLabel}</span>
                <span className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {j.route.join(" › ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor nav */}
      <nav aria-label="Journey sections" className="sticky top-16 z-30 border-b bg-card/95 backdrop-blur">
        <div className="container-site flex gap-1 overflow-x-auto py-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-primary hover:bg-secondary">
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-site mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-16">
          <section className="space-y-5">
            <SectionTitle id="overview">Overview</SectionTitle>
            {j.overview.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-foreground/85">
                {p}
              </p>
            ))}
            <InclusionRow items={j.inclusions} />
          </section>

          <section className="space-y-6">
            <SectionTitle id="itinerary">Day-by-day itinerary</SectionTitle>
            <Accordion type="multiple" defaultValue={["day-0"]} className="space-y-3">
              {j.itinerary.map((d, i) => (
                <AccordionItem key={d.day} value={`day-${i}`} className="overflow-hidden rounded-2xl border-0 bg-card shadow-soft">
                  <AccordionTrigger className="gap-4 px-5 py-5 hover:no-underline md:px-6">
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="grid h-12 w-16 shrink-0 place-items-center rounded-xl bg-primary text-center text-xs font-bold uppercase leading-tight tracking-wide text-primary-foreground">
                        {d.day}
                      </span>
                      <span className="truncate font-serif text-xl text-primary">{d.location}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 md:px-6">
                    <ul className="space-y-2">
                      {d.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-base text-foreground/85">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" /> {h}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 grid gap-3 rounded-xl bg-secondary p-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Overnight</dt>
                        <dd className="mt-1 font-medium text-primary">{d.overnight}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Meals</dt>
                        <dd className="mt-1 font-medium text-primary">{d.meals}</dd>
                      </div>
                    </dl>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="grid min-h-64 place-items-center rounded-3xl border-2 border-dashed border-primary/25 bg-card/60 p-8 text-center">
              <div>
                <MapIcon className="mx-auto h-10 w-10 text-primary/60" aria-hidden="true" />
                <p className="mt-3 font-serif text-xl text-primary">Route map</p>
                <p className="mt-1 text-sm text-muted-foreground">{j.route.join(" → ")}</p>
                <p className="mt-2 text-xs text-muted-foreground">Interactive map coming soon</p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <SectionTitle id="accommodation">Accommodation</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {j.accommodation.map((a) => (
                <div key={a.place} className="rounded-2xl bg-card p-5 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-deep">{a.place}</p>
                  <p className="mt-1 font-serif text-lg text-primary">{a.stay}</p>
                  <p className="text-sm text-muted-foreground">{a.note}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Final hotels depend on availability and your preferences, and are confirmed before booking.
            </p>
          </section>

          <section className="grid gap-10 md:grid-cols-2">
            <div className="space-y-5">
              <SectionTitle id="inclusions">Inclusions</SectionTitle>
              <ul className="space-y-3">
                {j.included.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              <SectionTitle id="exclusions">Exclusions</SectionTitle>
              <ul className="space-y-3">
                {j.excluded.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <SectionTitle id="important-info">Important information</SectionTitle>
            <ul className="list-disc space-y-2 pl-5 text-foreground/85 marker:text-accent">
              {j.importantInfo.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <SectionTitle id="cancellation">Cancellation terms</SectionTitle>
            <ul className="list-disc space-y-2 pl-5 text-foreground/85 marker:text-accent">
              {j.cancellation.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link to="/policies/$policy" params={{ policy: "cancellation-refund" }} className="text-sm font-semibold text-primary underline underline-offset-4">
              Read our cancellation & refund policy
            </Link>
          </section>
        </div>

        <aside id="enquire" className="lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-3xl bg-card p-6 shadow-lift">
            <PriceBlock price={j.priceFrom} />
            <div className="my-5 border-t" />
            <h2 className="text-2xl font-medium">Enquire about this journey</h2>
            <p className="mb-5 mt-1 text-sm text-muted-foreground">No obligation — we'll reply with ideas and availability.</p>
            <ShortEnquiryForm
              source="package"
              packageName={j.title}
              whatsappMessage={`Hello Hector Voyages! I'd like to know more about the "${j.title}" journey.`}
            />
          </div>
        </aside>
      </div>

      <section className="container-site mt-24">
        <h2 className="text-3xl font-medium md:text-4xl">You may also like</h2>
        <BrushUnderline static className="mt-3 w-28" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 90}>
              <PackageCard journey={r} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
