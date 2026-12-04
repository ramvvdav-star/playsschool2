import React, { useState } from 'react';
import { Clock, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';
import { submitContactEnquiry } from '../lib/api';

export function ContactPage() {
  const { bundle } = useSchool();
  const { settings } = bundle;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'School Visit & General Enquiry',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (form.name.trim().length < 2 || form.message.trim().length < 5) {
      setError('Please enter your name and a brief message.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactEnquiry(form);
      setSuccess(true);
      setForm({
        name: '',
        phone: '',
        email: '',
        subject: 'School Visit & General Enquiry',
        message: '',
        website: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref =
    settings.whatsapp_number.trim()
      ? `https://wa.me/${settings.whatsapp_number.replace(/\D/g, '')}?text=${encodeURIComponent(
          settings.whatsapp_prefill
        )}`
      : '';

  return (
    <>
      <PageSEO
        title="Contact Us | Daffodils School, Inder Puri, New Delhi"
        description="Contact Daffodils School at R-32, Block B, Near C Park, Inder Puri, New Delhi – 110012. Call, email, view Google Maps, or send an enquiry."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-bold text-[#FF9A62]">We Would Love To Hear From You</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
            Contact Daffodils School
          </h1>
          <p className="text-base text-[#26354A]/80 max-w-2xl">
            Reach out to {settings.management_contact} and our school office for admissions, daycare availability, or campus visits.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Cards + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFF9EC] rounded-3xl p-7 border border-[#26354A]/10 space-y-5">
              <h2 className="font-display font-bold text-2xl text-[#26354A]">School Address &amp; Direct Contacts</h2>
              <div className="space-y-4 text-sm text-[#26354A]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF9A62] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#26354A]">{settings.school_name}</p>
                    <p>{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#79B982] shrink-0 mt-0.5" />
                  <div className="space-y-1 tabular-nums font-bold">
                    {settings.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="block hover:underline">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#8CCDF0] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="font-bold hover:underline">
                    {settings.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B9A7E8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#26354A]">Operating Hours</p>
                    <p className="text-xs sm:text-sm text-[#26354A]/75">{settings.operating_hours_text}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                {settings.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#26354A]/15 text-xs font-bold text-[#26354A] hover:bg-[#FFD84D]/30"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook Page
                  </a>
                )}
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#79B982] text-white text-xs font-bold hover:opacity-90"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Enquiry
                  </a>
                )}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${settings.maps_query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#26354A]/15 text-xs font-bold text-[#26354A] hover:bg-[#FFD84D]/30"
                >
                  Directions on Google Maps
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-[#26354A]/10 h-72 bg-[#FFF9EC]">
              <iframe
                title="Daffodils School Inder Puri Map"
                src={`https://www.google.com/maps?q=${settings.maps_query}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FFF9EC] rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10">
            <h2 className="font-display font-bold text-3xl text-[#26354A] mb-2">Send a Message</h2>
            <p className="text-sm text-[#26354A]/75 mb-6">
              Whether you have a question about preschool timings, daycare support, or scheduling a visit, write to us below.
            </p>

            {success && (
              <div className="mb-6 rounded-2xl bg-[#79B982]/25 border border-[#79B982] p-4 text-sm font-semibold text-[#26354A]">
                Thank you for writing to Daffodils School! Our team will get back to you shortly.
              </div>
            )}
            {error && (
              <div className="mb-6 rounded-2xl bg-[#FF9A62]/25 border border-[#FF9A62] p-4 text-sm font-semibold text-[#26354A]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="ct-name">
                    Your Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="ct-phone">
                    Phone Number *
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="ct-email">
                    Email Address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="ct-subj">
                    Enquiry Topic
                  </label>
                  <select
                    id="ct-subj"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm"
                  >
                    <option value="School Visit & General Enquiry">School Visit &amp; General Enquiry</option>
                    <option value="Preschool Admissions">Preschool Admissions</option>
                    <option value="Daycare Support">Daycare Support</option>
                    <option value="After-School Activities">After-School Activities</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#26354A] mb-1.5" htmlFor="ct-msg">
                  Message *
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-[#26354A]/15 bg-white px-4 py-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors disabled:opacity-60 cursor-pointer min-h-[48px]"
              >
                {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
