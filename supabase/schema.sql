create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  church_name text,
  attendee_category text not null check (attendee_category in ('Jemaat', 'Panitia', 'Tamu Umum', 'Pendeta / Pelayan')),
  ticket_type text not null check (ticket_type in ('Regular', 'VIP', 'Undangan')),
  notes text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'checked_in')),
  created_at timestamptz not null default now()
);

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);
create index if not exists registrations_email_idx on public.registrations (email);
create index if not exists registrations_status_idx on public.registrations (status);
