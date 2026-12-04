import React from 'react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';

export function PrivacyPolicyPage() {
  const { bundle } = useSchool();
  const { settings } = bundle;

  return (
    <>
      <PageSEO
        title={`Privacy Policy | ${settings.school_name}`}
        description="Read Daffodils School's privacy policy covering parent enquiries, child photography consent, and data protection."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-[#26354A]/10 space-y-6">
            <div className="space-y-2 border-b border-[#26354A]/10 pb-6">
              <p className="text-sm font-bold text-[#79B982]">Family Trust &amp; Data Protection</p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                Privacy Policy
              </h1>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-[#26354A]/85 leading-relaxed">
              <div>
                <h2 className="font-display font-bold text-xl text-[#26354A] mb-1.5">1. Parent &amp; Enquiry Information</h2>
                <p>
                  When you submit an admission, daycare, or general enquiry on the {settings.school_name} website, we collect only the contact details and preferences you choose to share (such as parent name, child&apos;s name/age, phone number, email, and preferred visit date) solely to respond to your enquiry and coordinate school visits.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl text-[#26354A] mb-1.5">2. Restricted Administrative Access</h2>
                <p>
                  Submitted enquiry records are private and never visible to public visitors. Only authorised school administrators authenticated through secure login can view or manage parent enquiries.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl text-[#26354A] mb-1.5">3. Child Photography &amp; Gallery Consent</h2>
                <p>
                  {settings.school_name} treats child privacy with the highest care. Identifiable photographs or videos of children are published in the school gallery only after obtaining appropriate parent or guardian consent. We never display children&apos;s personal details, contact information, or sensitive data alongside media, and parents may request immediate removal of any photograph at any time.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl text-[#26354A] mb-1.5">4. Contact for Privacy Requests</h2>
                <p>
                  To update, review, or request removal of your enquiry details or media, please contact {settings.management_contact} at{' '}
                  <a href={`mailto:${settings.email}`} className="font-bold underline">
                    {settings.email}
                  </a>{' '}
                  or visit {settings.address}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
