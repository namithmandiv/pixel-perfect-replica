import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useState } from "react";

import beach from "@/assets/hero-beach.jpg";
import { WhatsAppIcon } from "@/components/site/Brand";
import { ShortEnquiryForm } from "@/components/site/EnquiryForms";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Hector Voyages | Let’s Plan Your Sri Lanka Trip" },
    { name: "description", content: "Get in touch with Hector Voyages about your Sri Lanka holiday. Send an enquiry or speak to our local team about a private, tailor-made journey." },
    { property: "og:title", content: "Contact Hector Voyages | Start a Conversation" },
    { property: "og:description", content: "Send your travel questions to our Sri Lanka team and start planning your journey." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  const [showMap, setShowMap] = useState(false);
  return <>
    <PageHero size="small" eyebrow="Contact" title="Contact Hector Voyages" intro="A question, an idea, a journey in mind? We’d love to hear from you." image={beach} imageAlt="Sunlit palms beside a clear turquoise bay in Sri Lanka" />
    <section className="container-site mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h2 className="text-3xl sm:text-4xl">Let’s start a conversation</h2>
        <p className="mb-8 mt-3 text-muted-foreground">Send us your questions or a few thoughts about your trip.</p>
        <ShortEnquiryForm source="contact" showTravelFields={false} submitLabel="Send message" messagePlaceholder="What would you like to know about travelling with us?" />
      </div>
      <aside className="min-w-0 border-t pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <p className="font-script text-xl text-accent-deep">Here in Sri Lanka</p>
        <h2 className="mt-2 text-3xl">A local team, a direct conversation</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">Prefer to talk through your ideas? Reach out by WhatsApp or email, or share more details in our journey planner.</p>
        <p className="mt-5 border-l-2 border-accent pl-4 text-sm text-muted-foreground">Email, office address and opening hours are placeholders pending confirmation. Our phone and WhatsApp number are confirmed.</p>
        <dl className="mt-8 space-y-6">
          <div className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-accent-deep" aria-hidden="true" /><div className="min-w-0"><dt className="text-sm text-muted-foreground">Email</dt><dd><a href={`mailto:${site.email}`} className="break-all font-semibold text-primary underline-offset-4 hover:underline">{site.email}</a></dd></div></div>
          <div className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-accent-deep" aria-hidden="true" /><div><dt className="text-sm text-muted-foreground">Phone / WhatsApp</dt><dd><a href={site.phoneHref} className="font-semibold text-primary underline-offset-4 hover:underline">{site.phoneDisplay}</a></dd></div></div>
          <div className="flex gap-4"><Clock className="mt-1 size-5 shrink-0 text-accent-deep" aria-hidden="true" /><div><dt className="text-sm text-muted-foreground">Office hours</dt><dd className="mt-1 text-sm">{site.hours}</dd></div></div>
          <div className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-accent-deep" aria-hidden="true" /><div><dt className="text-sm text-muted-foreground">Location</dt><dd className="font-semibold text-primary">{site.address}</dd></div></div>
        </dl>
        <div className="mt-8 flex flex-col gap-3"><Button asChild variant="whatsapp" size="lg"><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> Chat on WhatsApp</a></Button><Button asChild variant="outline" size="lg"><Link to="/plan-your-journey">Plan Your Journey <ArrowUpRight aria-hidden="true" /></Link></Button></div>
      </aside>
    </section>
    <section className="container-site mt-16 border-t pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-3xl">Colombo, Sri Lanka</h2><p className="mt-2 text-sm text-muted-foreground">General city map — our office address is yet to be confirmed.</p></div><Button asChild variant="outline"><a href="https://www.google.com/maps/search/?api=1&query=Colombo%2C%20Sri%20Lanka" target="_blank" rel="noopener noreferrer">Open Google Maps <ArrowUpRight aria-hidden="true" /></a></Button></div>
      <div className="mt-6 flex aspect-[4/3] max-h-96 w-full items-center justify-center overflow-hidden bg-secondary sm:aspect-[3/1]">
        {showMap ? <iframe title="Map of Colombo, Sri Lanka" src="https://maps.google.com/maps?q=Colombo%2C%20Sri%20Lanka&z=11&output=embed" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full border-0" /> : <div className="px-5 text-center"><MapPin className="mx-auto size-8 text-accent-deep" aria-hidden="true" /><p className="mb-4 mt-3 text-sm text-muted-foreground">Loading this map connects to Google Maps.</p><Button variant="outline" onClick={() => setShowMap(true)}>Show map</Button></div>}
      </div>
    </section>
  </>;
}