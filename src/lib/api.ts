import { defaultSchoolBundle } from '../data/defaultSchoolData';
import type {
  Activity,
  AdmissionEnquiry,
  AdminActivityLog,
  Announcement,
  ContactEnquiry,
  DailyScheduleStage,
  DaycareEnquiry,
  EnquiryStatus,
  Facility,
  FAQItem,
  FeeStructure,
  GalleryCategory,
  GalleryMedia,
  HomepageSection,
  Programme,
  PublicSiteBundle,
  SchoolSettings,
  Testimonial,
} from '../types/school';
import { isSupabaseConfigured, supabase } from './supabaseClient';

// Keep admin session token strictly in memory (never localStorage/sessionStorage)
let memoryAdminToken: string | null = null;
let memoryAdminEmail: string | null = null;

export function setInMemoryAdminSession(token: string | null, email: string | null) {
  memoryAdminToken = token;
  memoryAdminEmail = email;
}

export function getInMemoryAdminToken(): string | null {
  return memoryAdminToken;
}

export function getInMemoryAdminEmail(): string | null {
  return memoryAdminEmail;
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (memoryAdminToken) {
    headers.Authorization = `Bearer ${memoryAdminToken}`;
  }
  const res = await fetch(url, { ...options, headers });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Backend API is not connected. Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your deployment environment variables.'
    );
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error((data as { error?: string } | null)?.error || `Request failed (${res.status})`);
  }
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid JSON response from server.');
  }
  return data as T;
}

export async function fetchPublicBundle(): Promise<PublicSiteBundle> {
  if (isSupabaseConfigured && supabase) {
    const [
      settingsRes,
      sectionsRes,
      programmesRes,
      activitiesRes,
      facilitiesRes,
      scheduleRes,
      categoriesRes,
      mediaRes,
      announcementsRes,
      testimonialsRes,
      feesRes,
      faqsRes,
    ] = await Promise.all([
      supabase.from('school_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('homepage_sections').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('programmes').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('activities').select('*').eq('is_currently_offered', true).order('sort_order'),
      supabase.from('facilities').select('*').order('sort_order'),
      supabase.from('daily_schedule').select('*').order('sort_order'),
      supabase.from('gallery_categories').select('*').order('sort_order'),
      supabase.from('gallery_media').select('*').eq('is_published', true).order('created_at', { ascending: false }),
      supabase.from('announcements').select('*').eq('is_published', true).order('created_at', { ascending: false }),
      supabase.from('testimonials').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('fee_structures').select('*').eq('is_published', true).order('sort_order'),
      supabase.from('faqs').select('*').eq('is_published', true).order('sort_order'),
    ]);

    const now = Date.now();
    const activeAnnouncements = ((announcementsRes.data as Announcement[]) || defaultSchoolBundle.announcements).filter(
      (a) => !a.expires_at || new Date(a.expires_at).getTime() > now
    );

    return {
      settings: (settingsRes.data as SchoolSettings) || defaultSchoolBundle.settings,
      homepageSections:
        sectionsRes.data && sectionsRes.data.length > 0
          ? (sectionsRes.data as HomepageSection[])
          : defaultSchoolBundle.homepageSections,
      programmes:
        programmesRes.data && programmesRes.data.length > 0
          ? (programmesRes.data as Programme[])
          : defaultSchoolBundle.programmes,
      activities:
        activitiesRes.data && activitiesRes.data.length > 0
          ? (activitiesRes.data as Activity[])
          : defaultSchoolBundle.activities,
      facilities:
        facilitiesRes.data && facilitiesRes.data.length > 0
          ? (facilitiesRes.data as Facility[])
          : defaultSchoolBundle.facilities,
      dailySchedule:
        scheduleRes.data && scheduleRes.data.length > 0
          ? (scheduleRes.data as DailyScheduleStage[])
          : defaultSchoolBundle.dailySchedule,
      galleryCategories:
        categoriesRes.data && categoriesRes.data.length > 0
          ? (categoriesRes.data as GalleryCategory[])
          : defaultSchoolBundle.galleryCategories,
      galleryMedia:
        mediaRes.data && mediaRes.data.length > 0
          ? (mediaRes.data as GalleryMedia[])
          : defaultSchoolBundle.galleryMedia,
      announcements: activeAnnouncements,
      testimonials: (testimonialsRes.data as Testimonial[]) || [],
      feeStructures: (feesRes.data as FeeStructure[]) || [],
      faqs:
        faqsRes.data && faqsRes.data.length > 0 ? (faqsRes.data as FAQItem[]) : defaultSchoolBundle.faqs,
    };
  }

  try {
    const data = await apiFetch<Partial<PublicSiteBundle>>('/api/public/bootstrap');
    return {
      ...defaultSchoolBundle,
      ...data,
      settings: data.settings || defaultSchoolBundle.settings,
      homepageSections: data.homepageSections || defaultSchoolBundle.homepageSections,
      programmes: data.programmes || defaultSchoolBundle.programmes,
      activities: data.activities || defaultSchoolBundle.activities,
      facilities: data.facilities || defaultSchoolBundle.facilities,
      dailySchedule: data.dailySchedule || defaultSchoolBundle.dailySchedule,
      galleryCategories: data.galleryCategories || defaultSchoolBundle.galleryCategories,
      galleryMedia: data.galleryMedia || defaultSchoolBundle.galleryMedia,
      announcements: data.announcements || defaultSchoolBundle.announcements,
      testimonials: data.testimonials || defaultSchoolBundle.testimonials,
      feeStructures: data.feeStructures || defaultSchoolBundle.feeStructures,
      faqs: data.faqs || defaultSchoolBundle.faqs,
    };
  } catch {
    return defaultSchoolBundle;
  }
}

// Public Enquiry Submissions
export async function submitAdmissionEnquiry(payload: {
  parent_name: string;
  child_name: string;
  child_dob: string;
  programme_interested: string;
  phone: string;
  email: string;
  preferred_visit_date: string;
  message: string;
  website?: string;
}): Promise<{ ok: boolean }> {
  if (payload.website) return { ok: true };
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('admission_enquiries').insert([
      {
        parent_name: payload.parent_name.trim(),
        child_name: payload.child_name.trim(),
        child_dob: payload.child_dob.trim(),
        programme_interested: payload.programme_interested.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        preferred_visit_date: payload.preferred_visit_date.trim(),
        message: payload.message.trim(),
      },
    ]);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>('/api/enquiries/admission', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitDaycareEnquiry(payload: {
  parent_name: string;
  child_age: string;
  care_type: string;
  preferred_days: string;
  expected_start_date: string;
  preferred_timings: string;
  phone: string;
  additional_requirements: string;
  website?: string;
}): Promise<{ ok: boolean }> {
  if (payload.website) return { ok: true };
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('daycare_enquiries').insert([
      {
        parent_name: payload.parent_name.trim(),
        child_age: payload.child_age.trim(),
        care_type: payload.care_type.trim(),
        preferred_days: payload.preferred_days.trim(),
        expected_start_date: payload.expected_start_date.trim(),
        preferred_timings: payload.preferred_timings.trim(),
        phone: payload.phone.trim(),
        additional_requirements: payload.additional_requirements.trim(),
      },
    ]);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>('/api/enquiries/daycare', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitContactEnquiry(payload: {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}): Promise<{ ok: boolean }> {
  if (payload.website) return { ok: true };
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('contact_enquiries').insert([
      {
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim() || 'General Enquiry',
        message: payload.message.trim(),
      },
    ]);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>('/api/enquiries/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Admin Auth
export async function getAdminAuthStatus(): Promise<{
  mode: 'supabase' | 'server';
  needsSetup: boolean;
  adminEmail: string;
  authenticated: boolean;
}> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.auth.getSession();
    return {
      mode: 'supabase',
      needsSetup: false,
      adminEmail: data.session?.user?.email || '',
      authenticated: Boolean(data.session),
    };
  }
  const status = await apiFetch<{ needsSetup: boolean; adminEmail: string }>('/api/admin/auth/status');
  return {
    mode: 'server',
    needsSetup: status.needsSetup,
    adminEmail: memoryAdminEmail || status.adminEmail,
    authenticated: Boolean(memoryAdminToken),
  };
}

export async function claimFirstRunAdmin(email: string, password: string): Promise<{ email: string }> {
  const res = await apiFetch<{ token: string; email: string }>('/api/admin/auth/claim', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setInMemoryAdminSession(res.token, res.email);
  return { email: res.email };
}

export async function loginAdmin(email: string, password: string): Promise<{ email: string }> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return { email: data.user?.email || email };
  }
  const res = await apiFetch<{ token: string; email: string }>('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setInMemoryAdminSession(res.token, res.email);
  return { email: res.email };
}

export async function logoutAdmin(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
  setInMemoryAdminSession(null, null);
}

export interface AdminDashboardBundle extends PublicSiteBundle {
  admissionEnquiries: AdmissionEnquiry[];
  daycareEnquiries: DaycareEnquiry[];
  contactEnquiries: ContactEnquiry[];
  activityLogs: AdminActivityLog[];
}

export async function fetchAdminDashboard(): Promise<AdminDashboardBundle> {
  if (isSupabaseConfigured && supabase) {
    const [pub, adm, day, con, logs, allAct, allFac, allGal, allAnn, allTest, allFee, allFaq, allProg, allSec] =
      await Promise.all([
        fetchPublicBundle(),
        supabase.from('admission_enquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('daycare_enquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('contact_enquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('admin_activity_logs').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('activities').select('*').order('sort_order'),
        supabase.from('facilities').select('*').order('sort_order'),
        supabase.from('gallery_media').select('*').order('created_at', { ascending: false }),
        supabase.from('announcements').select('*').order('created_at', { ascending: false }),
        supabase.from('testimonials').select('*').order('sort_order'),
        supabase.from('fee_structures').select('*').order('sort_order'),
        supabase.from('faqs').select('*').order('sort_order'),
        supabase.from('programmes').select('*').order('sort_order'),
        supabase.from('homepage_sections').select('*').order('sort_order'),
      ]);

    return {
      ...pub,
      homepageSections: (allSec.data as HomepageSection[]) || pub.homepageSections,
      programmes: (allProg.data as Programme[]) || pub.programmes,
      activities: (allAct.data as Activity[]) || pub.activities,
      facilities: (allFac.data as Facility[]) || pub.facilities,
      galleryMedia: (allGal.data as GalleryMedia[]) || pub.galleryMedia,
      announcements: (allAnn.data as Announcement[]) || pub.announcements,
      testimonials: (allTest.data as Testimonial[]) || pub.testimonials,
      feeStructures: (allFee.data as FeeStructure[]) || pub.feeStructures,
      faqs: (allFaq.data as FAQItem[]) || pub.faqs,
      admissionEnquiries: (adm.data as AdmissionEnquiry[]) || [],
      daycareEnquiries: (day.data as DaycareEnquiry[]) || [],
      contactEnquiries: (con.data as ContactEnquiry[]) || [],
      activityLogs: (logs.data as AdminActivityLog[]) || [],
    };
  }

  return apiFetch<AdminDashboardBundle>('/api/admin/dashboard');
}

export async function updateEnquiryRecord(
  type: 'admission' | 'daycare' | 'contact',
  id: string,
  updates: { status?: EnquiryStatus; internal_notes?: string }
) {
  if (isSupabaseConfigured && supabase) {
    const table =
      type === 'admission' ? 'admission_enquiries' : type === 'daycare' ? 'daycare_enquiries' : 'contact_enquiries';
    const { data, error } = await supabase.from(table).update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data;
  }
  return apiFetch(`/api/admin/enquiries/${type}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function updateSchoolSettings(settings: Partial<SchoolSettings>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('school_settings').upsert({ ...settings, id: 1 }).select().single();
    if (error) throw new Error(error.message);
    return data as SchoolSettings;
  }
  return apiFetch<SchoolSettings>('/api/admin/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

export async function updateHomepageSection(id: string, updates: Partial<HomepageSection>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('homepage_sections').upsert({ ...updates, id }).select().single();
    if (error) throw new Error(error.message);
    return data as HomepageSection;
  }
  return apiFetch<HomepageSection>(`/api/admin/homepage-sections/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function updateProgramme(id: string, updates: Partial<Programme>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('programmes').upsert({ ...updates, id }).select().single();
    if (error) throw new Error(error.message);
    return data as Programme;
  }
  return apiFetch<Programme>(`/api/admin/programmes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function updateActivity(id: string, updates: Partial<Activity>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('activities').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Activity;
  }
  return apiFetch<Activity>(`/api/admin/activities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function updateFacility(id: string, updates: Partial<Facility>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('facilities').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Facility;
  }
  return apiFetch<Facility>(`/api/admin/facilities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function updateScheduleStage(id: string, updates: Partial<DailyScheduleStage>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('daily_schedule').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as DailyScheduleStage;
  }
  return apiFetch<DailyScheduleStage>(`/api/admin/daily-schedule/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function createGalleryMedia(payload: {
  category_id: string;
  title: string;
  caption: string;
  event_label: string;
  media_type: 'image' | 'video';
  media_url?: string;
  file?: File;
  fileDataUrl?: string;
  is_authentic_photo: boolean;
  parent_consent_confirmed: boolean;
  is_published: boolean;
}): Promise<GalleryMedia> {
  if (isSupabaseConfigured && supabase) {
    let mediaUrl = payload.media_url || '';
    if (payload.file) {
      const ext = payload.file.name.split('.').pop() || 'jpg';
      const filePath = `gallery/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: uploadError } = await supabase.storage.from('school-media').upload(filePath, payload.file);
      if (uploadError) throw new Error(uploadError.message);
      const { data: pubData } = supabase.storage.from('school-media').getPublicUrl(filePath);
      mediaUrl = pubData.publicUrl;
    }
    const { data, error } = await supabase
      .from('gallery_media')
      .insert([
        {
          category_id: payload.category_id,
          title: payload.title,
          caption: payload.caption,
          event_label: payload.event_label,
          media_type: payload.media_type,
          media_url: mediaUrl,
          is_authentic_photo: payload.is_authentic_photo,
          parent_consent_confirmed: payload.parent_consent_confirmed,
          is_published: payload.is_published,
        },
      ])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as GalleryMedia;
  }

  return apiFetch<GalleryMedia>('/api/admin/gallery/media', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function toggleGalleryMediaPublish(id: string, is_published: boolean) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('gallery_media').update({ is_published }).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as GalleryMedia;
  }
  return apiFetch<GalleryMedia>(`/api/admin/gallery/media/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ is_published }),
  });
}

export async function deleteGalleryMedia(id: string) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('gallery_media').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>(`/api/admin/gallery/media/${id}`, { method: 'DELETE' });
}

export async function createGalleryCategory(name: string, description: string) {
  if (isSupabaseConfigured && supabase) {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const { data, error } = await supabase.from('gallery_categories').insert([{ id, name, description }]).select().single();
    if (error) throw new Error(error.message);
    return data as GalleryCategory;
  }
  return apiFetch<GalleryCategory>('/api/admin/gallery/categories', {
    method: 'POST',
    body: JSON.stringify({ name, description }),
  });
}

export async function createAnnouncement(payload: Partial<Announcement>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('announcements').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data as Announcement;
  }
  return apiFetch<Announcement>('/api/admin/announcements', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAnnouncement(id: string, updates: Partial<Announcement>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('announcements').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Announcement;
  }
  return apiFetch<Announcement>(`/api/admin/announcements/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteAnnouncement(id: string) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('announcements').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>(`/api/admin/announcements/${id}`, { method: 'DELETE' });
}

export async function createTestimonial(payload: Partial<Testimonial>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('testimonials').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data as Testimonial;
  }
  return apiFetch<Testimonial>('/api/admin/testimonials', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateTestimonial(id: string, updates: Partial<Testimonial>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('testimonials').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Testimonial;
  }
  return apiFetch<Testimonial>(`/api/admin/testimonials/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteTestimonial(id: string) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
}

export async function createFeeStructure(payload: Partial<FeeStructure>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('fee_structures').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data as FeeStructure;
  }
  return apiFetch<FeeStructure>('/api/admin/fees', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateFeeStructure(id: string, updates: Partial<FeeStructure>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('fee_structures').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as FeeStructure;
  }
  return apiFetch<FeeStructure>(`/api/admin/fees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteFeeStructure(id: string) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('fee_structures').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>(`/api/admin/fees/${id}`, { method: 'DELETE' });
}

export async function createFaq(payload: Partial<FAQItem>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('faqs').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data as FAQItem;
  }
  return apiFetch<FAQItem>('/api/admin/faqs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateFaq(id: string, updates: Partial<FAQItem>) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('faqs').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as FAQItem;
  }
  return apiFetch<FAQItem>(`/api/admin/faqs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteFaq(id: string) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  return apiFetch<{ ok: boolean }>(`/api/admin/faqs/${id}`, { method: 'DELETE' });
}
