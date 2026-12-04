import React, { useState } from 'react';
import { CheckCircle2, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { StoryImage } from '../components/DaffodilArt';
import { useSchool } from '../context/SchoolContext';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';
import { submitDaycareEnquiry } from '../lib/api';

export function DaycarePage() {
  const { bundle } = useSchool();
  const daycareSchedule = bundle.dailySchedule.filter((s) => s.schedule_type === 'daycare');

  const [form, setForm] = useState({
    parent_name: '',
    child_age: '',
    care_type: 'Full-Day Daycare',
    preferred_days: 'Monday to Friday',
    expected_start_date: '',
    preferred_timings: '',
    phone: '',
    additional_requirements: '',
    website: '', // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (form.parent_name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    setSubmitting(true);
    try {
      await submitDaycareEnquiry(form);
      setSuccess(true);
      setForm({
        parent_name: '',
        child_age: '',
        care_type: 'Full-Day Daycare',
        preferred_days: 'Monday to Friday',
        expected_start_date: '',
        preferred_timings: '',
        phone: '',
        additional_requirements: '',
        website: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit daycare enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageSEO
        title="Daycare in Inder Puri | Your Child's Second Home | Daffodils School"
        description="Safe, nurturing full-day, half-day, and extended-hours daycare in Inder Puri, New Delhi at Daffodils School. Submit a daycare enquiry online."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-[#B9A7E8]">Extended Childcare Support</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
              Your Child&apos;s Second Home.
            </h1>
            <p className="text-base sm:text-lg text-[#26354A]/80 leading-relaxed">
              Daffodils Daycare supports busy families in Inder Puri with warm supervision, calm rest periods, creative indoor activities, and attentive communication—so children feel relaxed and cared for even after morning preschool hours.
            </p>
            <a
              href="#daycare-enquiry"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors min-h-[44px]"
            >
              Enquire About Daycare
            </a>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white aspect-[4/3]">
              <StoryImage
                src={SCHOOL_IMAGES.daycareCorner}
                alt="Warm preschool daycare lounge with reading cushions and wooden toys"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Care Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Full-Day Daycare', desc: 'Dependable care spanning morning to evening hours for working parents.' },
              { title: 'Half-Day Daycare', desc: 'Convenient post-preschool afternoon care with rest and creative play.' },
              { title: 'Extended-Hours Care', desc: 'Flexible early/late support subject to batch availability and confirmation.' },
              { title: 'Flexible Hourly Care', desc: 'Enquire with management regarding current availability for flexible hourly slots.' },
            ].map((opt) => (
              <div key={opt.title} className="bg-[#FFF9EC] rounded-3xl p-6 border border-[#26354A]/10 space-y-2">
                <HeartHandshake className="w-6 h-6 text-[#FF9A62]" />
                <h2 className="font-display font-bold text-xl text-[#26354A]">{opt.title}</h2>
                <p className="text-sm text-[#26354A]/80 leading-relaxed">{opt.desc}</p>
              </div>
            ))}
          </div>

          {/* Sample Daycare Rhythm & Transparency Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#FFF9EC] rounded-3xl p-7 sm:p-8 border border-[#26354A]/10 space-y-5">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#79B982]" />
                <h2 className="font-display font-bold text-2xl text-[#26354A]">
                  Sample Daycare Schedule (Editable &amp; Illustrative)
                </h2>
              </div>
              <div className="space-y-3">
                {daycareSchedule.map((stage) => (
                  <div key={stage.id} className="bg-white rounded-2xl p-4 border border-[#26354A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-base text-[#26354A]">{stage.title}</p>
                      <p className="text-sm text-[#26354A]/75">{stage.description}</p>
                    </div>
                    <span className="text-xs font-bold text-[#26354A]/65 whitespace-nowrap shrink-0 tabular-nums">
                      {stage.time_label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#B9A7E8]/20 rounded-3xl p-7 sm:p-8 border border-[#26354A]/10 space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#26354A]" />
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Care &amp; Parent Communication</h2>
              <ul className="space-y-2.5 text-sm text-[#26354A]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                  <span>Supervised indoor puzzles, storytelling, drawing, and quiet blocks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                  <span>Dedicated calm rest periods suited to each child&apos;s routine.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                  <span>Warm updates shared directly with parents at pick-up.</span>
                </li>
              </ul>
              <p className="text-xs text-[#26354A]/70 pt-2 border-t border-[#26354A]/10">
                Note: Meal plans, Saturday availability, CCTV access, medical arrangements, and transport are only provided when explicitly confirmed by school management during your enquiry.
              </p>
            </div>
          </div>

          {/* Daycare Enquiry Form */}
          <div id="daycare-enquiry" className="bg-[#FFF9EC] rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 max-w-4xl mx-auto">
            <div className="space-y-2 mb-6">
              <h2 className="font-display font-bold text-3xl text-[#26354A]">Daycare Enquiry Form</h2>
              <p className="text-sm text-[#26354A]/75">
                Share your child&apos;s schedule needs and our team will reach out to discuss availability and timings.
              </p>
            </div>

            {success && (
              <div className="mb-6 rounded-2xl bg-[#79B982]/20 border border-[#79B982] p-4 text-sm font-semibold text-[#26354A]">
                Thank you! Your daycare enquiry has been received. Our school team will contact you shortly.
              </div>
            )}
            {error && (
              <div className="mb-6 rounded-2xl bg-[#FF9A62]/20 border border-[#FF9A62] p-4 text-sm font-semibold text-[#26354A]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-parent">
                  Parent Name *
                </label>
                <input
                  id="dc-parent"
                  type="text"
                  required
                  value={form.parent_name}
                  onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-age">
                  Child&apos;s Age *
                </label>
                <input
                  id="dc-age"
                  type="text"
                  required
                  placeholder="e.g., 3.5 years"
                  value={form.child_age}
                  onChange={(e) => setForm({ ...form, child_age: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-type">
                  Required Care Type *
                </label>
                <select
                  id="dc-type"
                  value={form.care_type}
                  onChange={(e) => setForm({ ...form, care_type: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                >
                  <option value="Full-Day Daycare">Full-Day Daycare</option>
                  <option value="Half-Day Daycare">Half-Day Daycare</option>
                  <option value="Extended-Hours Childcare">Extended-Hours Childcare</option>
                  <option value="Flexible Hourly Care (Enquire Availability)">Flexible Hourly Care</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-days">
                  Preferred Days *
                </label>
                <input
                  id="dc-days"
                  type="text"
                  required
                  placeholder="e.g., Mon–Fri or Mon–Sat"
                  value={form.preferred_days}
                  onChange={(e) => setForm({ ...form, preferred_days: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-start">
                  Expected Start Date
                </label>
                <input
                  id="dc-start"
                  type="date"
                  value={form.expected_start_date}
                  onChange={(e) => setForm({ ...form, expected_start_date: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-timings">
                  Preferred Timings *
                </label>
                <input
                  id="dc-timings"
                  type="text"
                  required
                  placeholder="e.g., 12:30 PM to 5:30 PM"
                  value={form.preferred_timings}
                  onChange={(e) => setForm({ ...form, preferred_timings: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-phone">
                  Phone Number *
                </label>
                <input
                  id="dc-phone"
                  type="tel"
                  required
                  placeholder="+91 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="dc-notes">
                  Additional Requirements
                </label>
                <textarea
                  id="dc-notes"
                  rows={3}
                  placeholder="Any routines, comfort notes, or questions for management..."
                  value={form.additional_requirements}
                  onChange={(e) => setForm({ ...form, additional_requirements: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3.5 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] transition-colors disabled:opacity-60 cursor-pointer min-h-[48px]"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Submit Daycare Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
