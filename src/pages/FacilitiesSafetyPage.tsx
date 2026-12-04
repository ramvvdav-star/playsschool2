import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';

export function FacilitiesSafetyPage() {
  const { bundle } = useSchool();
  const { facilities } = bundle;

  return (
    <>
      <PageSEO
        title="Facilities & Child Safety | Daffodils School, Inder Puri"
        description="Learn about classrooms, indoor activity spaces, play areas, hygiene, and parent communication at Daffodils School, Inder Puri."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-bold text-[#79B982]">Your Child&apos;s Safety Matters</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A] max-w-3xl">
            Thoughtful Spaces Built Around Safety &amp; Care
          </h1>
          <p className="text-base sm:text-lg text-[#26354A]/80 max-w-3xl leading-relaxed">
            Parents trust us with what matters most. We share clear, honest information about our campus spaces and encourage every family to visit Daffodils in person to inspect classrooms, hygiene practices, and supervision routines first-hand.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((fac) => (
              <article
                key={fac.id}
                className="bg-[#FFF9EC] rounded-3xl p-7 border border-[#26354A]/10 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-[#FF9A62]">{fac.category}</p>
                  <h2 className="font-display font-bold text-2xl text-[#26354A]">{fac.title}</h2>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed">{fac.description}</p>
                </div>
                <div className="pt-3 border-t border-[#26354A]/10 flex items-start gap-2 text-xs text-[#26354A]/70">
                  {fac.is_confirmed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-[#8CCDF0] shrink-0 mt-0.5" />
                  )}
                  <span>{fac.confirmation_note}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[#79B982]/15 rounded-[2rem] p-8 sm:p-10 border border-[#26354A]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-7 h-7 text-[#26354A]" />
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#26354A]">
                  Your Child&apos;s Safety Matters
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#26354A]/85 leading-relaxed">
                We never publish unverified safety certifications, medical-staff claims, CCTV guarantees, meal plans, or transport promises. Specific operational arrangements—including first-aid kits, arrival/pick-up verification, and campus supervision—are walked through transparently with parents by management during your school visit.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors whitespace-nowrap"
              >
                Schedule a Campus Tour
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
