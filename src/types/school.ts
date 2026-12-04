export type EnquiryStatus = 'new' | 'contacted' | 'visit_scheduled' | 'completed' | 'archived';

export interface BrandColors {
  yellow: string;
  orange: string;
  pink: string;
  green: string;
  blue: string;
  lavender: string;
  cream: string;
  navy: string;
}

export interface SchoolSettings {
  id: number;
  school_name: string;
  established_year: number;
  tagline: string;
  address: string;
  management_contact: string;
  email: string;
  phones: string[];
  whatsapp_number: string;
  whatsapp_prefill: string;
  facebook_url: string;
  instagram_handle: string;
  instagram_verified: boolean;
  operating_hours_confirmed: boolean;
  operating_hours_text: string;
  logo_url: string;
  brand_colors: BrandColors;
  seo_title: string;
  seo_description: string;
  maps_query: string;
  external_rating_note: string;
}

export interface HomepageSection {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  cta_label: string;
  cta_href: string;
  is_published: boolean;
  sort_order: number;
}

export interface Programme {
  id: string;
  name: string;
  slug: string;
  age_range: string;
  age_note: string;
  overview: string;
  learning_goals: string[];
  daily_activities: string[];
  language_development: string;
  numeracy_development: string;
  creativity_development: string;
  social_development: string;
  sample_routine: { time: string; activity: string }[];
  accent_color: string;
  is_published: boolean;
  sort_order: number;
}

export type ActivityCategory =
  | 'Arts & Creativity'
  | 'Music & Performing Arts'
  | 'Sports & Movement'
  | 'Academic & Intellectual Skills';

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategory;
  description: string;
  age_suitability: string;
  schedule_text: string;
  included_in_tuition: boolean;
  is_currently_offered: boolean;
  sort_order: number;
}

export interface Facility {
  id: string;
  title: string;
  category: string;
  description: string;
  is_confirmed: boolean;
  confirmation_note: string;
  sort_order: number;
}

export interface DailyScheduleStage {
  id: string;
  stage_number: number;
  title: string;
  time_label: string;
  description: string;
  schedule_type: 'preschool' | 'daycare';
  is_confirmed: boolean;
  sort_order: number;
}

export interface AdmissionEnquiry {
  id: string;
  parent_name: string;
  child_name: string;
  child_dob: string;
  programme_interested: string;
  phone: string;
  email: string;
  preferred_visit_date: string;
  message: string;
  status: EnquiryStatus;
  internal_notes: string;
  created_at: string;
}

export interface DaycareEnquiry {
  id: string;
  parent_name: string;
  child_age: string;
  care_type: string;
  preferred_days: string;
  expected_start_date: string;
  preferred_timings: string;
  phone: string;
  additional_requirements: string;
  status: EnquiryStatus;
  internal_notes: string;
  created_at: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  internal_notes: string;
  created_at: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
  description: string;
  sort_order: number;
}

export interface GalleryMedia {
  id: string;
  category_id: string;
  title: string;
  caption: string;
  event_label: string;
  media_type: 'image' | 'video';
  media_url: string;
  is_authentic_photo: boolean;
  parent_consent_confirmed: boolean;
  is_published: boolean;
  created_at: string;
}

export interface Announcement {
  id: string;
  message: string;
  link_label: string;
  link_href: string;
  expires_at: string | null;
  is_published: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  parent_name: string;
  child_programme: string;
  quote: string;
  source_label: string;
  retrieved_date: string;
  sort_order: number;
  is_published: boolean;
}

export interface FeeStructure {
  id: string;
  programme_name: string;
  registration_fee: string;
  tuition_fee: string;
  daycare_fee: string;
  half_day_pricing: string;
  full_day_pricing: string;
  activity_charges: string;
  payment_frequency: string;
  effective_academic_year: string;
  notes: string;
  is_published: boolean;
  sort_order: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  is_published: boolean;
  sort_order: number;
}

export interface AdminActivityLog {
  id: string;
  admin_email: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: string;
  created_at: string;
}

export interface PublicSiteBundle {
  settings: SchoolSettings;
  homepageSections: HomepageSection[];
  programmes: Programme[];
  activities: Activity[];
  facilities: Facility[];
  dailySchedule: DailyScheduleStage[];
  galleryCategories: GalleryCategory[];
  galleryMedia: GalleryMedia[];
  announcements: Announcement[];
  testimonials: Testimonial[];
  feeStructures: FeeStructure[];
  faqs: FAQItem[];
}
