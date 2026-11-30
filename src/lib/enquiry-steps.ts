import { enquirySchema, type EnquiryInput } from "./enquiry-schema";

export const enquiryStepFields = [
  ["name", "email", "phone", "country"],
  ["travelStart", "travelEnd", "flexibleMonth", "tripLength", "adults", "children", "childrenAges", "infants"],
  ["budgetRange", "interests", "accommodationStyle", "transportPreference"],
  ["message", "consent"],
] as const;

export function getEnquiryStepErrors(payload: Omit<EnquiryInput, "consent"> & { consent: boolean }, step: number): Record<string, string> {
  const errors: Record<string, string> = {};
  const relevant = new Set<string>(enquiryStepFields.slice(0, step + 1).flat());
  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (relevant.has(key)) errors[key] ??= issue.message;
    }
  }
  if (step >= 1 && payload.travelStart && payload.travelEnd && payload.travelEnd < payload.travelStart) {
    errors["travelEnd"] = "Return date must be after arrival";
  }
  return errors;
}

export function firstInvalidEnquiryStep(errors: Record<string, string>) {
  return enquiryStepFields.findIndex((fields) => fields.some((field) => Boolean(errors[field])));
}