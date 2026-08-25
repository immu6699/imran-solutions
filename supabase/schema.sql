create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  business_name text,
  email text not null,
  phone text,
  city text,
  service text not null,
  budget text,
  completion_date date,
  description text not null,
  preferred_contact text,
  lead_source text not null default 'Website',
  campaign_name text,
  landing_page text,
  follow_up_date date,
  status text not null default 'New' check (status in ('New','Contacted','Interested','Quotation Sent','Follow-up','Converted','Not Interested','Closed')),
  admin_notes text,
  private_notes text,
  unique (phone, service)
);

alter table public.enquiries enable row level security;
create policy "Public can submit enquiries" on public.enquiries for insert to anon, authenticated with check (true);
create policy "Admins can read enquiries" on public.enquiries for select to authenticated using (auth.uid() is not null);
create policy "Admins can update enquiries" on public.enquiries for update to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
