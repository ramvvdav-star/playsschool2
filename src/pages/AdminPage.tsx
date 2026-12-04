import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Image as ImageIcon,
  Lock,
  LogOut,
  Megaphone,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';
import {
  AdminDashboardBundle,
  claimFirstRunAdmin,
  createAnnouncement,
  createFaq,
  createFeeStructure,
  createGalleryCategory,
  createGalleryMedia,
  createTestimonial,
  deleteAnnouncement,
  deleteFaq,
  deleteFeeStructure,
  deleteGalleryMedia,
  deleteTestimonial,
  fetchAdminDashboard,
  getAdminAuthStatus,
  loginAdmin,
  logoutAdmin,
  toggleGalleryMediaPublish,
  updateActivity,
  updateAnnouncement,
  updateEnquiryRecord,
  updateFacility,
  updateFeeStructure,
  updateHomepageSection,
  updateProgramme,
  updateScheduleStage,
  updateSchoolSettings,
  updateTestimonial,
} from '../lib/api';
import type { EnquiryStatus } from '../types/school';

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'content'
  | 'gallery'
  | 'announcements'
  | 'testimonials'
  | 'fees'
  | 'faqs'
  | 'settings';

export function AdminPage() {
  const { refreshBundle } = useSchool();
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'supabase' | 'server'>('server');
  const [needsSetup, setNeedsSetup] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('kartik.kapil@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [data, setData] = useState<AdminDashboardBundle | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Enquiry filter states
  const [enquiryType, setEnquiryType] = useState<'admission' | 'daycare' | 'contact'>('admission');
  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');
  const [enquirySearch, setEnquirySearch] = useState('');

  // New Gallery Upload state
  const [newMedia, setNewMedia] = useState({
    category_id: 'classroom-moments',
    title: '',
    caption: '',
    event_label: '',
    media_type: 'image' as 'image' | 'video',
    media_url: '',
    is_authentic_photo: true,
    parent_consent_confirmed: false,
    is_published: true,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  // New Announcement
  const [newNotice, setNewNotice] = useState({ message: '', link_label: '', link_href: '', expires_at: '' });
  // New Testimonial
  const [newTestimonial, setNewTestimonial] = useState({
    parent_name: '',
    child_programme: '',
    quote: '',
    source_label: 'Verified Parent Feedback',
    retrieved_date: '',
    is_published: true,
  });
  // New Fee
  const [newFee, setNewFee] = useState({
    programme_name: '',
    registration_fee: '',
    tuition_fee: '',
    daycare_fee: '',
    payment_frequency: 'Quarterly',
    effective_academic_year: '2026-27',
    notes: '',
    is_published: true,
  });
  // New FAQ
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'Admissions' });

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetchAdminDashboard();
      setData(res);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to load dashboard.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const status = await getAdminAuthStatus();
        setAuthMode(status.mode);
        setNeedsSetup(status.needsSetup);
        if (status.adminEmail) setAdminEmail(status.adminEmail);
        setAuthenticated(status.authenticated);
        if (status.authenticated) {
          await loadDashboard();
        }
      } catch (err) {
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Admin backend is not connected. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel Environment Variables.'
        );
      } finally {
        setAuthLoading(false);
      }
    })();
  }, [loadDashboard]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 4000);
  };

  const handleSetupClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Please choose a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    try {
      await claimFirstRunAdmin(adminEmail, password);
      setNeedsSetup(false);
      setAuthenticated(true);
      setPassword('');
      setConfirmPassword('');
      await loadDashboard();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await loginAdmin(adminEmail, password);
      setAuthenticated(true);
      setPassword('');
      await loadDashboard();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
    setData(null);
  };

  const exportCsv = () => {
    if (!data) return;
    let rows: string[][] = [];
    if (enquiryType === 'admission') {
      rows = [
        ['ID', 'Parent Name', 'Child Name', 'DOB', 'Programme', 'Phone', 'Email', 'Visit Date', 'Status', 'Notes', 'Created'],
        ...data.admissionEnquiries.map((e) => [
          e.id,
          e.parent_name,
          e.child_name,
          e.child_dob,
          e.programme_interested,
          e.phone,
          e.email,
          e.preferred_visit_date,
          e.status,
          e.internal_notes,
          e.created_at,
        ]),
      ];
    } else if (enquiryType === 'daycare') {
      rows = [
        ['ID', 'Parent Name', 'Child Age', 'Care Type', 'Days', 'Start Date', 'Timings', 'Phone', 'Status', 'Notes', 'Created'],
        ...data.daycareEnquiries.map((e) => [
          e.id,
          e.parent_name,
          e.child_age,
          e.care_type,
          e.preferred_days,
          e.expected_start_date,
          e.preferred_timings,
          e.phone,
          e.status,
          e.internal_notes,
          e.created_at,
        ]),
      ];
    } else {
      rows = [
        ['ID', 'Name', 'Phone', 'Email', 'Subject', 'Message', 'Status', 'Notes', 'Created'],
        ...data.contactEnquiries.map((e) => [
          e.id,
          e.name,
          e.phone,
          e.email,
          e.subject,
          e.message,
          e.status,
          e.internal_notes,
          e.created_at,
        ]),
      ];
    }

    const csvContent = rows
      .map((r) => r.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daffodils-${enquiryType}-enquiries.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleGalleryUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedia.title.trim()) {
      showToast('Please enter a title for the media item.');
      return;
    }
    if (newMedia.is_authentic_photo && !newMedia.parent_consent_confirmed) {
      showToast('Parent or guardian consent must be confirmed before publishing photographs.');
      return;
    }

    try {
      let fileDataUrl: string | undefined;
      if (selectedFile && authMode === 'server') {
        fileDataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(selectedFile);
        });
      }

      await createGalleryMedia({
        ...newMedia,
        file: selectedFile || undefined,
        fileDataUrl,
      });

      setNewMedia({
        category_id: data?.galleryCategories[0]?.id || 'classroom-moments',
        title: '',
        caption: '',
        event_label: '',
        media_type: 'image',
        media_url: '',
        is_authentic_photo: true,
        parent_consent_confirmed: false,
        is_published: true,
      });
      setSelectedFile(null);
      await loadDashboard();
      await refreshBundle();
      showToast('Gallery item added.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="font-semibold text-[#26354A]/70">Checking administrator session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <>
        <PageSEO
          title="Admin Portal | Daffodils School"
          description="Authorised school administrator portal for Daffodils School."
        />
        <section className="py-16 px-4 bg-[#FFF9EC] min-h-[70vh] flex items-center justify-center">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 border border-[#26354A]/10 space-y-6">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FFD84D] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-[#26354A]" />
              </div>
              <h1 className="font-display font-bold text-2xl text-[#26354A]">
                {needsSetup ? 'Initialize School Admin Account' : 'Daffodils Admin Login'}
              </h1>
              <p className="text-xs text-[#26354A]/70">
                {needsSetup
                  ? 'Set your administrator password once to manage enquiries, gallery, programmes, and announcements.'
                  : 'Sign in with authorised school credentials to access enquiries and website content.'}
              </p>
            </div>

            {authError && (
              <div className="rounded-xl bg-[#FF9A62]/20 border border-[#FF9A62] p-3 text-xs font-bold text-[#26354A]">
                {authError}
              </div>
            )}

            <form onSubmit={needsSetup ? handleSetupClaim : handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#26354A] mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26354A] mb-1">
                  {needsSetup ? 'Choose Password (min 8 characters)' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                />
              </div>
              {needsSetup && (
                <div>
                  <label className="block text-xs font-bold text-[#26354A] mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] cursor-pointer"
              >
                {needsSetup ? 'Set Admin Password & Continue' : 'Sign In'}
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  const totalEnquiries =
    (data?.admissionEnquiries.length || 0) +
    (data?.daycareEnquiries.length || 0) +
    (data?.contactEnquiries.length || 0);
  const newAdmissions = data?.admissionEnquiries.filter((e) => e.status === 'new').length || 0;

  return (
    <>
      <PageSEO
        title="Admin Dashboard | Daffodils School"
        description="Manage enquiries, website sections, programmes, gallery, announcements, fees, and school settings."
      />

      <div className="bg-[#FFF9EC] min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Header Bar */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#26354A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#79B982]">
                {authMode === 'supabase' ? 'Connected to Supabase' : 'Local Server Store Active'} · {adminEmail}
              </p>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#26354A]">
                Daffodils School Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={loadDashboard}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF9EC] border border-[#26354A]/15 text-xs font-bold cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#26354A] text-white text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>

          {feedback && (
            <div className="rounded-2xl bg-[#79B982]/25 border border-[#79B982] px-5 py-3 text-sm font-bold text-[#26354A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'enquiries', label: 'Enquiries' },
              { id: 'content', label: 'Pages & Programmes' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'announcements', label: 'Announcements' },
              { id: 'testimonials', label: 'Testimonials' },
              { id: 'fees', label: 'Fees' },
              { id: 'faqs', label: 'FAQs' },
              { id: 'settings', label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#26354A] text-white'
                    : 'bg-white text-[#26354A] border border-[#26354A]/10 hover:bg-[#FFD84D]/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {data && (
            <div className="space-y-6">
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10">
                      <p className="text-xs font-bold text-[#26354A]/65">Total Enquiries</p>
                      <p className="font-display font-bold text-4xl text-[#26354A] mt-2">{totalEnquiries}</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10">
                      <p className="text-xs font-bold text-[#FF9A62]">New Admission Enquiries</p>
                      <p className="font-display font-bold text-4xl text-[#26354A] mt-2">{newAdmissions}</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10">
                      <p className="text-xs font-bold text-[#B9A7E8]">Daycare Enquiries</p>
                      <p className="font-display font-bold text-4xl text-[#26354A] mt-2">{data.daycareEnquiries.length}</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10">
                      <p className="text-xs font-bold text-[#79B982]">Contact Messages</p>
                      <p className="font-display font-bold text-4xl text-[#26354A] mt-2">{data.contactEnquiries.length}</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Recent Admin Activity</h2>
                    {data.activityLogs.length > 0 ? (
                      <div className="divide-y divide-[#26354A]/10 text-sm">
                        {data.activityLogs.slice(0, 10).map((log) => (
                          <div key={log.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span>
                              <strong>{log.action}</strong> · {log.details}
                            </span>
                            <span className="text-xs text-[#26354A]/60 tabular-nums">
                              {new Date(log.created_at).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#26354A]/70">No recent admin changes recorded yet.</p>
                    )}
                  </div>
                </div>
              )}

              {/* ENQUIRIES TAB */}
              {activeTab === 'enquiries' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {(['admission', 'daycare', 'contact'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setEnquiryType(t)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                            enquiryType === t ? 'bg-[#FFD84D] text-[#26354A]' : 'bg-[#FFF9EC] text-[#26354A]'
                          }`}
                        >
                          {t} Enquiries
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={exportCsv}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#26354A] text-white text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      Export CSV
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="search"
                      placeholder="Search by parent, child, phone, or email..."
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                    />
                    <select
                      value={enquiryFilter}
                      onChange={(e) => setEnquiryFilter(e.target.value)}
                      className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                    >
                      <option value="all">All Statuses</option>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="visit_scheduled">Visit Scheduled</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div className="space-y-4">
                    {(enquiryType === 'admission'
                      ? data.admissionEnquiries
                      : enquiryType === 'daycare'
                      ? data.daycareEnquiries
                      : data.contactEnquiries
                    )
                      .filter((item) => {
                        const matchStatus = enquiryFilter === 'all' || item.status === enquiryFilter;
                        const text = JSON.stringify(item).toLowerCase();
                        const matchSearch = !enquirySearch.trim() || text.includes(enquirySearch.toLowerCase());
                        return matchStatus && matchSearch;
                      })
                      .map((item) => (
                        <div key={item.id} className="rounded-2xl bg-[#FFF9EC] p-5 border border-[#26354A]/10 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <p className="font-display font-bold text-lg text-[#26354A]">
                                {'parent_name' in item ? item.parent_name : item.name}
                                {'child_name' in item ? ` — Child: ${item.child_name} (${item.programme_interested})` : ''}
                                {'care_type' in item ? ` — ${item.care_type} (Age: ${item.child_age})` : ''}
                                {'subject' in item ? ` — ${item.subject}` : ''}
                              </p>
                              <p className="text-xs text-[#26354A]/70 tabular-nums">
                                Phone: {item.phone}
                                {'email' in item && item.email ? ` · Email: ${item.email}` : ''}
                                {'preferred_visit_date' in item && item.preferred_visit_date
                                  ? ` · Visit Date: ${item.preferred_visit_date}`
                                  : ''}
                                {'preferred_timings' in item ? ` · Timings: ${item.preferred_timings}` : ''}
                              </p>
                            </div>
                            <select
                              value={item.status}
                              onChange={async (e) => {
                                await updateEnquiryRecord(enquiryType, item.id, {
                                  status: e.target.value as EnquiryStatus,
                                });
                                await loadDashboard();
                                showToast('Enquiry status updated.');
                              }}
                              className="rounded-xl border border-[#26354A]/15 bg-white px-3 py-2 text-xs font-bold"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="visit_scheduled">Visit Scheduled</option>
                              <option value="completed">Completed</option>
                              <option value="archived">Archived</option>
                            </select>
                          </div>

                          {'message' in item && item.message && (
                            <p className="text-sm text-[#26354A]/85 bg-white rounded-xl p-3 border border-[#26354A]/10">
                              {item.message}
                            </p>
                          )}
                          {'additional_requirements' in item && item.additional_requirements && (
                            <p className="text-sm text-[#26354A]/85 bg-white rounded-xl p-3 border border-[#26354A]/10">
                              {item.additional_requirements}
                            </p>
                          )}

                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              defaultValue={item.internal_notes}
                              placeholder="Add internal follow-up notes..."
                              onBlur={async (e) => {
                                if (e.target.value !== item.internal_notes) {
                                  await updateEnquiryRecord(enquiryType, item.id, { internal_notes: e.target.value });
                                  showToast('Internal note saved.');
                                }
                              }}
                              className="flex-1 rounded-xl border border-[#26354A]/15 bg-white px-3.5 py-2 text-xs"
                            />
                          </div>
                        </div>
                      ))}

                    {(enquiryType === 'admission'
                      ? data.admissionEnquiries
                      : enquiryType === 'daycare'
                      ? data.daycareEnquiries
                      : data.contactEnquiries
                    ).length === 0 && (
                      <p className="text-sm text-[#26354A]/70 py-6 text-center">No enquiries submitted in this category yet.</p>
                    )}
                  </div>
                </div>
              )}

              {/* CONTENT TAB (Homepage, Programmes, Activities, Facilities, Schedule) */}
              {activeTab === 'content' && (
                <div className="space-y-6">
                  {/* Homepage Copy */}
                  <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Homepage Sections</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.homepageSections.map((sec) => (
                        <div key={sec.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 space-y-3">
                          <p className="text-xs font-bold text-[#FF9A62] uppercase">{sec.id}</p>
                          <input
                            type="text"
                            defaultValue={sec.title}
                            onBlur={async (e) => {
                              await updateHomepageSection(sec.id, { title: e.target.value });
                              await refreshBundle();
                              showToast('Homepage section title saved.');
                            }}
                            className="w-full rounded-xl border border-[#26354A]/15 bg-white px-3 py-2 text-sm font-bold"
                          />
                          <textarea
                            rows={3}
                            defaultValue={sec.body}
                            onBlur={async (e) => {
                              await updateHomepageSection(sec.id, { body: e.target.value });
                              await refreshBundle();
                              showToast('Homepage section body saved.');
                            }}
                            className="w-full rounded-xl border border-[#26354A]/15 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Programmes */}
                  <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Preschool Programmes &amp; Age Eligibility</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.programmes.map((prog) => (
                        <div key={prog.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <h3 className="font-display font-bold text-lg">{prog.name}</h3>
                            <label className="flex items-center gap-1.5 text-xs font-bold">
                              <input
                                type="checkbox"
                                checked={prog.is_published}
                                onChange={async (e) => {
                                  await updateProgramme(prog.id, { is_published: e.target.checked });
                                  await loadDashboard();
                                  await refreshBundle();
                                }}
                              />
                              Published
                            </label>
                          </div>
                          <input
                            type="text"
                            defaultValue={prog.age_range}
                            onBlur={async (e) => {
                              await updateProgramme(prog.id, { age_range: e.target.value });
                              await refreshBundle();
                              showToast('Programme age range updated.');
                            }}
                            className="w-full rounded-xl border border-[#26354A]/15 bg-white px-3 py-2 text-xs font-semibold"
                          />
                          <textarea
                            rows={2}
                            defaultValue={prog.overview}
                            onBlur={async (e) => {
                              await updateProgramme(prog.id, { overview: e.target.value });
                              await refreshBundle();
                              showToast('Programme overview updated.');
                            }}
                            className="w-full rounded-xl border border-[#26354A]/15 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activities Enable/Disable & Timings */}
                  <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                    <h2 className="font-display font-bold text-xl text-[#26354A]">After-School Activities Availability</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {data.activities.map((act) => (
                        <div key={act.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-bold text-sm">{act.name}</span>
                            <label className="flex items-center gap-1 text-xs font-bold">
                              <input
                                type="checkbox"
                                checked={act.is_currently_offered}
                                onChange={async (e) => {
                                  await updateActivity(act.id, { is_currently_offered: e.target.checked });
                                  await loadDashboard();
                                  await refreshBundle();
                                  showToast(`${act.name} visibility updated.`);
                                }}
                              />
                              Offered
                            </label>
                          </div>
                          <input
                            type="text"
                            defaultValue={act.schedule_text}
                            onBlur={async (e) => {
                              await updateActivity(act.id, { schedule_text: e.target.value });
                              await refreshBundle();
                              showToast('Activity schedule saved.');
                            }}
                            className="w-full rounded-lg border border-[#26354A]/15 bg-white px-2.5 py-1.5 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Facilities & Daily Schedule */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                      <h2 className="font-display font-bold text-xl text-[#26354A]">Facilities Confirmation</h2>
                      {data.facilities.map((fac) => (
                        <div key={fac.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm">{fac.title}</span>
                            <label className="flex items-center gap-1 text-xs font-bold">
                              <input
                                type="checkbox"
                                checked={fac.is_confirmed}
                                onChange={async (e) => {
                                  await updateFacility(fac.id, { is_confirmed: e.target.checked });
                                  await loadDashboard();
                                  await refreshBundle();
                                }}
                              />
                              Confirmed
                            </label>
                          </div>
                          <input
                            type="text"
                            defaultValue={fac.description}
                            onBlur={async (e) => {
                              await updateFacility(fac.id, { description: e.target.value });
                              await refreshBundle();
                              showToast('Facility description saved.');
                            }}
                            className="w-full rounded-lg border border-[#26354A]/15 bg-white px-3 py-1.5 text-xs"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-4">
                      <h2 className="font-display font-bold text-xl text-[#26354A]">Daily Routine &amp; Timings</h2>
                      {data.dailySchedule.map((st) => (
                        <div key={st.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              defaultValue={st.title}
                              onBlur={async (e) => {
                                await updateScheduleStage(st.id, { title: e.target.value });
                                await refreshBundle();
                                showToast('Schedule stage saved.');
                              }}
                              className="font-bold text-sm bg-white rounded-lg border border-[#26354A]/15 px-2.5 py-1 flex-1"
                            />
                            <input
                              type="text"
                              defaultValue={st.time_label}
                              onBlur={async (e) => {
                                await updateScheduleStage(st.id, { time_label: e.target.value });
                                await refreshBundle();
                                showToast('Schedule timing saved.');
                              }}
                              className="text-xs bg-white rounded-lg border border-[#26354A]/15 px-2.5 py-1 w-36"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* GALLERY TAB */}
              {activeTab === 'gallery' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-5">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-[#FF9A62]" />
                      <h2 className="font-display font-bold text-xl text-[#26354A]">Upload Photo or Add Media</h2>
                    </div>

                    <form onSubmit={handleGalleryUpload} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Title *"
                        value={newMedia.title}
                        onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                        className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                      />
                      <select
                        value={newMedia.category_id}
                        onChange={(e) => setNewMedia({ ...newMedia, category_id: e.target.value })}
                        className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                      >
                        {data.galleryCategories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Event Label (e.g. Annual Day, Art Morning)"
                        value={newMedia.event_label}
                        onChange={(e) => setNewMedia({ ...newMedia, event_label: e.target.value })}
                        className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Caption (never include children's personal details)"
                        value={newMedia.caption}
                        onChange={(e) => setNewMedia({ ...newMedia, caption: e.target.value })}
                        className="rounded-xl border border-[#26354A]/15 px-4 py-2.5 text-sm"
                      />
                      <div>
                        <label className="block text-xs font-bold mb-1">Upload Image File</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                          className="w-full text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Or Approved HTTPS Image / Video URL</label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={newMedia.media_url}
                          onChange={(e) => setNewMedia({ ...newMedia, media_url: e.target.value })}
                          className="w-full rounded-xl border border-[#26354A]/15 px-4 py-2 text-sm"
                        />
                      </div>
                      <label className="md:col-span-2 flex items-start gap-2.5 text-xs font-semibold text-[#26354A] bg-[#FFF9EC] p-3.5 rounded-xl border border-[#26354A]/10">
                        <input
                          type="checkbox"
                          checked={newMedia.parent_consent_confirmed}
                          onChange={(e) => setNewMedia({ ...newMedia, parent_consent_confirmed: e.target.checked })}
                          className="mt-0.5"
                        />
                        <span>
                          I confirm parent/guardian consent has been obtained for any identifiable children in this media, and no personal details are exposed.
                        </span>
                      </label>
                      <div className="md:col-span-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm cursor-pointer"
                        >
                          Publish to Gallery
                        </button>
                      </div>
                    </form>

                    {/* Add Category */}
                    <div className="pt-4 border-t border-[#26354A]/10 flex flex-wrap gap-2 items-center">
                      <input
                        type="text"
                        placeholder="New gallery category name..."
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (!newCategoryName.trim()) return;
                          await createGalleryCategory(newCategoryName, '');
                          setNewCategoryName('');
                          await loadDashboard();
                          await refreshBundle();
                          showToast('Gallery category created.');
                        }}
                        className="px-4 py-2 rounded-xl bg-[#26354A] text-white text-xs font-bold cursor-pointer"
                      >
                        Add Category
                      </button>
                    </div>
                  </div>

                  {/* Media List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {data.galleryMedia.map((m) => (
                      <div key={m.id} className="bg-white rounded-2xl border border-[#26354A]/10 overflow-hidden flex flex-col justify-between">
                        <img src={m.media_url} alt={m.title} className="w-full h-40 object-cover" />
                        <div className="p-4 space-y-2">
                          <p className="font-display font-bold text-sm">{m.title}</p>
                          <div className="flex items-center justify-between gap-2 pt-2">
                            <button
                              type="button"
                              onClick={async () => {
                                await toggleGalleryMediaPublish(m.id, !m.is_published);
                                await loadDashboard();
                                await refreshBundle();
                              }}
                              className="text-xs font-bold underline cursor-pointer"
                            >
                              {m.is_published ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteGalleryMedia(m.id);
                                await loadDashboard();
                                await refreshBundle();
                                showToast('Media removed immediately.');
                              }}
                              className="text-xs font-bold text-red-600 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ANNOUNCEMENTS TAB */}
              {activeTab === 'announcements' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-[#FF9A62]" />
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Announcement Strip Manager</h2>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!newNotice.message.trim()) return;
                      await createAnnouncement({
                        ...newNotice,
                        expires_at: newNotice.expires_at ? new Date(newNotice.expires_at).toISOString() : null,
                        is_published: true,
                      });
                      setNewNotice({ message: '', link_label: '', link_href: '', expires_at: '' });
                      await loadDashboard();
                      await refreshBundle();
                      showToast('Announcement added.');
                    }}
                    className="grid grid-cols-1 sm:grid-cols-4 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Notice message..."
                      value={newNotice.message}
                      onChange={(e) => setNewNotice({ ...newNotice, message: e.target.value })}
                      className="sm:col-span-2 rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Link label (optional)"
                      value={newNotice.link_label}
                      onChange={(e) => setNewNotice({ ...newNotice, link_label: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="date"
                      value={newNotice.expires_at}
                      onChange={(e) => setNewNotice({ ...newNotice, expires_at: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm cursor-pointer sm:w-fit"
                    >
                      Add Notice
                    </button>
                  </form>

                  <div className="space-y-3">
                    {data.announcements.map((ann) => (
                      <div key={ann.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-sm">{ann.message}</p>
                          <p className="text-xs text-[#26354A]/65">
                            {ann.is_published ? 'Published' : 'Unpublished'}
                            {ann.expires_at ? ` · Expires ${new Date(ann.expires_at).toLocaleDateString()}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={async () => {
                              await updateAnnouncement(ann.id, { is_published: !ann.is_published });
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold underline cursor-pointer"
                          >
                            {ann.is_published ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteAnnouncement(ann.id);
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold text-red-600 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TESTIMONIALS TAB */}
              {activeTab === 'testimonials' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <div className="flex items-center gap-2">
                    <MessageSquareQuote className="w-5 h-5 text-[#79B982]" />
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Approved Parent Testimonials</h2>
                  </div>
                  <p className="text-xs text-[#26354A]/70">
                    Only add authentic, parent-approved testimonials supplied directly to the school.
                  </p>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await createTestimonial(newTestimonial);
                      setNewTestimonial({
                        parent_name: '',
                        child_programme: '',
                        quote: '',
                        source_label: 'Verified Parent Feedback',
                        retrieved_date: '',
                        is_published: true,
                      });
                      await loadDashboard();
                      await refreshBundle();
                      showToast('Approved testimonial saved.');
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Parent Name *"
                      value={newTestimonial.parent_name}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, parent_name: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Child Programme (e.g. Nursery Parent)"
                      value={newTestimonial.child_programme}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, child_programme: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Source Label"
                      value={newTestimonial.source_label}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, source_label: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Retrieved Date (e.g. March 2026)"
                      value={newTestimonial.retrieved_date}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, retrieved_date: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Approved parent quote *"
                      value={newTestimonial.quote}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                      className="sm:col-span-2 rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm cursor-pointer sm:w-fit"
                    >
                      Add Approved Testimonial
                    </button>
                  </form>

                  <div className="space-y-3">
                    {data.testimonials.map((t) => (
                      <div key={t.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-sm">{t.parent_name} · {t.child_programme}</p>
                          <p className="text-xs text-[#26354A]/80 mt-1">“{t.quote}”</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              await updateTestimonial(t.id, { is_published: !t.is_published });
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold underline cursor-pointer"
                          >
                            {t.is_published ? 'Hide' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteTestimonial(t.id);
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold text-red-600 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FEES TAB */}
              {activeTab === 'fees' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-[#8CCDF0]" />
                    <h2 className="font-display font-bold text-xl text-[#26354A]">Fee Structures (Optional Public Display)</h2>
                  </div>
                  <p className="text-xs text-[#26354A]/70">
                    When no published fee rows exist, the public site displays: &ldquo;For the latest fee structure and programme details, please contact our admissions team.&rdquo;
                  </p>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await createFeeStructure(newFee);
                      setNewFee({
                        programme_name: '',
                        registration_fee: '',
                        tuition_fee: '',
                        daycare_fee: '',
                        payment_frequency: 'Quarterly',
                        effective_academic_year: '2026-27',
                        notes: '',
                        is_published: true,
                      });
                      await loadDashboard();
                      await refreshBundle();
                      showToast('Fee structure added.');
                    }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Programme Name *"
                      value={newFee.programme_name}
                      onChange={(e) => setNewFee({ ...newFee, programme_name: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Registration Fee"
                      value={newFee.registration_fee}
                      onChange={(e) => setNewFee({ ...newFee, registration_fee: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Tuition Fee"
                      value={newFee.tuition_fee}
                      onChange={(e) => setNewFee({ ...newFee, tuition_fee: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Daycare / Half-Day / Full-Day Fee"
                      value={newFee.daycare_fee}
                      onChange={(e) => setNewFee({ ...newFee, daycare_fee: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Payment Frequency"
                      value={newFee.payment_frequency}
                      onChange={(e) => setNewFee({ ...newFee, payment_frequency: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Academic Year (e.g. 2026-27)"
                      value={newFee.effective_academic_year}
                      onChange={(e) => setNewFee({ ...newFee, effective_academic_year: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Notes & Exclusions"
                      value={newFee.notes}
                      onChange={(e) => setNewFee({ ...newFee, notes: e.target.value })}
                      className="sm:col-span-3 rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm cursor-pointer sm:w-fit"
                    >
                      Save Fee Entry
                    </button>
                  </form>

                  <div className="space-y-3">
                    {data.feeStructures.map((f) => (
                      <div key={f.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 flex items-center justify-between gap-3">
                        <div className="text-sm tabular-nums">
                          <p className="font-bold">{f.programme_name} ({f.effective_academic_year})</p>
                          <p className="text-xs text-[#26354A]/70">
                            Reg: {f.registration_fee || '—'} · Tuition: {f.tuition_fee || '—'} · Daycare: {f.daycare_fee || '—'}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={async () => {
                              await updateFeeStructure(f.id, { is_published: !f.is_published });
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold underline cursor-pointer"
                          >
                            {f.is_published ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteFeeStructure(f.id);
                              await loadDashboard();
                              await refreshBundle();
                            }}
                            className="text-xs font-bold text-red-600 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQS TAB */}
              {activeTab === 'faqs' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <h2 className="font-display font-bold text-xl text-[#26354A]">Manage Parent FAQs</h2>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await createFaq(newFaq);
                      setNewFaq({ question: '', answer: '', category: 'Admissions' });
                      await loadDashboard();
                      await refreshBundle();
                      showToast('FAQ added.');
                    }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Question *"
                      value={newFaq.question}
                      onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                      className="sm:col-span-2 rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={newFaq.category}
                      onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                      className="rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Verified Answer *"
                      value={newFaq.answer}
                      onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                      className="sm:col-span-3 rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm cursor-pointer sm:w-fit"
                    >
                      <Plus className="w-4 h-4" />
                      Add FAQ
                    </button>
                  </form>

                  <div className="space-y-3">
                    {data.faqs.map((faq) => (
                      <div key={faq.id} className="bg-[#FFF9EC] rounded-2xl p-4 border border-[#26354A]/10 flex items-start justify-between gap-4">
                        <div>
                          <p className="font-bold text-sm">{faq.question}</p>
                          <p className="text-xs text-[#26354A]/75 mt-1">{faq.answer}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteFaq(faq.id);
                            await loadDashboard();
                            await refreshBundle();
                          }}
                          className="text-xs font-bold text-red-600 cursor-pointer shrink-0"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <div className="bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-6">
                  <div className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#26354A]" />
                    <h2 className="font-display font-bold text-xl text-[#26354A]">School Settings &amp; SEO</h2>
                  </div>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const formEl = e.currentTarget;
                      const fd = new FormData(formEl);
                      await updateSchoolSettings({
                        school_name: String(fd.get('school_name') || ''),
                        tagline: String(fd.get('tagline') || ''),
                        address: String(fd.get('address') || ''),
                        management_contact: String(fd.get('management_contact') || ''),
                        email: String(fd.get('email') || ''),
                        phones: String(fd.get('phones') || '')
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                        whatsapp_number: String(fd.get('whatsapp_number') || ''),
                        whatsapp_prefill: String(fd.get('whatsapp_prefill') || ''),
                        facebook_url: String(fd.get('facebook_url') || ''),
                        instagram_handle: String(fd.get('instagram_handle') || ''),
                        instagram_verified: fd.get('instagram_verified') === 'on',
                        operating_hours_text: String(fd.get('operating_hours_text') || ''),
                        operating_hours_confirmed: fd.get('operating_hours_confirmed') === 'on',
                        seo_title: String(fd.get('seo_title') || ''),
                        seo_description: String(fd.get('seo_description') || ''),
                        external_rating_note: String(fd.get('external_rating_note') || ''),
                      });
                      await loadDashboard();
                      await refreshBundle();
                      showToast('School settings saved.');
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-xs font-bold mb-1">School Name</label>
                      <input name="school_name" defaultValue={data.settings.school_name} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Main Tagline</label>
                      <input name="tagline" defaultValue={data.settings.tagline} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1">Campus Address</label>
                      <input name="address" defaultValue={data.settings.address} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Management Contact</label>
                      <input name="management_contact" defaultValue={data.settings.management_contact} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Official Email</label>
                      <input name="email" defaultValue={data.settings.email} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1">Phone Numbers (comma-separated)</label>
                      <input name="phones" defaultValue={data.settings.phones.join(', ')} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">WhatsApp Number (only if WhatsApp-enabled)</label>
                      <input name="whatsapp_number" defaultValue={data.settings.whatsapp_number} placeholder="e.g. 918447113443" className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">WhatsApp Pre-filled Message</label>
                      <input name="whatsapp_prefill" defaultValue={data.settings.whatsapp_prefill} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Facebook URL</label>
                      <input name="facebook_url" defaultValue={data.settings.facebook_url} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Instagram Handle</label>
                      <input name="instagram_handle" defaultValue={data.settings.instagram_handle} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                      <label className="inline-flex items-center gap-2 text-xs font-semibold mt-1.5">
                        <input type="checkbox" name="instagram_verified" defaultChecked={data.settings.instagram_verified} />
                        Show Instagram handle publicly (only after verification)
                      </label>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1">Operating Hours Text</label>
                      <input name="operating_hours_text" defaultValue={data.settings.operating_hours_text} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                      <label className="inline-flex items-center gap-2 text-xs font-semibold mt-1.5">
                        <input type="checkbox" name="operating_hours_confirmed" defaultChecked={data.settings.operating_hours_confirmed} />
                        Operating hours confirmed by management
                      </label>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Default SEO Title</label>
                      <input name="seo_title" defaultValue={data.settings.seo_title} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">External Rating Attribution Note (optional)</label>
                      <input name="external_rating_note" defaultValue={data.settings.external_rating_note} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1">Default SEO Description</label>
                      <textarea name="seo_description" rows={2} defaultValue={data.settings.seo_description} className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2 text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#26354A] text-white font-bold text-sm cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Save All Settings
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
