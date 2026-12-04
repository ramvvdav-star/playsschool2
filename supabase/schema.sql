-- Daffodils School (Inder Puri, New Delhi) — Complete Supabase PostgreSQL Schema & RLS Policies
-- Run this in your Supabase SQL Editor to provision all 17 tables, storage bucket, and security rules.

create extension if not exists "pgcrypto";

-- 1. Admin Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default 'School Administrator',
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helper function to check admin authorization safely in RLS
create or replace function public.is_school_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- 2. School Settings
create table if not exists public.school_settings (
  id integer primary key default 1 check (id = 1),
  school_name text not null default 'Daffodils School',
  established_year integer not null default 1991,
  tagline text not null default 'Little Steps. Big Dreams. Beautiful Beginnings.',
  address text not null default 'R-32, Block B, Near C Park, Inder Puri, New Delhi – 110012, India',
  management_contact text not null default 'Kartik Kapil',
  email text not null default 'kartik.kapil@gmail.com',
  phones jsonb not null default '["+91 84471 13443", "+91 99111 18187", "+91 11 2583 1546"]'::jsonb,
  whatsapp_number text not null default '',
  whatsapp_prefill text not null default 'Hello, I would like to enquire about admissions at Daffodils School, Inder Puri.',
  facebook_url text not null default 'https://www.facebook.com/daffodilsplayschool/',
  instagram_handle text not null default '',
  instagram_verified boolean not null default false,
  operating_hours_confirmed boolean not null default false,
  operating_hours_text text not null default 'Please contact the school office to confirm current preschool and daycare timings.',
  logo_url text not null default '',
  brand_colors jsonb not null default '{"yellow":"#FFD84D","orange":"#FF9A62","pink":"#F7B8C9","green":"#79B982","blue":"#8CCDF0","lavender":"#B9A7E8","cream":"#FFF9EC","navy":"#26354A"}'::jsonb,
  seo_title text not null default 'Daffodils School, Inder Puri | Preschool & Daycare Since 1991',
  seo_description text not null default 'A warm, nurturing preschool and daycare in Inder Puri, New Delhi since 1991. Explore Playgroup, Nursery, LKG, UKG, daycare, and creative activities.',
  maps_query text not null default 'Daffodils+School+R-32+Block+B+Inder+Puri+New+Delhi+110012',
  external_rating_note text not null default '',
  updated_at timestamptz not null default now()
);

-- 3. Homepage Sections (CMS Editable Copy)
create table if not exists public.homepage_sections (
  id text primary key,
  title text not null,
  subtitle text not null default '',
  body text not null default '',
  cta_label text not null default '',
  cta_href text not null default '',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 4. Preschool Programmes
create table if not exists public.programmes (
  id text primary key,
  name text not null,
  slug text not null unique,
  age_range text not null,
  age_note text not null default 'Age eligibility is subject to school confirmation.',
  overview text not null,
  learning_goals jsonb not null default '[]'::jsonb,
  daily_activities jsonb not null default '[]'::jsonb,
  language_development text not null default '',
  numeracy_development text not null default '',
  creativity_development text not null default '',
  social_development text not null default '',
  sample_routine jsonb not null default '[]'::jsonb,
  accent_color text not null default '#FFD84D',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 5. After-School & Enrichment Activities
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Arts & Creativity', 'Music & Performing Arts', 'Sports & Movement', 'Academic & Intellectual Skills')),
  description text not null,
  age_suitability text not null default 'Subject to school confirmation',
  schedule_text text not null default 'Contact school for batch timings',
  included_in_tuition boolean not null default false,
  is_currently_offered boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 6. Facilities & Safety
create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text not null,
  is_confirmed boolean not null default false,
  confirmation_note text not null default 'Details available on campus visit and confirmation with school management.',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 7. Daily Schedule (Illustrative Routine)
create table if not exists public.daily_schedule (
  id uuid primary key default gen_random_uuid(),
  stage_number integer not null,
  title text not null,
  time_label text not null,
  description text not null,
  schedule_type text not null default 'preschool' check (schedule_type in ('preschool', 'daycare')),
  is_confirmed boolean not null default false,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 8. Admission Enquiries (Private PII)
create table if not exists public.admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null,
  child_name text not null,
  child_dob text not null,
  programme_interested text not null,
  phone text not null,
  email text not null,
  preferred_visit_date text default '',
  message text default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'visit_scheduled', 'completed', 'archived')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Daycare Enquiries (Private PII)
create table if not exists public.daycare_enquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null,
  child_age text not null,
  care_type text not null,
  preferred_days text not null,
  expected_start_date text default '',
  preferred_timings text not null,
  phone text not null,
  additional_requirements text default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'visit_scheduled', 'completed', 'archived')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Contact & Activity Enquiries (Private PII)
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  subject text not null default 'General Enquiry',
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'completed', 'archived')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. Gallery Categories
create table if not exists public.gallery_categories (
  id text primary key,
  name text not null unique,
  description text not null default '',
  sort_order integer not null default 0
);

-- 12. Gallery Media
create table if not exists public.gallery_media (
  id uuid primary key default gen_random_uuid(),
  category_id text references public.gallery_categories(id) on delete set null,
  title text not null,
  caption text not null default '',
  event_label text not null default '',
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  media_url text not null,
  is_authentic_photo boolean not null default false,
  parent_consent_confirmed boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 13. Announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  link_label text not null default '',
  link_href text not null default '',
  expires_at timestamptz,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 14. Approved Parent Testimonials (Empty until school supplies verified quotes)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null,
  child_programme text not null default '',
  quote text not null,
  source_label text not null default 'Verified Parent Feedback',
  retrieved_date text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 15. Fee Structures (Admin-controlled, hidden from public unless published)
create table if not exists public.fee_structures (
  id uuid primary key default gen_random_uuid(),
  programme_name text not null,
  registration_fee text not null default '',
  tuition_fee text not null default '',
  daycare_fee text not null default '',
  half_day_pricing text not null default '',
  full_day_pricing text not null default '',
  activity_charges text not null default '',
  payment_frequency text not null default 'Contact school',
  effective_academic_year text not null default '',
  notes text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 16. Parent FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 17. Admin Activity Logs
create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_email text not null,
  action text not null,
  entity_type text not null,
  entity_id text not null default '',
  details text not null default '',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security on ALL 17 tables
alter table public.profiles enable row level security;
alter table public.school_settings enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.programmes enable row level security;
alter table public.activities enable row level security;
alter table public.facilities enable row level security;
alter table public.daily_schedule enable row level security;
alter table public.admission_enquiries enable row level security;
alter table public.daycare_enquiries enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.gallery_categories enable row level security;
alter table public.gallery_media enable row level security;
alter table public.announcements enable row level security;
alter table public.testimonials enable row level security;
alter table public.fee_structures enable row level security;
alter table public.faqs enable row level security;
alter table public.admin_activity_logs enable row level security;

-- Public Read Policies (Published content only)
create policy "Public read school settings" on public.school_settings for select using (true);
create policy "Public read published homepage sections" on public.homepage_sections for select using (is_published = true);
create policy "Public read published programmes" on public.programmes for select using (is_published = true);
create policy "Public read offered activities" on public.activities for select using (is_currently_offered = true);
create policy "Public read facilities" on public.facilities for select using (true);
create policy "Public read daily schedule" on public.daily_schedule for select using (true);
create policy "Public read gallery categories" on public.gallery_categories for select using (true);
create policy "Public read published gallery media" on public.gallery_media for select using (is_published = true);
create policy "Public read active announcements" on public.announcements for select using (is_published = true and (expires_at is null or expires_at > now()));
create policy "Public read published testimonials" on public.testimonials for select using (is_published = true);
create policy "Public read published fees" on public.fee_structures for select using (is_published = true);
create policy "Public read published faqs" on public.faqs for select using (is_published = true);

-- Public Insert Policies for Enquiry Forms (Write-only for visitors, no public SELECT!)
create policy "Public submit admission enquiry" on public.admission_enquiries for insert with check (
  char_length(trim(parent_name)) >= 2 and
  char_length(trim(child_name)) >= 1 and
  char_length(trim(phone)) >= 7 and
  position('@' in email) > 1
);

create policy "Public submit daycare enquiry" on public.daycare_enquiries for insert with check (
  char_length(trim(parent_name)) >= 2 and
  char_length(trim(phone)) >= 7
);

create policy "Public submit contact enquiry" on public.contact_enquiries for insert with check (
  char_length(trim(name)) >= 2 and
  char_length(trim(phone)) >= 7 and
  char_length(trim(message)) >= 5
);

-- Admin Full Access Policies
create policy "Admins manage profiles" on public.profiles for all using (public.is_school_admin());
create policy "Admins manage school settings" on public.school_settings for all using (public.is_school_admin());
create policy "Admins manage homepage sections" on public.homepage_sections for all using (public.is_school_admin());
create policy "Admins manage programmes" on public.programmes for all using (public.is_school_admin());
create policy "Admins manage activities" on public.activities for all using (public.is_school_admin());
create policy "Admins manage facilities" on public.facilities for all using (public.is_school_admin());
create policy "Admins manage daily schedule" on public.daily_schedule for all using (public.is_school_admin());
create policy "Admins manage admission enquiries" on public.admission_enquiries for all using (public.is_school_admin());
create policy "Admins manage daycare enquiries" on public.daycare_enquiries for all using (public.is_school_admin());
create policy "Admins manage contact enquiries" on public.contact_enquiries for all using (public.is_school_admin());
create policy "Admins manage gallery categories" on public.gallery_categories for all using (public.is_school_admin());
create policy "Admins manage gallery media" on public.gallery_media for all using (public.is_school_admin());
create policy "Admins manage announcements" on public.announcements for all using (public.is_school_admin());
create policy "Admins manage testimonials" on public.testimonials for all using (public.is_school_admin());
create policy "Admins manage fee structures" on public.fee_structures for all using (public.is_school_admin());
create policy "Admins manage faqs" on public.faqs for all using (public.is_school_admin());
create policy "Admins manage activity logs" on public.admin_activity_logs for all using (public.is_school_admin());

-- Storage Bucket for School Media (Authenticated Admin Upload + Public Read)
insert into storage.buckets (id, name, public)
values ('school-media', 'school-media', true)
on conflict (id) do nothing;

create policy "Public view school media" on storage.objects
  for select using (bucket_id = 'school-media');

create policy "Admins upload school media" on storage.objects
  for insert with check (bucket_id = 'school-media' and public.is_school_admin());

create policy "Admins delete school media" on storage.objects
  for delete using (bucket_id = 'school-media' and public.is_school_admin());

-- Initial Seed Data (Verified Daffodils School Facts Only)
insert into public.school_settings (id) values (1) on conflict (id) do nothing;

insert into public.announcements (message, link_label, link_href, is_published)
values ('Growing Little Minds With Love Since 1991 — Admissions Enquiries Open', 'Enquire Now', '/admissions', true);

insert into public.gallery_categories (id, name, description, sort_order) values
  ('classroom-moments', 'Classroom Moments', 'Joyful everyday discovery and hands-on learning indoors.', 1),
  ('art-creativity', 'Art & Creativity', 'Painting, paper craft, clay work, and imaginative projects.', 2),
  ('celebrations', 'Celebrations', 'Seasonal festivals, birthdays, and special joyful gatherings.', 3),
  ('music-dance', 'Music & Dance', 'Rhythm, movement, theatre, and cheerful expression.', 4),
  ('sports-play', 'Sports & Play', 'Active movement, coordination games, and outdoor fun.', 5),
  ('special-events', 'Special Events', 'Parent mornings, storytelling days, and community highlights.', 6)
on conflict (id) do nothing;
