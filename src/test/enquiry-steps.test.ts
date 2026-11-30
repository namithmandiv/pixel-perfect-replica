import { describe, expect, it } from "vitest";
import { firstInvalidEnquiryStep, getEnquiryStepErrors } from "@/lib/enquiry-steps";
import { enquirySchema } from "@/lib/enquiry-schema";
import { site, whatsappLink } from "@/data/site";

const enquiry = { source: "plan_your_journey" as const, name: "Test Traveller", email: "traveller@example.com", consent: true as const };

describe("Journey enquiries", () => {
  it("requires consent before final submission", () => {
    expect(getEnquiryStepErrors({ ...enquiry, consent: false }, 3)["consent"]).toBeDefined();
    expect(getEnquiryStepErrors(enquiry, 3)["consent"]).toBeUndefined();
  });
  it("does not require final consent during the first step", () => {
    expect(getEnquiryStepErrors({ ...enquiry, consent: false }, 0)).toEqual({});
  });
  it("returns the earliest invalid step from fresh errors", () => {
    const errors = getEnquiryStepErrors({ ...enquiry, email: "invalid" }, 3);
    expect(firstInvalidEnquiryStep(errors)).toBe(0);
  });
  it("checks departure order at the trip step", () => {
    const errors = getEnquiryStepErrors({ ...enquiry, travelStart: "2027-03-20", travelEnd: "2027-03-19" }, 1);
    expect(errors["travelEnd"]).toBeDefined();
    expect(firstInvalidEnquiryStep(errors)).toBe(1);
  });
  it("stores the requested traveller details and travel preferences", () => {
    const parsed = enquirySchema.parse({ ...enquiry, adults: "2", children: "1", childrenAges: "7", infants: "1", flexibleMonth: "2027-03", tripLength: "8–10 days", interests: ["Wildlife Safaris"], accommodationStyle: "Boutique", transportPreference: "VIP vehicle" });
    expect(parsed).toMatchObject({ adults: 2, children: 1, childrenAges: "7", infants: 1, flexibleMonth: "2027-03", tripLength: "8–10 days", interests: ["Wildlife Safaris"], accommodationStyle: "Boutique", transportPreference: "VIP vehicle" });
  });
});

describe("Confirmed contact number", () => {
  it("uses +94 71 912 7768 for phone and WhatsApp", () => {
    expect(site.phoneDisplay).toBe("+94 71 912 7768");
    expect(site.phoneHref).toBe("tel:+94719127768");
    expect(new URL(whatsappLink()).pathname).toBe("/94719127768");
  });
});