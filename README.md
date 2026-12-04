# Daffodils School, Inder Puri — Official Website & Admin Portal

A complete, responsive, content-manageable preschool, daycare, and after-school activities website built for **Daffodils School** (R-32, Block B, Near C Park, Inder Puri, New Delhi – 110012, established 1991 by Colonel A. J. Kapil and Mrs. Poonam Kapil).

## Features

- **14 Dedicated Public Pages**: Home, About Daffodils, Our Story, Our Learning Approach, Preschool Programmes (Playgroup, Nursery, LKG, UKG), Daycare, After-School Activities, Facilities & Safety, A Day at Daffodils, Gallery, Admissions, Parent FAQs, Contact Us, and Privacy Policy.
- **Working Enquiry Forms**: Admission Enquiry & Visit Booking, Daycare Enquiry, Activity Enquiry, and General Contact forms with client & server validation and spam protection.
- **Secure Admin Dashboard (`/admin`)**:
  - View, search, filter, annotate, and export (CSV) admission, daycare, and contact enquiries.
  - Edit homepage sections, programmes, age eligibility, activities, facilities, daily routine, FAQs, announcements, approved parent testimonials, optional fee structures, and school settings.
  - Upload consent-verified photos to the gallery or manage categories and visibility.
- **Dual Backend Support**:
  - **Production (Supabase + Vercel)**: Uses Supabase PostgreSQL, Row Level Security (`supabase/schema.sql`), Supabase Auth, and Supabase Storage (`school-media`).
  - **Local / Preview Express Server (`server.ts`)**: Runs automatically when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are not yet set, storing CMS/enquiry records server-side with `scrypt`-hashed admin auth and Bearer token verification.

---

## Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Start the development server (runs Express + Vite on port 3000):
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser. Visit `/admin` to initialize your administrator password (first-run setup) or sign in if `ADMIN_PASSCODE` is set in `.env`.

---

## Supabase Production Setup

1. Create a new project in [Supabase](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase project and run the entire contents of `supabase/schema.sql`.
   - This creates all 17 tables (`profiles`, `school_settings`, `homepage_sections`, `programmes`, `activities`, `facilities`, `daily_schedule`, `admission_enquiries`, `daycare_enquiries`, `contact_enquiries`, `gallery_categories`, `gallery_media`, `announcements`, `testimonials`, `fee_structures`, `faqs`, `admin_activity_logs`), enables Row Level Security (RLS) on every table, and creates the `school-media` storage bucket.
3. In **Authentication -> Users**, create an admin user (e.g., `kartik.kapil@gmail.com`) and insert their user ID into `public.profiles`:
   ```sql
   insert into public.profiles (id, email, full_name, role)
   values ('<AUTH_USER_UUID>', 'kartik.kapil@gmail.com', 'Kartik Kapil', 'admin');
   ```
4. Add your Supabase URL and Anon Key to `.env` (never expose your `service_role` key in frontend code):
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

---

## Deploying to Vercel via GitHub

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Configure the Environment Variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Keep the default Vite build settings (configured in `vercel.json`):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **SPA Routing**: `vercel.json` rewrites all routes to `/index.html` so direct links and page refreshes work across all 14+ routes.
