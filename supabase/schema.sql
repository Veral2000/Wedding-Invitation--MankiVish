-- Run this script in the Supabase SQL editor.
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(guest_name) between 1 and 100),
  phone text not null check (char_length(phone) between 1 and 20),
  attendance text not null check (attendance in ('joyfully-accept', 'regretfully-decline')),
  guest_count integer not null default 0 check (guest_count between 0 and 6),
  message text check (message is null or char_length(message) <= 500),
  created_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;

-- No public SELECT/UPDATE/DELETE policies are created.
-- The Next.js API route uses the server-side service role key; never expose it in the browser.
