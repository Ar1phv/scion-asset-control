CREATE TABLE public.enterprise_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  organisation text NOT NULL,
  team_size text,
  message text NOT NULL
);
GRANT ALL ON public.enterprise_enquiries TO service_role;
ALTER TABLE public.enterprise_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX enterprise_enquiries_created_at_idx ON public.enterprise_enquiries (created_at DESC);