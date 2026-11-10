CREATE TABLE public.trip_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  source text NOT NULL DEFAULT 'plan_your_journey',
  package_name text,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text,
  travel_start date,
  travel_end date,
  flexible_month text,
  trip_length text,
  adults integer,
  children integer,
  children_ages text,
  infants integer,
  budget_range text,
  interests text[] NOT NULL DEFAULT '{}',
  accommodation_style text,
  transport_preference text,
  message text,
  consent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new'
);

GRANT INSERT ON public.trip_enquiries TO anon, authenticated;
GRANT ALL ON public.trip_enquiries TO service_role;
ALTER TABLE public.trip_enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit enquiries"
  ON public.trip_enquiries FOR INSERT TO anon, authenticated
  WITH CHECK (consent = true AND length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 320 AND status = 'new');

CREATE TABLE public.newsletter_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  email text NOT NULL
);

GRANT INSERT ON public.newsletter_signups TO anon, authenticated;
GRANT ALL ON public.newsletter_signups TO service_role;
ALTER TABLE public.newsletter_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can sign up to the newsletter"
  ON public.newsletter_signups FOR INSERT TO anon, authenticated
  WITH CHECK (length(email) BETWEEN 3 AND 320);