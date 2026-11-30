import { createFileRoute, Link } from "@tanstack/react-router";
import beach from "@/assets/hero-beach.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/travel-information")({
  head: () => ({ meta: [
    { title: "Sri Lanka Travel Information | Hector Voyages" },
    { name: "description", content: "Practical starting points for your Sri Lanka holiday: seasonal advice, official visa guidance and considerate travel." },
    { property: "og:title", content: "Sri Lanka Travel Information | Hector Voyages" },
    { property: "og:description", content: "Prepare for your Sri Lanka journey with seasonal advice and official visa sources." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TravelInformationPage,
});
function TravelInformationPage() {
  return <><PageHero size="small" eyebrow="Before you travel" title="Sri Lanka travel information" image={beach} imageAlt="Palm-fringed bay in Sri Lanka" /><section className="container-site mt-12 grid gap-10 md:grid-cols-3"><div><h2 className="text-2xl">Seasons & weather</h2><p className="mt-3 leading-relaxed text-muted-foreground">Weather varies across the island. The south and west coasts are generally popular from December to April; the east coast from May to September. Rain can occur year-round. We’ll help match your route to your travel month.</p></div><div><h2 className="text-2xl">Visa & entry guidance</h2><p className="mt-3 leading-relaxed text-muted-foreground">Requirements vary by nationality and may change. Check the <a href="https://www.eta.gov.lk/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">official ETA portal</a> and the <a href="https://www.immigration.gov.lk/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Department of Immigration and Emigration</a> before travelling.</p></div><div><h2 className="text-2xl">Travel thoughtfully</h2><p className="mt-3 leading-relaxed text-muted-foreground">Dress respectfully at religious sites, ask before photographing people and keep your distance from wildlife. Carry a reusable bottle and support local businesses wherever possible.</p></div></section><section className="container-site mt-12"><Button asChild variant="cta"><Link to="/contact">Ask a travel question</Link></Button></section></>;
}