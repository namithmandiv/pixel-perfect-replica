import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import beach from "@/assets/hero-beach.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { policyPages } from "@/data/site";

export const Route = createFileRoute("/policies/$policy")({
  loader: ({ params }) => {
    const policy = policyPages.find((p) => p.slug === params.policy);
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.label ?? "Policy Unavailable"} | Hector Voyages` },
    { name: "description", content: `Read the status of Hector Voyages’ ${loaderData?.label.toLowerCase() ?? "travel policy"} and contact our team for current terms.` },
    { property: "og:title", content: `${loaderData?.label ?? "Policy Unavailable"} | Hector Voyages` },
    { property: "og:description", content: "Contact Hector Voyages for the current terms applicable to your enquiry." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PolicyPage,
});

function PolicyPage() {
  const policy = Route.useLoaderData();
  return <><PageHero size="small" eyebrow="Policies" title={policy.label} image={beach} imageAlt="Sri Lankan coast with palm trees" /><section className="container-site mt-12"><div className="max-w-2xl"><h2 className="text-3xl">Policy awaiting confirmation</h2><p className="mt-4 leading-relaxed text-muted-foreground">This page is a placeholder, not a final policy. Our team will provide the applicable terms before you confirm a booking. Please contact us with any questions about how your information is handled, payments or cancellations.</p><Button asChild variant="cta" className="mt-6"><Link to="/contact">Contact our team</Link></Button></div></section></>;
}