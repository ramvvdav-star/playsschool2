import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { defaultSchoolBundle } from '../src/data/defaultSchoolData';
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
  SchoolSettings,
  Testimonial,
} from '../src/types/school';

dotenv.config();

interface PersistedStore {
  adminCredentialHash: string | null; // format: salt:scryptHex
  adminEmail: string;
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
  admissionEnquiries: AdmissionEnquiry[];
  daycareEnquiries: DaycareEnquiry[];
  contactEnquiries: ContactEnquiry[];
  activityLogs: AdminActivityLog[];
}

const isVercel = Boolean(process.env.VERCEL);
const DATA_DIR = isVercel ? path.join(os.tmpdir(), 'daffodils-data') : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'school-store.json');
export const UPLOADS_DIR = isVercel
  ? path.join(os.tmpdir(), 'daffodils-uploads')
  : path.resolve(process.cwd(), 'public', 'uploads');

// Ephemeral HMAC key if SESSION_SECRET is unset (in-memory only, never written to disk)
const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

function createInitialStore(): PersistedStore {
  return {
    adminCredentialHash: null,
    adminEmail: 'kartik.kapil@gmail.com',
    settings: defaultSchoolBundle.settings,
    homepageSections: defaultSchoolBundle.homepageSections,
    programmes: defaultSchoolBundle.programmes,
    activities: defaultSchoolBundle.activities,
    facilities: defaultSchoolBundle.facilities,
    dailySchedule: defaultSchoolBundle.dailySchedule,
    galleryCategories: defaultSchoolBundle.galleryCategories,
    galleryMedia: defaultSchoolBundle.galleryMedia,
    announcements: defaultSchoolBundle.announcements,
    testimonials: defaultSchoolBundle.testimonials,
    feeStructures: defaultSchoolBundle.feeStructures,
    faqs: defaultSchoolBundle.faqs,
    admissionEnquiries: [],
    daycareEnquiries: [],
    contactEnquiries: [],
    activityLogs: [],
  };
}

function saveStore(store: PersistedStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.warn('Could not persist store to disk, continuing in memory:', err);
  }
}

function loadStore(): PersistedStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      return {
        ...createInitialStore(),
        ...parsed,
      };
    }
  } catch (err) {
    console.error('Failed to read store, initializing fresh state:', err);
  }
  const fresh = createInitialStore();
  saveStore(fresh);
  return fresh;
}

let store: PersistedStore = loadStore();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 12 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): { email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      email: string;
      exp: number;
    };
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

// Simple in-memory rate limiter for public enquiry submissions
const enquiryRateMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = enquiryRateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    enquiryRateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 12) return false;
  entry.count += 1;
  return true;
}

function sanitizeText(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function logAdminActivity(adminEmail: string, action: string, entityType: string, entityId: string, details: string) {
  const entry: AdminActivityLog = {
    id: crypto.randomUUID(),
    admin_email: adminEmail,
    action,
    entity_type: entityType,
    entity_id: entityId,
    details,
    created_at: new Date().toISOString(),
  };
  store.activityLogs = [entry, ...store.activityLogs].slice(0, 100);
}

export function createApiApp(): express.Express {
  const app = express();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10mb' }));

  // Serve uploaded media safely
  app.use('/uploads', express.static(UPLOADS_DIR));
  app.use('/api/uploads', express.static(UPLOADS_DIR));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public CMS Bootstrap Endpoint (only published items, zero private enquiries)
  app.get('/api/public/bootstrap', (_req, res) => {
    const now = Date.now();
    res.json({
      settings: store.settings,
      homepageSections: store.homepageSections
        .filter((s) => s.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
      programmes: store.programmes
        .filter((p) => p.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
      activities: store.activities
        .filter((a) => a.is_currently_offered)
        .sort((a, b) => a.sort_order - b.sort_order),
      facilities: store.facilities.sort((a, b) => a.sort_order - b.sort_order),
      dailySchedule: store.dailySchedule.sort((a, b) => a.sort_order - b.sort_order),
      galleryCategories: store.galleryCategories.sort((a, b) => a.sort_order - b.sort_order),
      galleryMedia: store.galleryMedia.filter((m) => m.is_published),
      announcements: store.announcements.filter(
        (a) => a.is_published && (!a.expires_at || new Date(a.expires_at).getTime() > now)
      ),
      testimonials: store.testimonials
        .filter((t) => t.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
      feeStructures: store.feeStructures
        .filter((f) => f.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
      faqs: store.faqs
        .filter((f) => f.is_published)
        .sort((a, b) => a.sort_order - b.sort_order),
    });
  });

  // Public Enquiry Submission Endpoints
  app.post('/api/enquiries/admission', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
      return;
    }
    if (req.body?.website) {
      res.status(201).json({ ok: true });
      return;
    }

    const parent_name = sanitizeText(req.body?.parent_name, 120);
    const child_name = sanitizeText(req.body?.child_name, 120);
    const child_dob = sanitizeText(req.body?.child_dob, 40);
    const programme_interested = sanitizeText(req.body?.programme_interested, 80);
    const phone = sanitizeText(req.body?.phone, 30);
    const email = sanitizeText(req.body?.email, 160);
    const preferred_visit_date = sanitizeText(req.body?.preferred_visit_date, 40);
    const message = sanitizeText(req.body?.message, 1500);

    if (parent_name.length < 2 || child_name.length < 1 || !child_dob || !programme_interested) {
      res.status(400).json({ error: 'Please complete all required parent, child, and programme fields.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid contact phone number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const record: AdmissionEnquiry = {
      id: crypto.randomUUID(),
      parent_name,
      child_name,
      child_dob,
      programme_interested,
      phone,
      email,
      preferred_visit_date,
      message,
      status: 'new',
      internal_notes: '',
      created_at: new Date().toISOString(),
    };

    store.admissionEnquiries = [record, ...store.admissionEnquiries];
    saveStore(store);
    res.status(201).json({ ok: true, id: record.id });
  });

  app.post('/api/enquiries/daycare', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
      return;
    }
    if (req.body?.website) {
      res.status(201).json({ ok: true });
      return;
    }

    const parent_name = sanitizeText(req.body?.parent_name, 120);
    const child_age = sanitizeText(req.body?.child_age, 60);
    const care_type = sanitizeText(req.body?.care_type, 80);
    const preferred_days = sanitizeText(req.body?.preferred_days, 120);
    const expected_start_date = sanitizeText(req.body?.expected_start_date, 40);
    const preferred_timings = sanitizeText(req.body?.preferred_timings, 120);
    const phone = sanitizeText(req.body?.phone, 30);
    const additional_requirements = sanitizeText(req.body?.additional_requirements, 1500);

    if (parent_name.length < 2 || !child_age || !care_type || !preferred_days || !preferred_timings) {
      res.status(400).json({ error: 'Please fill in all required daycare enquiry details.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }

    const record: DaycareEnquiry = {
      id: crypto.randomUUID(),
      parent_name,
      child_age,
      care_type,
      preferred_days,
      expected_start_date,
      preferred_timings,
      phone,
      additional_requirements,
      status: 'new',
      internal_notes: '',
      created_at: new Date().toISOString(),
    };

    store.daycareEnquiries = [record, ...store.daycareEnquiries];
    saveStore(store);
    res.status(201).json({ ok: true, id: record.id });
  });

  app.post('/api/enquiries/contact', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
      return;
    }
    if (req.body?.website) {
      res.status(201).json({ ok: true });
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const phone = sanitizeText(req.body?.phone, 30);
    const email = sanitizeText(req.body?.email, 160);
    const subject = sanitizeText(req.body?.subject, 120) || 'General Enquiry';
    const message = sanitizeText(req.body?.message, 1500);

    if (name.length < 2 || message.length < 5) {
      res.status(400).json({ error: 'Please provide your name and a brief message.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (email && !isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const record: ContactEnquiry = {
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      subject,
      message,
      status: 'new',
      internal_notes: '',
      created_at: new Date().toISOString(),
    };

    store.contactEnquiries = [record, ...store.contactEnquiries];
    saveStore(store);
    res.status(201).json({ ok: true, id: record.id });
  });

  // Admin Auth Status & First-Run Bootstrap
  app.get('/api/admin/auth/status', (_req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const needsSetup = !envPasscode && !store.adminCredentialHash;
    res.json({
      needsSetup,
      adminEmail: store.adminEmail,
    });
  });

  app.post('/api/admin/auth/claim', (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode || store.adminCredentialHash) {
      res.status(403).json({ error: 'Admin password has already been configured.' });
      return;
    }

    const email = sanitizeText(req.body?.email, 160) || 'kartik.kapil@gmail.com';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!isValidEmail(email) || password.length < 8) {
      res.status(400).json({ error: 'Please provide a valid email and a password of at least 8 characters.' });
      return;
    }

    store.adminEmail = email;
    store.adminCredentialHash = hashPassword(password);
    logAdminActivity(email, 'Admin Account Initialized', 'auth', 'admin', 'First-run admin password configured.');
    saveStore(store);

    const token = signToken(email);
    res.status(201).json({ token, email });
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const email = sanitizeText(req.body?.email, 160) || store.adminEmail;
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    if (envPasscode) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const token = signToken(email);
        res.json({ token, email });
        return;
      }
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }

    if (!store.adminCredentialHash) {
      res.status(400).json({ error: 'Admin password not yet initialized.' });
      return;
    }

    if (verifyPassword(password, store.adminCredentialHash)) {
      const token = signToken(email);
      res.json({ token, email });
      return;
    }

    res.status(401).json({ error: 'Invalid admin credentials.' });
  });

  // Auth Middleware for all /api/admin/* routes (excluding /api/admin/auth/*)
  const requireAdmin: express.RequestHandler = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const token = authHeader.slice(7).trim();
    const verified = verifyToken(token);
    if (!verified) {
      res.status(401).json({ error: 'Session expired or invalid.' });
      return;
    }
    (req as express.Request & { adminEmail: string }).adminEmail = verified.email;
    next();
  };

  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    res.json({
      settings: store.settings,
      homepageSections: store.homepageSections,
      programmes: store.programmes,
      activities: store.activities,
      facilities: store.facilities,
      dailySchedule: store.dailySchedule,
      galleryCategories: store.galleryCategories,
      galleryMedia: store.galleryMedia,
      announcements: store.announcements,
      testimonials: store.testimonials,
      feeStructures: store.feeStructures,
      faqs: store.faqs,
      admissionEnquiries: store.admissionEnquiries,
      daycareEnquiries: store.daycareEnquiries,
      contactEnquiries: store.contactEnquiries,
      activityLogs: store.activityLogs,
    });
  });

  // Update Settings
  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    store.settings = { ...store.settings, ...req.body, id: 1 };
    logAdminActivity(adminEmail, 'Updated Settings', 'school_settings', '1', 'School configuration updated');
    saveStore(store);
    res.json(store.settings);
  });

  // Update Homepage Section
  app.put('/api/admin/homepage-sections/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.homepageSections.findIndex((s) => s.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Section not found' });
      return;
    }
    store.homepageSections[idx] = { ...store.homepageSections[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Homepage Section', 'homepage_sections', id, store.homepageSections[idx].title);
    saveStore(store);
    res.json(store.homepageSections[idx]);
  });

  // Update Programme
  app.put('/api/admin/programmes/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.programmes.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Programme not found' });
      return;
    }
    store.programmes[idx] = { ...store.programmes[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Programme', 'programmes', id, store.programmes[idx].name);
    saveStore(store);
    res.json(store.programmes[idx]);
  });

  // Activities CRUD
  app.post('/api/admin/activities', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const item: Activity = {
      id: crypto.randomUUID(),
      name: sanitizeText(req.body?.name, 120),
      category: req.body?.category || 'Arts & Creativity',
      description: sanitizeText(req.body?.description, 600),
      age_suitability: sanitizeText(req.body?.age_suitability, 120) || 'Subject to school confirmation',
      schedule_text: sanitizeText(req.body?.schedule_text, 120) || 'Enquire for timings',
      included_in_tuition: Boolean(req.body?.included_in_tuition),
      is_currently_offered: req.body?.is_currently_offered !== false,
      sort_order: store.activities.length + 1,
    };
    store.activities.push(item);
    logAdminActivity(adminEmail, 'Created Activity', 'activities', item.id, item.name);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/activities/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.activities.findIndex((a) => a.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }
    store.activities[idx] = { ...store.activities[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Activity', 'activities', id, store.activities[idx].name);
    saveStore(store);
    res.json(store.activities[idx]);
  });

  // Facilities CRUD
  app.put('/api/admin/facilities/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.facilities.findIndex((f) => f.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Facility not found' });
      return;
    }
    store.facilities[idx] = { ...store.facilities[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Facility', 'facilities', id, store.facilities[idx].title);
    saveStore(store);
    res.json(store.facilities[idx]);
  });

  // Daily Schedule CRUD
  app.put('/api/admin/daily-schedule/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.dailySchedule.findIndex((s) => s.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Schedule stage not found' });
      return;
    }
    store.dailySchedule[idx] = { ...store.dailySchedule[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Schedule Stage', 'daily_schedule', id, store.dailySchedule[idx].title);
    saveStore(store);
    res.json(store.dailySchedule[idx]);
  });

  // Enquiries Status & Notes
  app.put('/api/admin/enquiries/:type/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const { type, id } = req.params;
    const status = req.body?.status as EnquiryStatus | undefined;
    const internal_notes = typeof req.body?.internal_notes === 'string' ? req.body.internal_notes.slice(0, 2000) : undefined;

    const updateList = <T extends { id: string; status: EnquiryStatus; internal_notes: string }>(list: T[]) => {
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      if (status) list[idx].status = status;
      if (internal_notes !== undefined) list[idx].internal_notes = internal_notes;
      return list[idx];
    };

    let updated = null;
    if (type === 'admission') updated = updateList(store.admissionEnquiries);
    else if (type === 'daycare') updated = updateList(store.daycareEnquiries);
    else if (type === 'contact') updated = updateList(store.contactEnquiries);

    if (!updated) {
      res.status(404).json({ error: 'Enquiry not found' });
      return;
    }
    logAdminActivity(adminEmail, 'Updated Enquiry', `${type}_enquiries`, id, `Status: ${updated.status}`);
    saveStore(store);
    res.json(updated);
  });

  // Gallery Upload & Media CRUD
  app.post('/api/admin/gallery/categories', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const name = sanitizeText(req.body?.name, 80);
    if (!name) {
      res.status(400).json({ error: 'Category name is required' });
      return;
    }
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || crypto.randomUUID();
    const cat: GalleryCategory = {
      id,
      name,
      description: sanitizeText(req.body?.description, 240),
      sort_order: store.galleryCategories.length + 1,
    };
    store.galleryCategories.push(cat);
    logAdminActivity(adminEmail, 'Added Gallery Category', 'gallery_categories', id, name);
    saveStore(store);
    res.status(201).json(cat);
  });

  app.post('/api/admin/gallery/media', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const title = sanitizeText(req.body?.title, 120);
    const caption = sanitizeText(req.body?.caption, 300);
    const event_label = sanitizeText(req.body?.event_label, 80);
    const category_id = sanitizeText(req.body?.category_id, 80) || 'classroom-moments';
    const media_type = req.body?.media_type === 'video' ? 'video' : 'image';
    const parent_consent_confirmed = Boolean(req.body?.parent_consent_confirmed);
    const is_authentic_photo = Boolean(req.body?.is_authentic_photo);

    if (!title) {
      res.status(400).json({ error: 'Media title is required' });
      return;
    }
    if (is_authentic_photo && !parent_consent_confirmed) {
      res.status(400).json({ error: 'Parent or guardian consent confirmation is required before publishing photographs.' });
      return;
    }

    let media_url = sanitizeText(req.body?.media_url, 1000);
    const fileDataUrl = typeof req.body?.fileDataUrl === 'string' ? req.body.fileDataUrl : '';

    if (fileDataUrl) {
      const match = fileDataUrl.match(/^data:(image\/(png|jpeg|jpg|webp|gif));base64,(.+)$/);
      if (!match) {
        res.status(400).json({ error: 'Unsupported image format. Please upload PNG, JPG, WEBP, or GIF.' });
        return;
      }
      if (!fs.existsSync(UPLOADS_DIR)) {
        fs.mkdirSync(UPLOADS_DIR, { recursive: true });
      }
      const ext = match[2] === 'jpeg' ? 'jpg' : match[2];
      const filename = `daffodils-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
      const resolved = path.resolve(UPLOADS_DIR, filename);
      if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid file path' });
        return;
      }
      fs.writeFileSync(resolved, Buffer.from(match[3], 'base64'));
      media_url = isVercel ? `/api/uploads/${filename}` : `/uploads/${filename}`;
    }

    if (!media_url || (!media_url.startsWith('/') && !media_url.startsWith('https://'))) {
      res.status(400).json({ error: 'Please provide an uploaded file or valid https:// media URL.' });
      return;
    }

    const item: GalleryMedia = {
      id: crypto.randomUUID(),
      category_id,
      title,
      caption,
      event_label,
      media_type,
      media_url,
      is_authentic_photo,
      parent_consent_confirmed,
      is_published: req.body?.is_published !== false,
      created_at: new Date().toISOString(),
    };
    store.galleryMedia = [item, ...store.galleryMedia];
    logAdminActivity(adminEmail, 'Added Gallery Media', 'gallery_media', item.id, item.title);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/gallery/media/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.galleryMedia.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Media item not found' });
      return;
    }
    store.galleryMedia[idx] = { ...store.galleryMedia[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Gallery Media', 'gallery_media', id, store.galleryMedia[idx].title);
    saveStore(store);
    res.json(store.galleryMedia[idx]);
  });

  app.delete('/api/admin/gallery/media/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const item = store.galleryMedia.find((m) => m.id === id);
    if (!item) {
      res.status(404).json({ error: 'Media item not found' });
      return;
    }
    if (item.media_url.startsWith('/uploads/') || item.media_url.startsWith('/api/uploads/')) {
      const filename = path.basename(item.media_url);
      const resolved = path.resolve(UPLOADS_DIR, filename);
      if (resolved.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(resolved)) {
        fs.unlinkSync(resolved);
      }
    }
    store.galleryMedia = store.galleryMedia.filter((m) => m.id !== id);
    logAdminActivity(adminEmail, 'Deleted Gallery Media', 'gallery_media', id, item.title);
    saveStore(store);
    res.json({ ok: true });
  });

  // Announcements CRUD
  app.post('/api/admin/announcements', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const message = sanitizeText(req.body?.message, 240);
    if (!message) {
      res.status(400).json({ error: 'Announcement message is required' });
      return;
    }
    const item: Announcement = {
      id: crypto.randomUUID(),
      message,
      link_label: sanitizeText(req.body?.link_label, 40),
      link_href: sanitizeText(req.body?.link_href, 120),
      expires_at: req.body?.expires_at || null,
      is_published: req.body?.is_published !== false,
      created_at: new Date().toISOString(),
    };
    store.announcements = [item, ...store.announcements];
    logAdminActivity(adminEmail, 'Created Announcement', 'announcements', item.id, message);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/announcements/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.announcements.findIndex((a) => a.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Announcement not found' });
      return;
    }
    store.announcements[idx] = { ...store.announcements[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Announcement', 'announcements', id, store.announcements[idx].message);
    saveStore(store);
    res.json(store.announcements[idx]);
  });

  app.delete('/api/admin/announcements/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    store.announcements = store.announcements.filter((a) => a.id !== id);
    logAdminActivity(adminEmail, 'Deleted Announcement', 'announcements', id, 'Removed notice');
    saveStore(store);
    res.json({ ok: true });
  });

  // Testimonials CRUD
  app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const parent_name = sanitizeText(req.body?.parent_name, 100);
    const quote = sanitizeText(req.body?.quote, 600);
    if (!parent_name || !quote) {
      res.status(400).json({ error: 'Parent name and approved quote are required' });
      return;
    }
    const item: Testimonial = {
      id: crypto.randomUUID(),
      parent_name,
      child_programme: sanitizeText(req.body?.child_programme, 80),
      quote,
      source_label: sanitizeText(req.body?.source_label, 120) || 'Verified Parent Feedback',
      retrieved_date: sanitizeText(req.body?.retrieved_date, 40),
      sort_order: store.testimonials.length + 1,
      is_published: Boolean(req.body?.is_published),
    };
    store.testimonials.push(item);
    logAdminActivity(adminEmail, 'Added Testimonial', 'testimonials', item.id, parent_name);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    store.testimonials[idx] = { ...store.testimonials[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Testimonial', 'testimonials', id, store.testimonials[idx].parent_name);
    saveStore(store);
    res.json(store.testimonials[idx]);
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    logAdminActivity(adminEmail, 'Deleted Testimonial', 'testimonials', id, 'Removed testimonial');
    saveStore(store);
    res.json({ ok: true });
  });

  // Fee Structures CRUD
  app.post('/api/admin/fees', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const programme_name = sanitizeText(req.body?.programme_name, 100);
    if (!programme_name) {
      res.status(400).json({ error: 'Programme name is required' });
      return;
    }
    const item: FeeStructure = {
      id: crypto.randomUUID(),
      programme_name,
      registration_fee: sanitizeText(req.body?.registration_fee, 80),
      tuition_fee: sanitizeText(req.body?.tuition_fee, 80),
      daycare_fee: sanitizeText(req.body?.daycare_fee, 80),
      half_day_pricing: sanitizeText(req.body?.half_day_pricing, 80),
      full_day_pricing: sanitizeText(req.body?.full_day_pricing, 80),
      activity_charges: sanitizeText(req.body?.activity_charges, 120),
      payment_frequency: sanitizeText(req.body?.payment_frequency, 80),
      effective_academic_year: sanitizeText(req.body?.effective_academic_year, 40),
      notes: sanitizeText(req.body?.notes, 400),
      is_published: Boolean(req.body?.is_published),
      sort_order: store.feeStructures.length + 1,
    };
    store.feeStructures.push(item);
    logAdminActivity(adminEmail, 'Added Fee Structure', 'fee_structures', item.id, programme_name);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/fees/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.feeStructures.findIndex((f) => f.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Fee entry not found' });
      return;
    }
    store.feeStructures[idx] = { ...store.feeStructures[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated Fee Structure', 'fee_structures', id, store.feeStructures[idx].programme_name);
    saveStore(store);
    res.json(store.feeStructures[idx]);
  });

  app.delete('/api/admin/fees/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    store.feeStructures = store.feeStructures.filter((f) => f.id !== id);
    logAdminActivity(adminEmail, 'Deleted Fee Structure', 'fee_structures', id, 'Removed fee structure');
    saveStore(store);
    res.json({ ok: true });
  });

  // FAQs CRUD
  app.post('/api/admin/faqs', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const question = sanitizeText(req.body?.question, 240);
    const answer = sanitizeText(req.body?.answer, 1200);
    if (!question || !answer) {
      res.status(400).json({ error: 'Question and answer are required' });
      return;
    }
    const item: FAQItem = {
      id: crypto.randomUUID(),
      question,
      answer,
      category: sanitizeText(req.body?.category, 60) || 'General',
      is_published: req.body?.is_published !== false,
      sort_order: store.faqs.length + 1,
    };
    store.faqs.push(item);
    logAdminActivity(adminEmail, 'Created FAQ', 'faqs', item.id, question);
    saveStore(store);
    res.status(201).json(item);
  });

  app.put('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    const idx = store.faqs.findIndex((f) => f.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'FAQ not found' });
      return;
    }
    store.faqs[idx] = { ...store.faqs[idx], ...req.body, id };
    logAdminActivity(adminEmail, 'Updated FAQ', 'faqs', id, store.faqs[idx].question);
    saveStore(store);
    res.json(store.faqs[idx]);
  });

  app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const adminEmail = (req as express.Request & { adminEmail: string }).adminEmail;
    const id = req.params.id;
    store.faqs = store.faqs.filter((f) => f.id !== id);
    logAdminActivity(adminEmail, 'Deleted FAQ', 'faqs', id, 'Removed FAQ');
    saveStore(store);
    res.json({ ok: true });
  });

  return app;
}
