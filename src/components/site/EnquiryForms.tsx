import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink } from "@/data/site";
import { submitEnquiry, subscribeNewsletter } from "@/lib/enquiries.functions";
import { enquirySchema, newsletterSchema, type enquirySources } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./Brand";

export const fieldClass =
  "h-12 rounded-xl border-input bg-card px-4 text-base shadow-none focus-visible:ring-2 focus-visible:ring-primary/30 md:text-sm";

export function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-destructive">{message}</p>;
}

export function PrivacyNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)}>
      We use your details only to reply to your enquiry and plan your trip. We never sell your data. See our{" "}
      <a href="/policies/privacy" className="underline underline-offset-2 hover:text-primary">
        privacy policy
      </a>
      .
    </p>
  );
}

/** Short enquiry form used on journey, stay, experience, transport and contact pages. */
export function ShortEnquiryForm({
  source,
  packageName,
  showTravelFields = true,
  submitLabel = "Send enquiry",
  messagePlaceholder = "Tell us a little about your plans…",
  whatsappMessage,
  className,
}: {
  source: (typeof enquirySources)[number];
  packageName?: string;
  showTravelFields?: boolean;
  submitLabel?: string;
  messagePlaceholder?: string;
  whatsappMessage?: string;
  className?: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      source,
      packageName,
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      flexibleMonth: String(fd.get("month") ?? ""),
      adults: fd.get("travellers") ? String(fd.get("travellers")) : undefined,
      message: String(fd.get("message") ?? ""),
      interests: [],
      consent,
    };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    setServerError(null);
    try {
      await submitEnquiry({ data: payload });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className={cn("rounded-2xl bg-secondary p-6 text-center", className)} role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-whatsapp" aria-hidden="true" />
        <h3 className="mt-3 text-2xl">Thank you!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your enquiry{packageName ? ` about ${packageName}` : ""} is with our team. We'll reply by email, usually within
          one working day.
        </p>
      </div>
    );
  }

  const id = (n: string) => `${source}-${n}`;

  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-4", className)}>
      {packageName && (
        <div className="rounded-xl bg-secondary px-4 py-3 text-sm">
          <span className="text-muted-foreground">Enquiring about: </span>
          <span className="font-semibold text-primary">{packageName}</span>
        </div>
      )}
      <div>
        <Label htmlFor={id("name")}>Full name</Label>
        <Input id={id("name")} name="name" autoComplete="name" className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["name"]} />
        <FieldError message={errors["name"]} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={id("email")}>Email</Label>
          <Input id={id("email")} name="email" type="email" autoComplete="email" className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["email"]} />
          <FieldError message={errors["email"]} />
        </div>
        <div>
          <Label htmlFor={id("phone")}>Phone / WhatsApp</Label>
          <Input id={id("phone")} name="phone" type="tel" autoComplete="tel" className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["phone"]} />
          <FieldError message={errors["phone"]} />
        </div>
      </div>
      {showTravelFields && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor={id("month")}>Travel month</Label>
            <Input id={id("month")} name="month" type="month" className={cn(fieldClass, "mt-1.5")} />
          </div>
          <div>
            <Label htmlFor={id("travellers")}>Travellers</Label>
            <Input id={id("travellers")} name="travellers" type="number" min={1} max={30} defaultValue={2} className={cn(fieldClass, "mt-1.5")} aria-invalid={!!errors["adults"]} />
            <FieldError message={errors["adults"]} />
          </div>
        </div>
      )}
      <div>
        <Label htmlFor={id("message")}>Message</Label>
        <Textarea id={id("message")} name="message" rows={3} placeholder={messagePlaceholder} className="mt-1.5 min-h-24 rounded-xl bg-card px-4 py-3 text-base md:text-sm" aria-invalid={!!errors["message"]} />
        <FieldError message={errors["message"]} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <Checkbox checked={consent} onCheckedChange={(v) => setConsent(v === true)} className="mt-0.5" aria-invalid={!!errors["consent"]} />
          <span>I agree to Hector Voyages contacting me about this enquiry.</span>
        </label>
        <FieldError message={errors["consent"]} />
      </div>
      {serverError && <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{serverError}</p>}
      <Button type="submit" variant="cta" size="lg" className="w-full" disabled={status === "sending"}>
        {status === "sending" && <Loader2 className="animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
      <Button asChild variant="whatsapp" size="lg" className="w-full">
        <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="h-5 w-5" /> Or chat on WhatsApp
        </a>
      </Button>
      <PrivacyNote />
    </form>
  );
}

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "default" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a valid email");
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      await subscribeNewsletter({ data: { email } });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className={cn("flex items-center gap-2 text-sm font-medium", tone === "light" ? "text-on-dark" : "text-primary")}>
        <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" /> Thank you — you're on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          className={cn(fieldClass, "flex-1", tone === "light" && "border-on-dark/30 bg-on-dark/10 text-on-dark placeholder:text-on-dark-muted")}
        />
        <Button type="submit" variant="cta" size="lg" className="h-12" disabled={status === "sending"}>
          {status === "sending" && <Loader2 className="animate-spin" aria-hidden="true" />}
          Subscribe
        </Button>
      </div>
      {error && <p className={cn("mt-2 text-xs", tone === "light" ? "text-accent" : "text-destructive")}>{error}</p>}
      <p className={cn("mt-2 text-xs", tone === "light" ? "text-on-dark-muted" : "text-muted-foreground")}>
        Occasional travel inspiration. Unsubscribe any time.
      </p>
    </form>
  );
}
