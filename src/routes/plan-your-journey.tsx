import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle, Route as RouteIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import heroImage from "@/assets/hero-beach.jpg";
import { WhatsAppIcon } from "@/components/site/Brand";
import { FieldError, PrivacyNote, fieldClass } from "@/components/site/EnquiryForms";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink } from "@/data/site";
import { getStyle, travelStyles } from "@/data/styles";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { firstInvalidEnquiryStep, getEnquiryStepErrors } from "@/lib/enquiry-steps";
import { cn } from "@/lib/utils";

type PlanSearch = { style?: string | undefined; month?: string | undefined; travellers?: number | undefined };

export const Route = createFileRoute("/plan-your-journey")({
  validateSearch: (search: Record<string, unknown>): PlanSearch => {
    const travellers = Number(search["travellers"]);
    return {
      style: typeof search["style"] === "string" && search["style"] ? search["style"] : undefined,
      month: typeof search["month"] === "string" && /^\d{4}-\d{2}$/.test(search["month"]) ? search["month"] : undefined,
      travellers: Number.isInteger(travellers) && travellers > 0 && travellers <= 30 ? travellers : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Plan Your Journey to Sri Lanka | Hector Voyages" },
      {
        name: "description",
        content:
          "Tell us about your dream Sri Lanka trip — dates, travellers, interests and style — and a local specialist will design your itinerary.",
      },
      { property: "og:title", content: "Plan Your Sri Lanka Journey | Hector Voyages" },
      { property: "og:description", content: "Share a few details and we'll design a tailor-made Sri Lanka itinerary for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlanPage,
});

const budgetOptions = [
  "Under USD 1,000",
  "USD 1,000 – 2,000",
  "USD 2,000 – 3,500",
  "USD 3,500 – 5,000",
  "USD 5,000+",
  "Not sure yet",
];
const accommodationOptions = ["Boutique", "Villa", "Beach resort", "Heritage", "Nature retreat", "Luxury"];
const transportOptions = ["Standard vehicle", "VIP vehicle"];
const interestOptions = [...travelStyles.map((s) => s.name), "Food & cooking", "Tea country", "Photography"];

type FormState = {
  name: string;
  email: string;
  phone: string;
  country: string;
  dateMode: "dates" | "flexible";
  travelStart: string;
  travelEnd: string;
  flexibleMonth: string;
  tripLength: string;
  adults: string;
  children: string;
  childrenAges: string;
  infants: string;
  budgetRange: string;
  interests: string[];
  accommodationStyle: string;
  transportPreference: string;
  message: string;
  consent: boolean;
};

const steps = ["About you", "Your trip", "Your style", "Final details"];

function toPayload(f: FormState) {
  return {
    source: "plan_your_journey" as const,
    name: f.name,
    email: f.email,
    phone: f.phone,
    country: f.country,
    travelStart: f.dateMode === "dates" ? f.travelStart : "",
    travelEnd: f.dateMode === "dates" ? f.travelEnd : "",
    flexibleMonth: f.dateMode === "flexible" ? f.flexibleMonth : "",
    tripLength: f.tripLength,
    adults: f.adults || undefined,
    children: f.children || undefined,
    childrenAges: f.childrenAges,
    infants: f.infants || undefined,
    budgetRange: f.budgetRange,
    interests: f.interests,
    accommodationStyle: f.accommodationStyle,
    transportPreference: f.transportPreference,
    message: f.message,
    consent: f.consent,
  };
}

const selectClass =
  "mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-4 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 md:text-sm";

function Field({ label, htmlFor, children, error, hint }: { label: string; htmlFor: string; children: ReactNode; error?: string | undefined; hint?: string | undefined }) {
  return (
    <div>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
      <FieldError message={error} />
    </div>
  );
}

function ChoiceChips({
  options,
  value,
  onToggle,
  multi,
  label,
}: {
  options: string[];
  value: string[] | string;
  onToggle: (v: string) => void;
  multi?: boolean;
  label: string;
}) {
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  return (
    <div role="group" aria-label={label} className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => (
        <Button
          variant="outline"
          key={o}
          type="button"
          onClick={() => onToggle(o)}
          aria-pressed={selected(o)}
          className={cn(
            "h-auto whitespace-normal rounded-full border px-4 py-2 text-left text-sm font-medium transition-colors",
            selected(o)
              ? "border-primary bg-primary text-primary-foreground"
              : "border-primary/20 bg-card text-primary hover:border-primary",
          )}
        >
          {multi && selected(o) ? "✓ " : ""}
          {o}
        </Button>
      ))}
    </div>
  );
}

function PlanPage() {
  const search = Route.useSearch();
  const initialStyle = getStyle(search["style"]);

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    country: "",
    dateMode: search["month"] ? "flexible" : "dates",
    travelStart: "",
    travelEnd: "",
    flexibleMonth: search["month"] ?? "",
    tripLength: "",
    adults: String(search["travellers"] ?? 2),
    children: "0",
    childrenAges: "",
    infants: "0",
    budgetRange: "",
    interests: initialStyle ? [initialStyle.name] : [],
    accommodationStyle: "",
    transportPreference: "",
    message: "",
    consent: false,
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  function validate(upTo: number) {
    const next = getEnquiryStepErrors(toPayload(form), upTo);
    setErrors(next);
    return next;
  }

  function goNext() {
    if (Object.keys(validate(step)).length > 0) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
    document.getElementById("plan-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function onSubmit() {
    const next = validate(steps.length - 1);
    if (Object.keys(next).length > 0) {
      const first = firstInvalidEnquiryStep(next);
      if (first >= 0) setStep(first);
      document.getElementById("plan-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setStatus("sending");
    setServerError(null);
    try {
      await submitEnquiry({ data: toPayload(form) });
      setStatus("sent");
      document.getElementById("plan-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const progress = status === "sent" ? 100 : ((step + 1) / steps.length) * 100;

  return (
    <>
      <PageHero
        size="small"
        eyebrow="Plan your journey"
        title="Plan your Sri Lanka journey"
        intro="Four short steps. A local specialist will reply with ideas, honest advice and a draft itinerary — no obligation and nothing to pay online."
        image={heroImage}
        imageAlt="Palm trees over a turquoise bay at golden hour"
      />

      <section id="plan-form" className="container-site mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {status === "sent" ? (
            <ThankYou name={form.name} />
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (step < steps.length - 1) goNext();
                else onSubmit();
              }}
            >
              <div>
                <div className="flex items-center justify-between text-sm">
                  <p className="font-semibold text-primary">
                    Step {step + 1} of {steps.length}: {steps[step]}
                  </p>
                  <p className="text-muted-foreground">{Math.round(progress)}%</p>
                </div>
                <Progress value={progress} className="mt-3 h-2 bg-secondary [&>div]:bg-accent" aria-label="Form progress" />
                <ol className="mt-4 hidden grid-cols-4 gap-2 text-xs sm:grid">
                  {steps.map((s, i) => (
                    <li key={s} className={cn("font-medium", i <= step ? "text-primary" : "text-muted-foreground")}>
                      {i + 1}. {s}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10 space-y-6">
                {step === 0 && (
                  <>
                    <h2 className="text-2xl font-medium sm:text-3xl">First, a little about you</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" htmlFor="p-name" error={errors["name"]}>
                        <Input id="p-name" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["name"]} />
                      </Field>
                      <Field label="Email" htmlFor="p-email" error={errors["email"]}>
                        <Input id="p-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["email"]} />
                      </Field>
                      <Field label="Phone / WhatsApp" htmlFor="p-phone" error={errors["phone"]} hint="Include your country code">
                        <Input id="p-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                      <Field label="Country of residence" htmlFor="p-country" error={errors["country"]}>
                        <Input id="p-country" autoComplete="country-name" value={form.country} onChange={(e) => set("country", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2 className="text-2xl font-medium sm:text-3xl">When, and who's coming?</h2>
                    <div>
                      <p className="text-sm font-medium">Travel dates</p>
                      <ChoiceChips
                        label="Travel dates"
                        options={["I have dates", "I'm flexible"]}
                        value={form.dateMode === "dates" ? "I have dates" : "I'm flexible"}
                        onToggle={(v) => set("dateMode", v === "I have dates" ? "dates" : "flexible")}
                      />
                    </div>
                    {form.dateMode === "dates" ? (
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Arrival date" htmlFor="p-start" error={errors["travelStart"]}>
                          <Input id="p-start" type="date" value={form.travelStart} onChange={(e) => set("travelStart", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                        </Field>
                        <Field label="Departure date" htmlFor="p-end" error={errors["travelEnd"]}>
                          <Input id="p-end" type="date" value={form.travelEnd} min={form.travelStart || undefined} onChange={(e) => set("travelEnd", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                        </Field>
                      </div>
                    ) : (
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Preferred month" htmlFor="p-month" error={errors["flexibleMonth"]}>
                          <Input id="p-month" type="month" value={form.flexibleMonth} onChange={(e) => set("flexibleMonth", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                        </Field>
                        <Field label="Trip length" htmlFor="p-length" error={errors["tripLength"]}>
                          <select id="p-length" value={form.tripLength} onChange={(e) => set("tripLength", e.target.value)} className={selectClass}>
                            <option value="">Select…</option>
                            {["Up to 7 days", "8–10 days", "11–14 days", "15+ days", "Not sure yet"].map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    )}
                    {form.dateMode === "dates" && (
                      <Field label="Trip length" htmlFor="p-length" error={errors["tripLength"]}>
                        <select id="p-length" value={form.tripLength} onChange={(e) => set("tripLength", e.target.value)} className={selectClass}>
                          <option value="">Select…</option>
                          {["Up to 7 days", "8–10 days", "11–14 days", "15+ days", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </Field>
                    )}
                    <div className="grid gap-5 sm:grid-cols-3">
                      <Field label="Adults" htmlFor="p-adults" error={errors["adults"]}>
                        <Input id="p-adults" type="number" min={0} max={30} value={form.adults} onChange={(e) => set("adults", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                      <Field label="Children (2–11)" htmlFor="p-children" error={errors["children"]}>
                        <Input id="p-children" type="number" min={0} max={30} value={form.children} onChange={(e) => set("children", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                      <Field label="Infants (under 2)" htmlFor="p-infants" error={errors["infants"]}>
                        <Input id="p-infants" type="number" min={0} max={30} value={form.infants} onChange={(e) => set("infants", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                    </div>
                    {Number(form.children) > 0 && (
                      <Field label="Children's ages" htmlFor="p-ages" error={errors["childrenAges"]} hint="e.g. 4, 7 and 10">
                        <Input id="p-ages" value={form.childrenAges} onChange={(e) => set("childrenAges", e.target.value)} className={cn(fieldClass, "mt-1.5")} />
                      </Field>
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="text-2xl font-medium sm:text-3xl">How do you like to travel?</h2>
                    <Field label="Budget per person (excluding flights)" htmlFor="p-budget" error={errors["budgetRange"]}>
                      <select id="p-budget" value={form.budgetRange} onChange={(e) => set("budgetRange", e.target.value)} className={selectClass}>
                        <option value="">Select a range…</option>
                        {budgetOptions.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </Field>
                    <div>
                      <p className="text-sm font-medium">Interests <span className="font-normal text-muted-foreground">(choose any)</span></p>
                      <ChoiceChips
                        multi
                        label="Interests"
                        options={interestOptions}
                        value={form.interests}
                        onToggle={(v) =>
                          set("interests", form.interests.includes(v) ? form.interests.filter((x) => x !== v) : [...form.interests, v])
                        }
                      />
                      <FieldError message={errors["interests"]} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Accommodation style</p>
                      <ChoiceChips
                        label="Accommodation style"
                        options={accommodationOptions}
                        value={form.accommodationStyle}
                        onToggle={(v) => set("accommodationStyle", form.accommodationStyle === v ? "" : v)}
                      />
                      <FieldError message={errors["accommodationStyle"]} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Transport preference</p>
                      <ChoiceChips
                        label="Transport preference"
                        options={transportOptions}
                        value={form.transportPreference}
                        onToggle={(v) => set("transportPreference", form.transportPreference === v ? "" : v)}
                      />
                      <FieldError message={errors["transportPreference"]} />
                      <p className="mt-2 text-xs text-muted-foreground">
                        Both include a private chauffeur. <Link to="/private-transport" className="underline underline-offset-2">Compare vehicles</Link>
                      </p>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="text-2xl font-medium sm:text-3xl">Anything else we should know?</h2>
                    <div className="border-y py-5">
                      <h3 className="text-xl">Your journey at a glance</h3>
                      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                        {[
                          ["Contact", `${form.name} · ${form.email}`],
                          ["Travel", form.dateMode === "dates" ? [form.travelStart, form.travelEnd].filter(Boolean).join(" to ") || "Dates to be decided" : form.flexibleMonth || "Flexible dates"],
                          ["Travellers", `${form.adults || 0} adults, ${form.children || 0} children, ${form.infants || 0} infants`],
                          ["Trip length", form.tripLength || "To be decided"],
                          ["Budget per person", form.budgetRange || "To be discussed"],
                          ["Interests", form.interests.join(", ") || "Open to suggestions"],
                          ["Accommodation", form.accommodationStyle || "Open to suggestions"],
                          ["Transport", form.transportPreference || "To be discussed"],
                        ].map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-muted-foreground">{label}</dt><dd className="mt-1 break-words font-medium">{value}</dd></div>)}
                      </dl>
                      <Button type="button" variant="ghost" className="mt-4" onClick={() => setStep(0)}><ArrowLeft aria-hidden="true" /> Edit my details</Button>
                    </div>
                    <Field label="Special requests" htmlFor="p-message" error={errors["message"]} hint="Celebrations, dietary needs, mobility, must-sees…">
                      <Textarea id="p-message" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} className="mt-1.5 rounded-xl bg-card px-4 py-3 text-base md:text-sm" />
                    </Field>
                    <div>
                      <label className="flex items-start gap-3 text-sm">
                        <Checkbox checked={form.consent} onCheckedChange={(v) => set("consent", v === true)} className="mt-0.5" aria-invalid={!!errors["consent"]} />
                        <span>I agree to Hector Voyages storing my details and contacting me about this enquiry.</span>
                      </label>
                      <FieldError message={errors["consent"]} />
                    </div>
                    <PrivacyNote />
                  </>
                )}
              </div>

              {serverError && <p className="mt-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{serverError}</p>}

              <div className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                {step > 0 ? (
                  <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
                    <ArrowLeft aria-hidden="true" /> Back
                  </Button>
                ) : (
                  <span />
                )}
                <Button type="submit" variant="cta" size="lg" disabled={status === "sending"}>
                  {status === "sending" && <Loader2 className="animate-spin" aria-hidden="true" />}
                  {step < steps.length - 1 ? (
                    <>
                      Continue <ArrowRight aria-hidden="true" />
                    </>
                  ) : (
                    "Send my enquiry"
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="border-l-2 border-accent bg-primary p-6 text-on-dark">
            <p className="font-script text-xl text-accent">Prefer to chat?</p>
            <h2 className="mt-1 text-2xl text-on-dark">Talk to us on WhatsApp</h2>
            <p className="mt-2 text-sm text-on-dark-muted">Send a quick message and we'll take it from there.</p>
            <Button asChild variant="whatsapp" size="lg" className="mt-5 w-full">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" /> Or chat on WhatsApp instead
              </a>
            </Button>
          </div>
          <div className="border-t pt-6">
            <h2 className="text-xl">What happens next</h2>
            <ol className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-accent-deep" aria-hidden="true" /> We reply by email, usually within one working day.</li>
              <li className="flex gap-3"><MessageCircle className="h-5 w-5 shrink-0 text-accent-deep" aria-hidden="true" /> A short chat to understand exactly what you want.</li>
              <li className="flex gap-3"><RouteIcon className="h-5 w-5 shrink-0 text-accent-deep" aria-hidden="true" /> A draft itinerary and quote, refined until it's right.</li>
            </ol>
          </div>
        </aside>
      </section>
    </>
  );
}

function ThankYou({ name }: { name: string }) {
  const first = name.trim().split(" ")[0];
  return (
    <div className="py-6 text-center" role="status">
      <CheckCircle2 className="mx-auto h-14 w-14 text-whatsapp" aria-hidden="true" />
      <p className="mt-4 font-script text-2xl text-accent-deep">Ayubowan{first ? `, ${first}` : ""}!</p>
      <h2 className="mt-1 text-4xl font-medium">Thank you — your enquiry is with us</h2>
      <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
        A Hector Voyages travel specialist will read every detail and reply by email, usually within one working day.
      </p>
      <ol className="mx-auto mt-8 grid max-w-2xl gap-4 text-left sm:grid-cols-3">
        {[
          ["1", "We review your wishes", "and check seasons, stays and availability."],
          ["2", "We send ideas", "with a draft itinerary and indicative pricing."],
          ["3", "We refine together", "until your journey feels just right."],
        ].map(([n, t, d]) => (
          <li key={n} className="rounded-2xl bg-secondary p-4">
            <p className="font-serif text-2xl text-accent-deep">{n}</p>
            <p className="mt-1 font-semibold text-primary">{t}</p>
            <p className="text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild variant="default" size="lg">
          <Link to="/journeys">Browse journeys</Link>
        </Button>
        <Button asChild variant="whatsapp" size="lg">
          <a href={whatsappLink("Hello Hector Voyages! I've just sent an enquiry through your website.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" /> Message us on WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
