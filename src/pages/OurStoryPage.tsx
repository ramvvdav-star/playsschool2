import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flower2 } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { ButterflyDoodle, StoryImage } from '../components/DaffodilArt';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';

export function OurStoryPage() {
  return (
    <>
      <PageSEO
        title="Our Story Since 1991 | Daffodils School, Inder Puri"
        description="Discover how Colonel A. J. Kapil and Mrs. Poonam Kapil founded Daffodils School in Inder Puri in 1991 around joy, care, and curiosity."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-4">
            <ButterflyDoodle className="w-12 h-12 mx-auto" color="#FFD84D" />
            <p className="text-sm font-bold text-[#FF9A62]">Growing Little Minds Since 1991</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
              Where Learning Begins With Happiness
            </h1>
            <p className="text-base sm:text-lg text-[#26354A]/80 max-w-3xl mx-auto leading-relaxed">
              Every school has a heartbeat. Ours started in 1991 in Inder Puri, built on a quiet promise to give young children a place that feels both inspiring and safe.
            </p>
          </div>

          <div className="rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white aspect-video">
            <StoryImage
              src={SCHOOL_IMAGES.heroGarden}
              alt="Daffodils School garden and cottage classroom illustration"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-[#26354A]/10 space-y-6 text-base text-[#26354A]/85 leading-relaxed">
            <div className="flex items-center gap-3 text-[#26354A]">
              <Flower2 className="w-6 h-6 text-[#FFD84D]" />
              <h2 className="font-display font-bold text-2xl">1991 — The First Seed</h2>
            </div>
            <p>
              Daffodils School began its journey in 1991 when Colonel A. J. Kapil and Mrs. Poonam Kapil set out to build a neighbourhood preschool where childhood was celebrated rather than hurried. They believed that a child’s earliest school years shape how they feel about learning, friendship, and their own abilities.
            </p>
            <p>
              Located near C Park in Block B, Inder Puri, Daffodils grew through word of mouth from families who valued warmth, attentive care, and a joyful daily rhythm. Over the years, the school expanded from morning preschool classes to also support working parents with daycare and creative after-school pursuits.
            </p>
            <p>
              Today, managed with care by Kartik Kapil and dedicated educators, Daffodils remains guided by its original conviction: every child is a little flower ready to bloom when given sunshine, patience, and room to explore.
            </p>

            <div className="pt-4 border-t border-[#26354A]/10 flex flex-wrap gap-4">
              <Link
                to="/learning-approach"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] transition-colors"
              >
                Explore Our Learning Approach
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors"
              >
                Plan a Campus Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
