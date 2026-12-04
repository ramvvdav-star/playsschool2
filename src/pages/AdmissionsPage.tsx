import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, FileText, Calendar } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';
import { submitAdmissionEnquiry } from '../lib/api';

const ADMISSION_STEPS = [
  'Submit an online admission enquiry or call the school office.',
  'Speak with our admissions team about your child and family needs.',
  'Schedule a welcoming campus visit in Inder Puri.',
  'Discuss the suitable preschool or daycare programme together.',
  'Complete the registration form and submit confirmed documents.',
  'Receive official admission confirmation from school management.',
];

const DOCUMENT_CHECKLIST = [
  "Child's birth certificate",
  'Passport-size photographs',
  'Parent / guardian contact information',
  'Address proof',
  'Previous school records, where applicable',
  'Medical information required by the school',
];

export function AdmissionsPage() {
  const { bundle } = useSchool();
  const { programmes, feeStructures } = bundle;
  const [searchParams] = useSearchParams();
  const initialProgramme = searchParams.get('programme') || programmes[0]?.name || 'Playgroup';

  const [form, setForm] = useState({
    parent_name: '',
    child_name: '',
    child_dob: '',
    programme_interested: initialProgramme,
    phone: '',
    email: '',
    preferred_visit_date: '',
    message: '',
    website: '', // honeypot
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (form.parent_name.trim().length < 2 || form.child_name.trim().length < 1) {
      setError('Please enter both parent/guardian name and child’s name.');
      return;
    }
    if (!form.child_dob) {
      setError("Please select your child's date of birth.");
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await submitAdmissionEnquiry(form);
      setSuccess(true);
      setForm({
        parent_name: '',
        child_name: '',
        child_dob: '',
        programme_interested: programmes[0]?.name || 'Playgroup',
        phone: '',
        email: '',
        preferred_visit_date: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageSEO
        title="Admissions & School Visits | Daffodils School, Inder Puri"
        description="Enquire about Playgroup, Nursery, LKG, and UKG admissions or schedule a campus visit at Daffodils School, Inder Puri, New Delhi."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-bold text-[#FF9A62]">Admissions Enquiry &amp; Campus Visits</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A] max-w-4xl">
            Let&apos;s Make Your Child&apos;s First School Experience Beautiful.
          </h1>
          <p className="text-base sm:text-lg text-[#26354A]/80 max-w-3xl leading-relaxed">
            Choosing a preschool is a big milestone. We welcome parents to visit Daffodils School in Inder Puri, meet our team, explore our classrooms, and discuss the right stage for your child. Submitting an enquiry starts a conversation—admission confirmation is provided directly by the school after registration.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Step-by-Step Process & Document Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#FFF9EC] rounded-3xl p-7 sm:p-8 border border-[#26354A]/10 space-y-5">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#26354A]">
                Admission Enquiry Process
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADMISSION_STEPS.map((step, i) => (
                  <li key={step} className="bg-white rounded-2xl p-4 border border-[#26354A]/10 space-y-1">
                    <span className="font-display font-bold text-sm text-[#FF9A62] tabular-nums">0{i + 1}.</span>
                    <p className="text-sm font-semibold text-[#26354A]/85 leading-snug">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 bg-[#8CCDF0]/15 rounded-3xl p-7 sm:p-8 border border-[#26354A]/10 space-y-5">
              <div className="flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-[#26354A]" />
                <h2 className="font-display font-bold text-2xl text-[#26354A]">Document Checklist</h2>
              </div>
              <p className="text-xs font-semibold text-[#26354A]/70">
                Subject to confirmation by the school office during registration:
              </p>
              <ul className="space-y-2.5">
                {DOCUMENT_CHECKLIST.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-[#26354A]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Age Eligibility & Fee Transparency */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#FFF9EC] rounded-3xl p-7 border border-[#26354A]/10 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Programme Age Guidance</h2>
              <div className="space-y-2.5">
                {programmes.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl p-4 border border-[#26354A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-display font-bold text-base text-[#26354A]">{p.name}</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#26354A]/75">{p.age_range}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FFF9EC] rounded-3xl p-7 border border-[#26354A]/10 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Fees &amp; Programme Details</h2>
              {feeStructures.length > 0 ? (
                <div className="space-y-3">
                  {feeStructures.map((fee) => (
                    <div key={fee.id} className="bg-white rounded-2xl p-4 border border-[#26354A]/10 text-sm space-y-1 tabular-nums">
                      <p className="font-display font-bold text-base text-[#26354A]">
                        {fee.programme_name} {fee.effective_academic_year ? `(${fee.effective_academic_year})` : ''}
                      </p>
                      <p className="text-xs text-[#26354A]/75">
                        Tuition: {fee.tuition_fee || 'Contact school'} · Registration: {fee.registration_fee || 'Contact school'} · Frequency: {fee.payment_frequency}
                      </p>
                      {fee.notes && <p className="text-xs text-[#26354A]/65">{fee.notes}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-6 border border-[#26354A]/10 space-y-3">
                  <p className="text-base font-semibold text-[#26354A]">
                    For the latest fee structure and programme details, please contact our admissions team.
                  </p>
                  <p className="text-sm text-[#26354A]/75">
                    We will walk you through programme fees, optional daycare plans, and any activity charges clearly in person or over the phone.
                  </p>
                </div>
              )}
              <Link to="/faqs" className="inline-block text-sm font-bold text-[#26354A] hover:underline">
                Read Admissions FAQs &rarr;
              </Link>
            </div>
          </div>

          {/* Main Admission Enquiry & Visit Booking Form */}
          <div id="visit-form" className="bg-[#FFD84D]/25 rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 max-w-4xl mx-auto">
            <div className="flex items-center gap-2.5 mb-2">
              <Calendar className="w-6 h-6 text-[#26354A]" />
              <h2 className="font-display font-bold text-3xl text-[#26354A]">
                Admission Enquiry &amp; School Visit Form
              </h2>
            </div>
            <p className="text-sm text-[#26354A]/80 mb-6">
              Fill out the form below and our admissions coordinator will contact you to confirm a convenient visit time.
            </p>

            {success && (
              <div className="mb-6 rounded-2xl bg-[#79B982]/25 border border-[#79B982] p-4 text-sm font-semibold text-[#26354A]">
                Thank you! Your admission enquiry has been received by Daffodils School. Our team will reach out shortly to connect and schedule your campus visit.
              </div>
            )}
            {error && (
              <div className="mb-6 rounded-2xl bg-[#FF9A62]/25 border border-[#FF9A62] p-4 text-sm font-semibold text-[#26354A]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-parent">
                  Parent / Guardian Name *
                </label>
                <input
                  id="adm-parent"
                  type="text"
                  required
                  value={form.parent_name}
                  onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-child">
                  Child&apos;s Name *
                </label>
                <input
                  id="adm-child"
                  type="text"
                  required
                  value={form.child_name}
                  onChange={(e) => setForm({ ...form, child_name: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-dob">
                  Child&apos;s Date of Birth *
                </label>
                <input
                  id="adm-dob"
                  type="date"
                  required
                  value={form.child_dob}
                  onChange={(e) => setForm({ ...form, child_dob: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-prog">
                  Programme Interested In *
                </label>
                <select
                  id="adm-prog"
                  value={form.programme_interested}
                  onChange={(e) => setForm({ ...form, programme_interested: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                >
                  {programmes.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="Preschool + Daycare">Preschool + Daycare</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-phone">
                  Phone Number *
                </label>
                <input
                  id="adm-phone"
                  type="tel"
                  required
                  placeholder="+91 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-email">
                  Email Address *
                </label>
                <input
                  id="adm-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-visit">
                  Preferred School Visit Date
                </label>
                <input
                  id="adm-visit"
                  type="date"
                  value={form.preferred_visit_date}
                  onChange={(e) => setForm({ ...form, preferred_visit_date: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="adm-msg">
                  Message or Questions
                </label>
                <textarea
                  id="adm-msg"
                  rows={3}
                  placeholder="Share preferred timing, daycare questions, or anything you would like us to know..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3.5 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors disabled:opacity-60 cursor-pointer min-h-[48px]"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
