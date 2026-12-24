CREATE TABLE public.waitlist_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  email text NOT NULL,
  wallet_address text
);
GRANT ALL ON public.waitlist_signups TO service_role;
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX waitlist_signups_email_key ON public.waitlist_signups (lower(email));
CREATE INDEX waitlist_signups_created_at_idx ON public.waitlist_signups (created_at DESC);