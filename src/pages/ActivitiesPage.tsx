import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { StoryImage } from '../components/DaffodilArt';
import { useSchool } from '../context/SchoolContext';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';
import { submitContactEnquiry } from '../lib/api';
import type { Activity, ActivityCategory } from '../types/school';

const CATEGORIES: ('All' | ActivityCategory)[] = [
  'All',
  'Arts & Creativity',
  'Music & Performing Arts',
  'Sports & Movement',
  'Academic & Intellectual Skills',
];

export function ActivitiesPage() {
  const { bundle } = useSchool();
  const { activities } = bundle;
  const [selectedCategory, setSelectedCategory] = useState<'All' | ActivityCategory>('All');
  const [enquireActivity, setEnquireActivity] = useState<Activity | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', website: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const filtered =
    selectedCategory === 'All' ? activities : activities.filter((a) => a.category === selectedCategory);

  const openEnquiry = (act: Activity) => {
    setEnquireActivity(act);
    setSuccess(false);
    setError('');
    setForm({
      name: '',
      phone: '',
      email: '',
      message: `Hello, I would like to enquire about batch availability, age suitability, and fees for ${act.name}.`,
      website: '',
    });
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquireActivity) return;
    setError('');
    if (form.name.trim().length < 2 || form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter your name and a valid phone number.');
      return;
    }
    setSubmitting(true);
    try {
      await submitContactEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        subject: `Activity Enquiry: ${enquireActivity.name}`,
        message: form.message,
        website: form.website,
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageSEO
        title="After-School Activities in Inder Puri | Daffodils School"
        description="Explore creative arts, music, dance, theatre, skating, basketball, taekwondo, chess, robotics, and English communication at Daffodils School."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-[#FF9A62]">Beyond Classroom Learning</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
              After-School Activities &amp; Enrichment
            </h1>
            <p className="text-base text-[#26354A]/80 leading-relaxed">
              Daffodils brings together creative arts, music, performing arts, sports, and thinking skills. Administrators enable only the batches currently running, and enrichment classes are separate from standard preschool tuition unless confirmed otherwise.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white aspect-video">
              <StoryImage
                src={SCHOOL_IMAGES.activitiesGarden}
                alt="Courtyard and stage for music, chess, and sports activities"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#26354A] text-white'
                    : 'bg-[#FFF9EC] text-[#26354A] hover:bg-[#FFD84D]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((act) => (
              <article
                key={act.id}
                className="bg-[#FFF9EC] rounded-3xl p-6 border border-[#26354A]/10 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-bold text-[#FF9A62]">{act.category}</p>
                  <h2 className="font-display font-bold text-2xl text-[#26354A]">{act.name}</h2>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed">{act.description}</p>
                  <div className="pt-2 border-t border-[#26354A]/10 space-y-1 text-xs text-[#26354A]/70">
                    <p><span className="font-bold text-[#26354A]">Age Suitability:</span> {act.age_suitability}</p>
                    <p><span className="font-bold text-[#26354A]">Schedule:</span> {act.schedule_text}</p>
                    <p>
                      <span className="font-bold text-[#26354A]">Fees:</span>{' '}
                      {act.included_in_tuition ? 'Confirmed in programme' : 'Separate batch fee — enquire for details'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiry(act)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#26354A]/15 text-[#26354A] font-bold text-sm hover:bg-[#FFD84D] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Enquire About {act.name}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Enquiry Modal */}
      {enquireActivity && (
        <div
          className="fixed inset-0 z-50 bg-[#26354A]/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#26354A]/15 space-y-5 relative">
            <button
              type="button"
              onClick={() => setEnquireActivity(null)}
              aria-label="Close activity enquiry modal"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-[#FFF9EC] flex items-center justify-center text-[#26354A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <p className="text-xs font-bold text-[#FF9A62]">{enquireActivity.category}</p>
              <h2 id="activity-modal-title" className="font-display font-bold text-2xl text-[#26354A] mt-0.5">
                Enquire: {enquireActivity.name}
              </h2>
            </div>

            {success ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#79B982]/20 border border-[#79B982] p-4 text-sm font-semibold text-[#26354A]">
                  Thank you! Your enquiry for {enquireActivity.name} has been sent to Daffodils School.
                </div>
                <button
                  type="button"
                  onClick={() => setEnquireActivity(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#26354A] text-white font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                {error && (
                  <p className="rounded-xl bg-[#FF9A62]/20 border border-[#FF9A62] p-3 text-xs font-bold text-[#26354A]">
                    {error}
                  </p>
                )}
                <div>
                  <label className="block text-xs font-bold text-[#26354A] mb-1">Parent Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#26354A] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26354A] mb-1">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26354A] mb-1">Message *</label>
                  <textarea
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Activity Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
