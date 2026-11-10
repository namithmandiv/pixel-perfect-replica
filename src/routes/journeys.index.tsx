import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

import heroImage from "@/assets/hero-nine-arch.jpg";
import teaHills from "@/assets/tea-hills.jpg";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PackageCard } from "@/components/site/PackageCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { filterAndSortJourneys, journeys, type JourneySort } from "@/data/journeys";
import { getStyle, journeyFilterKeys } from "@/data/styles";
import { cn } from "@/lib/utils";

const sorts: { value: JourneySort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "duration-asc", label: "Duration: shortest first" },
  { value: "duration-desc", label: "Duration: longest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

type JourneysSearch = { style?: string; sort?: JourneySort };

export const Route = createFileRoute("/journeys/")({
  validateSearch: (search: Record<string, unknown>): JourneysSearch => ({
    style: typeof search.style === "string" && search.style ? search.style : undefined,
    sort: sorts.some((s) => s.value === search.sort) ? (search.sort as JourneySort) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sri Lanka Journeys & Tour Packages | Hector Voyages" },
      {
        name: "description",
        content:
          "Browse private and small-group Sri Lanka journeys — culture, wildlife, beaches, honeymoons and wellness — all fully tailor-made.",
      },
      { property: "og:title", content: "Sri Lanka Journeys | Hector Voyages" },
      { property: "og:description", content: "Tailor-made Sri Lanka itineraries to inspire your own journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JourneysPage,
});

function JourneysPage() {
  const { style, sort = "recommended" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeStyle = getStyle(style);
  const results = filterAndSortJourneys(journeys, style, sort);

  const chipKeys = activeStyle && !journeyFilterKeys.includes(activeStyle.key)
    ? [...journeyFilterKeys, activeStyle.key]
    : journeyFilterKeys;

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-primary/20 bg-card text-primary hover:border-primary",
    );

  return (
    <>
      <PageHero
        eyebrow="Journeys"
        title="Journeys made for you"
        intro="Use these itineraries as inspiration. Every one is private by default and can be reshaped around your dates, pace and budget."
        image={heroImage}
        imageAlt="A blue train crossing the Nine Arch Bridge in tea country"
      />

      <section className="container-site mt-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by travel style" className="-mx-1 flex flex-wrap gap-2">
            <Link to="/journeys" search={(prev) => ({ ...prev, style: undefined })} className={chip(!style)}>
              All
            </Link>
            {chipKeys.map((key) => {
              const s = getStyle(key)!;
              return (
                <Link
                  key={key}
                  to="/journeys"
                  search={(prev) => ({ ...prev, style: key })}
                  className={chip(style === key)}
                  aria-current={style === key ? "true" : undefined}
                >
                  {s.chip}
                </Link>
              );
            })}
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <label htmlFor="sort" className="text-sm font-medium text-muted-foreground">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) =>
                navigate({ search: (prev) => ({ ...prev, sort: e.target.value as JourneySort }), replace: true })
              }
              className="h-10 rounded-full border border-primary/20 bg-card px-4 text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "journey" : "journeys"}
          {activeStyle ? ` for ${activeStyle.name}` : ""}
        </p>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((j, i) => (
              <Reveal key={j.slug} delay={(i % 3) * 90}>
                <PackageCard journey={j} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl bg-card p-10 text-center shadow-soft">
            <Compass className="mx-auto h-10 w-10 text-accent-deep" aria-hidden="true" />
            <h2 className="mt-4 text-3xl">We'll design this one around you</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              We don't have a sample itinerary for {activeStyle?.name ?? "this style"} yet — but it's exactly the kind
              of journey we love to create. Tell us what you have in mind.
            </p>
            <Button asChild variant="cta" size="lg" className="mt-6">
              <Link to="/plan-your-journey" search={{ style }}>
                Plan this journey
              </Link>
            </Button>
          </div>
        )}
      </section>

      <CtaBanner
        image={teaHills}
        imageAlt="Tea plantations rolling over misty hills"
        title="Don't see quite the right fit?"
        text="Most of our guests travel on a journey designed from scratch. Tell us your dates and dreams, and we'll do the rest."
      />
    </>
  );
}
