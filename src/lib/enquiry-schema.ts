import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const optionalCount = z.coerce.number().int().min(0).max(30).optional();

export const enquirySources = [
  "plan_your_journey",
  "package",
  "stay",
  "experience",
  "transport",
  "contact",
] as const;

export const enquirySchema = z.object({
  source: z.enum(enquirySources),
  packageName: optionalText(200),
  name: z.string().trim().min(1, "Please tell us your name").max(200),
  email: z.string().trim().email("Please enter a valid email").max(320),
  phone: optionalText(40),
  country: optionalText(100),
  travelStart: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  travelEnd: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  flexibleMonth: optionalText(40),
  tripLength: optionalText(40),
  adults: optionalCount,
  children: optionalCount,
  childrenAges: optionalText(120),
  infants: optionalCount,
  budgetRange: optionalText(60),
  interests: z.array(z.string().trim().max(60)).max(20).default([]),
  accommodationStyle: optionalText(60),
  transportPreference: optionalText(60),
  message: optionalText(3000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree so we can reply to your enquiry" }),
  }),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(320),
});
