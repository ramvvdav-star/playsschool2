import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Sun } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';

export function DailyRoutinePage() {
  const { bundle } = useSchool();
  const preschoolStages = bundle.dailySchedule.filter((s) => s.schedule_type === 'preschool');
  const daycareStages = bundle.dailySchedule.filter((s) => s.schedule_type === 'daycare');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeStage = preschoolStages[selectedIdx] || preschoolStages[0];

  return (
    <>
      <PageSEO
        title="A Day at Daffodils | Illustrative Daily Routine | Daffodils School"
        description="See how a joyful day unfolds at Daffodils School—from Happy Arrival and Welcome Circle to Learning Through Play, Story Time, and Happy Goodbye."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-bold text-[#FF9A62]">Daily Rhythm (Illustrative Schedule)</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
            A Day at Daffodils
          </h1>
          <p className="text-base sm:text-lg text-[#26354A]/80 max-w-3xl leading-relaxed">
            Children thrive on warm, predictable rhythms balanced with plenty of room for play and curiosity. Below is an illustrative example of how a preschool morning flows; exact session timings are confirmed by management.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Interactive Stage Spotlight */}
          {activeStage && (
            <div className="bg-[#FFD84D]/25 rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-bold text-[#26354A]/70 tabular-nums">
                  Stage {activeStage.stage_number} of {preschoolStages.length} · {activeStage.time_label}
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                  {activeStage.title}
                </h2>
                <p className="text-base sm:text-lg text-[#26354A]/85 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
                <button
                  type="button"
                  disabled={selectedIdx === 0}
                  onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#26354A]/15 text-sm font-bold disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={selectedIdx >= preschoolStages.length - 1}
                  onClick={() => setSelectedIdx((i) => Math.min(preschoolStages.length - 1, i + 1))}
                  className="px-4 py-2.5 rounded-xl bg-[#26354A] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
                >
                  Next Stage
                </button>
              </div>
            </div>
          )}

          {/* 9-Stage Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {preschoolStages.map((stage, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left rounded-3xl p-6 border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'bg-[#26354A] text-white border-[#26354A]'
                      : 'bg-[#FFF9EC] text-[#26354A] border-[#26354A]/10 hover:bg-[#FFD84D]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-display font-bold text-lg tabular-nums ${isSelected ? 'text-[#FFD84D]' : 'text-[#FF9A62]'}`}>
                      0{stage.stage_number}.
                    </span>
                    <span className={`text-xs font-semibold ${isSelected ? 'text-white/75' : 'text-[#26354A]/65'}`}>
                      {stage.time_label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl">{stage.title}</h3>
                  <p className={`text-sm leading-relaxed ${isSelected ? 'text-white/85' : 'text-[#26354A]/80'}`}>
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Afternoon Daycare Extension */}
          {daycareStages.length > 0 && (
            <div className="bg-[#B9A7E8]/20 rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Sun className="w-7 h-7 text-[#FF9A62]" />
                  <div>
                    <h2 className="font-display font-bold text-2xl text-[#26354A]">
                      Continuing Into Afternoon Daycare
                    </h2>
                    <p className="text-xs text-[#26354A]/70">Illustrative extended-care flow editable by school management</p>
                  </div>
                </div>
                <Link
                  to="/daycare"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#26354A] hover:underline"
                >
                  Explore Daycare
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {daycareStages.map((d) => (
                  <div key={d.id} className="bg-white rounded-2xl p-5 border border-[#26354A]/10 space-y-1.5">
                    <p className="text-xs font-bold text-[#79B982] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {d.time_label}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#26354A]">{d.title}</h3>
                    <p className="text-xs text-[#26354A]/75 leading-relaxed">{d.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
