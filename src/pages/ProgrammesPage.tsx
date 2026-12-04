import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';

export function ProgrammesPage() {
  const { bundle } = useSchool();
  const { programmes, feeStructures } = bundle;
  const [activeId, setActiveId] = useState(programmes[0]?.id || 'playgroup');

  const selected = programmes.find((p) => p.id === activeId) || programmes[0];

  return (
    <>
      <PageSEO
        title="Preschool Programmes — Playgroup, Nursery, LKG & UKG | Daffodils School"
        description="Explore Playgroup, Nursery, LKG, and UKG programmes at Daffodils School, Inder Puri with age guidance, learning goals, and daily routines."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-bold text-[#FF9A62]">Early Years Curriculum</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
            Preschool Programmes
          </h1>
          <p className="text-base sm:text-lg text-[#26354A]/80 max-w-3xl leading-relaxed">
            From gentle toddler beginnings in Playgroup to confident primary readiness in UKG, each stage nurtures language, early numeracy, creativity, and social joy. Age eligibility ranges are subject to school confirmation.
          </p>

          {/* Programme Quick Selector */}
          <div className="flex flex-wrap gap-2 pt-3">
            {programmes.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => setActiveId(prog.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selected?.id === prog.id
                    ? 'bg-[#26354A] text-white shadow-sm'
                    : 'bg-white text-[#26354A] border border-[#26354A]/15 hover:bg-[#FFD84D]/30'
                }`}
              >
                {prog.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Active Programme Deep Dive */}
      {selected && (
        <section className="bg-white py-14 border-b border-[#26354A]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 bg-[#FFF9EC] space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#26354A]/70">{selected.age_range}</p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A] mt-1">
                    {selected.name}
                  </h2>
                </div>
                <Link
                  to={`/admissions?programme=${encodeURIComponent(selected.name)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] transition-colors whitespace-nowrap shrink-0"
                >
                  Enquire for {selected.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-base text-[#26354A]/85 leading-relaxed max-w-4xl">{selected.overview}</p>
              <p className="text-xs text-[#26354A]/65">{selected.age_note}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                <div className="bg-white rounded-2xl p-6 border border-[#26354A]/10 space-y-3">
                  <h3 className="font-display font-bold text-xl text-[#26354A]">Learning Objectives</h3>
                  <ul className="space-y-2">
                    {selected.learning_goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2.5 text-sm text-[#26354A]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#79B982] shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-[#26354A]/10 space-y-3">
                  <h3 className="font-display font-bold text-xl text-[#26354A]">Typical Daily Activities</h3>
                  <ul className="space-y-2">
                    {selected.daily_activities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5 text-sm text-[#26354A]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#FF9A62] shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10 space-y-1.5">
                  <h4 className="font-display font-bold text-base text-[#26354A]">Language</h4>
                  <p className="text-xs sm:text-sm text-[#26354A]/75 leading-relaxed">{selected.language_development}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10 space-y-1.5">
                  <h4 className="font-display font-bold text-base text-[#26354A]">Numeracy</h4>
                  <p className="text-xs sm:text-sm text-[#26354A]/75 leading-relaxed">{selected.numeracy_development}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10 space-y-1.5">
                  <h4 className="font-display font-bold text-base text-[#26354A]">Creativity</h4>
                  <p className="text-xs sm:text-sm text-[#26354A]/75 leading-relaxed">{selected.creativity_development}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10 space-y-1.5">
                  <h4 className="font-display font-bold text-base text-[#26354A]">Social Interaction</h4>
                  <p className="text-xs sm:text-sm text-[#26354A]/75 leading-relaxed">{selected.social_development}</p>
                </div>
              </div>

              {/* Sample Routine */}
              <div className="bg-white rounded-2xl p-6 border border-[#26354A]/10 space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#8CCDF0]" />
                  <h3 className="font-display font-bold text-xl text-[#26354A]">Sample Rhythm (Illustrative)</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selected.sample_routine.map((slot) => (
                    <div key={slot.time} className="rounded-xl bg-[#FFF9EC] p-4">
                      <p className="font-display font-bold text-sm text-[#FF9A62]">{slot.time}</p>
                      <p className="text-sm text-[#26354A]/85 mt-1">{slot.activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Programmes Overview List */}
      <section className="bg-[#FFF9EC] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display font-bold text-3xl text-[#26354A]">Compare All Four Stages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <article
                id={prog.slug}
                key={prog.id}
                className="bg-white rounded-3xl p-7 border border-[#26354A]/10 space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-bold text-2xl text-[#26354A]">{prog.name}</h3>
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: prog.accent_color }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs font-bold text-[#26354A]/65">{prog.age_range}</p>
                <p className="text-sm text-[#26354A]/80 leading-relaxed">{prog.overview}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(prog.id);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#26354A] hover:text-[#FF9A62] cursor-pointer pt-1"
                >
                  Inspect Full {prog.name} Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>

          {/* Admin-controlled Fee Notice */}
          <div className="bg-white rounded-3xl p-7 border border-[#26354A]/10">
            <h3 className="font-display font-bold text-xl text-[#26354A]">Fees &amp; Programme Enquiries</h3>
            {feeStructures.length > 0 ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-[#26354A]/15 text-[#26354A]/70">
                      <th className="py-2 pr-4">Programme</th>
                      <th className="py-2 pr-4">Registration</th>
                      <th className="py-2 pr-4">Tuition</th>
                      <th className="py-2 pr-4">Frequency</th>
                      <th className="py-2">Session</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeStructures.map((fee) => (
                      <tr key={fee.id} className="border-b border-[#26354A]/10">
                        <td className="py-3 pr-4 font-bold">{fee.programme_name}</td>
                        <td className="py-3 pr-4">{fee.registration_fee || 'Contact school'}</td>
                        <td className="py-3 pr-4">{fee.tuition_fee || 'Contact school'}</td>
                        <td className="py-3 pr-4">{fee.payment_frequency || '—'}</td>
                        <td className="py-3">{fee.effective_academic_year || 'Current'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-[#26354A]/80 mt-2">
                For the latest fee structure and programme details, please contact our admissions team.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
