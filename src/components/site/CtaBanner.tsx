import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./Brand";
import { NewsletterForm } from "./EnquiryForms";
import { Reveal } from "./Reveal";

export function CtaBanner({
  image,
  imageAlt,
  title = "Let's design your Sri Lanka.",
  text = "Share a few details and a local travel specialist will come back with ideas, honest advice and a draft itinerary — no obligation.",
  withNewsletter = false,
}: {
  image: string;
  imageAlt: string;
  title?: string;
  text?: string;
  withNewsletter?: boolean;
}) {
  return (
    <section className="container-site mt-24">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-primary-deep">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-banner-scrim" aria-hidden="true" />
        <div className="grid gap-10 px-6 py-14 sm:px-12 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="max-w-xl">
            <p className="font-script text-2xl text-accent">Ready when you are</p>
            <h2 className="mt-2 text-balance text-4xl font-medium leading-tight text-on-dark md:text-5xl">{title}</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-on-dark-muted">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="cta" size="xl">
                <Link to="/plan-your-journey">Start Planning</Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
          {withNewsletter && (
            <div className="rounded-2xl border border-on-dark/15 bg-primary-deep/50 p-6 backdrop-blur-md">
              <h3 className="text-2xl text-on-dark">Travel notes from the island</h3>
              <p className="mb-4 mt-1 text-sm text-on-dark-muted">Seasonal tips, new stays and journey ideas.</p>
              <NewsletterForm />
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
