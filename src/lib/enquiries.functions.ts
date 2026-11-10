import { createServerFn } from "@tanstack/react-start";

import { enquirySchema, newsletterSchema } from "./enquiry-schema";

/** Stores a trip enquiry. Visitors can only insert; nobody can read rows through the public API. */
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("trip_enquiries").insert({
      source: data.source,
      package_name: data.packageName ?? null,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      country: data.country ?? null,
      travel_start: data.travelStart ?? null,
      travel_end: data.travelEnd ?? null,
      flexible_month: data.flexibleMonth ?? null,
      trip_length: data.tripLength ?? null,
      adults: data.adults ?? null,
      children: data.children ?? null,
      children_ages: data.childrenAges ?? null,
      infants: data.infants ?? null,
      budget_range: data.budgetRange ?? null,
      interests: data.interests,
      accommodation_style: data.accommodationStyle ?? null,
      transport_preference: data.transportPreference ?? null,
      message: data.message ?? null,
      consent: data.consent,
    });
    if (error) {
      console.error("Enquiry insert failed", error);
      throw new Error("We couldn't send your enquiry just now. Please try again or message us on WhatsApp.");
    }
    return { ok: true as const };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => newsletterSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("newsletter_signups").insert({ email: data.email });
    if (error) {
      console.error("Newsletter insert failed", error);
      throw new Error("We couldn't sign you up just now. Please try again.");
    }
    return { ok: true as const };
  });
