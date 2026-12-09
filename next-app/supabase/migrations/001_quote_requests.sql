-- Estrada Striping — quote lead intake
-- Run in the Supabase SQL editor (or via supabase db push) before enabling
-- SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY on the Next.js app.

create table if not exists public.quote_requests (
  id bigserial primary key,
  name text not null,
  phone text not null,
  email text not null,
  service text not null,
  notes text,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  constraint quote_requests_name_len check (char_length(name) <= 100),
  constraint quote_requests_phone_len check (char_length(phone) <= 30),
  constraint quote_requests_email_len check (char_length(email) <= 254),
  constraint quote_requests_service_len check (char_length(service) <= 100),
  constraint quote_requests_notes_len check (notes is null or char_length(notes) <= 2000)
);

create index if not exists quote_requests_created_at_idx
  on public.quote_requests (created_at desc);

alter table public.quote_requests enable row level security;

-- No public policies: inserts go through the Next.js API with the service role key.
-- Optionally allow authenticated owner reads later:
-- create policy "Owners can read quotes"
--   on public.quote_requests for select
--   to authenticated
--   using (true);

comment on table public.quote_requests is
  'Inbound free-estimate requests from the Estrada Striping website contact form.';
