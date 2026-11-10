import { Link } from "@tanstack/react-router";
import { BedDouble, Binoculars, Car, Coffee, Heart, MapPin, TrainFront, UserRound } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { formatPrice, inclusionLabels, type Inclusion, type Journey } from "@/data/journeys";
import { cn } from "@/lib/utils";

export const inclusionIcons: Record<Inclusion, typeof BedDouble> = {
  hotel: BedDouble,
  transport: Car,
  guide: UserRound,
  breakfast: Coffee,
  safari: Binoculars,
  train: TrainFront,
};

export function InclusionRow({ items, className }: { items: Inclusion[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Included">
      {items.map((i) => {
        const Icon = inclusionIcons[i];
        return (
          <li
            key={i}
            title={inclusionLabels[i]}
            className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-primary"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {inclusionLabels[i]}
          </li>
        );
      })}
    </ul>
  );
}

export function PriceBlock({ price, className }: { price: number | null; className?: string }) {
  const formatted = formatPrice(price);
  return (
    <div className={className}>
      {formatted ? (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">From</p>
          <p className="font-serif text-2xl font-semibold text-primary">
            {formatted}
          </p>
          <p className="text-xs text-muted-foreground">per person, twin share (indicative)</p>
        </>
      ) : (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Pricing</p>
          <p className="font-serif text-2xl font-semibold text-primary">Price on request</p>
          <p className="text-xs text-muted-foreground">tailored to your dates and stays</p>
        </>
      )}
    </div>
  );
}

export function PackageCard({ journey }: { journey: Journey }) {
  const [saved, setSaved] = useState(false);
  const cover = journey.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative">
        <div className="mask-brush aspect-[4/3] overflow-hidden">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            width={1280}
            height={960}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent-foreground shadow-soft">
          {journey.badge}
        </span>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${journey.title} from saved` : `Save ${journey.title}`}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-card/90 text-primary shadow-soft backdrop-blur transition-colors hover:text-accent-deep"
        >
          <Heart className={cn("h-5 w-5", saved && "fill-accent text-accent")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
        <span className="w-fit rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
          {journey.durationLabel}
        </span>
        <h3 className="mt-3 text-2xl font-medium leading-tight">{journey.title}</h3>
        <p className="mt-1 text-sm italic text-muted-foreground">{journey.tagline}</p>

        <p className="mt-4 flex items-start gap-2 text-xs font-medium text-foreground/80">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-deep" aria-hidden="true" />
          <span>{journey.route.join(" › ")}</span>
        </p>

        <InclusionRow items={journey.inclusions} className="mt-4" />

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{journey.description}</p>

        <div className="mt-auto pt-6">
          <PriceBlock price={journey.priceFrom} />
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button asChild variant="default">
              <Link to="/journeys/$slug" params={{ slug: journey.slug }}>
                View Itinerary
              </Link>
            </Button>
            <Button asChild variant="cta">
              <Link to="/journeys/$slug" params={{ slug: journey.slug }} hash="enquire">
                Enquire
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
