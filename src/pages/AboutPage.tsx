import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flower2, HeartHandshake, Sparkles, Sun, Users } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { StoryImage } from '../components/DaffodilArt';
import { useSchool } from '../context/SchoolContext';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';

export function AboutPage() {
  const { bundle } = useSchool();
  const { settings } = bundle;

  return (
    <>
      <PageSEO
        title={`About ${settings.school_name} | Inder Puri Preschool Since 1991`}
        description="Learn about Daffodils School in Inder Puri, New Delhi—founded in 1991 by Colonel A. J. Kapil and Mrs. Poonam Kapil to nurture joyful early learning."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-20 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-bold text-[#FF9A62]">Established {settings.established_year} · Inder Puri, New Delhi</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
              Growing Curious, Confident Little Flowers Since 1991
            </h1>
            <p className="text-base sm:text-lg text-[#26354A]/80 leading-relaxed">
              Daffodils School is a warm, neighbourhood preschool and daycare near C Park in Inder Puri, New Delhi. Every corner is thoughtfully arranged so young children feel safe, heard, and excited to discover the world around them.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] transition-colors"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-[#26354A]/15 text-[#26354A] font-bold text-sm hover:bg-[#FFF9EC] transition-colors"
              >
                Book a Campus Visit
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white aspect-[4/3]">
              <StoryImage
                src={SCHOOL_IMAGES.welcomeClassroom}
                alt="Sunny Daffodils classroom illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FFF9EC] rounded-3xl p-8 border border-[#26354A]/10 space-y-3">
              <Sun className="w-8 h-8 text-[#FF9A62]" />
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Our Beginning in 1991</h2>
              <p className="text-sm sm:text-base text-[#26354A]/80 leading-relaxed">
                Daffodils School began its journey in 1991 with a heartfelt vision: to create a nurturing, joyful first school experience for young children in Inder Puri. Founded by Colonel A. J. Kapil and Mrs. Poonam Kapil, the school grew from the belief that early childhood thrives on warmth, encouragement, and discovery.
              </p>
            </div>

            <div className="bg-[#FFF9EC] rounded-3xl p-8 border border-[#26354A]/10 space-y-3">
              <Flower2 className="w-8 h-8 text-[#79B982]" />
              <h2 className="font-display font-bold text-2xl text-[#26354A]">The Founders&apos; Vision</h2>
              <p className="text-sm sm:text-base text-[#26354A]/80 leading-relaxed">
                Colonel A. J. Kapil and Mrs. Poonam Kapil envisioned a school where children are never rushed—where kindness, curiosity, discipline through love, and creative play work together to build confident learners.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-3xl p-7 border border-[#26354A]/10 space-y-3">
              <Sparkles className="w-7 h-7 text-[#8CCDF0]" />
              <h3 className="font-display font-bold text-xl text-[#26354A]">Our Philosophy</h3>
              <p className="text-sm text-[#26354A]/80 leading-relaxed">
                Every child is like a little flower ready to bloom in their own time. We focus on joyful engagement, sensory exploration, emotional security, and gentle communication.
              </p>
            </div>
            <div className="rounded-3xl p-7 border border-[#26354A]/10 space-y-3">
              <Users className="w-7 h-7 text-[#B9A7E8]" />
              <h3 className="font-display font-bold text-xl text-[#26354A]">Approach to Early Childhood</h3>
              <p className="text-sm text-[#26354A]/80 leading-relaxed">
                Blending Montessori and play-way principles, children learn through tactile materials, stories, music, outdoor movement, and collaborative group play.
              </p>
            </div>
            <div className="rounded-3xl p-7 border border-[#26354A]/10 space-y-3">
              <HeartHandshake className="w-7 h-7 text-[#F7B8C9]" />
              <h3 className="font-display font-bold text-xl text-[#26354A]">Commitment to Families</h3>
              <p className="text-sm text-[#26354A]/80 leading-relaxed">
                We partner closely with parents through open communication, supportive daycare options, and welcoming school visits led by management.
              </p>
            </div>
          </div>

          {/* Leadership & Milestone Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-[#8CCDF0]/15 rounded-3xl p-8 border border-[#26354A]/10 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Founders &amp; Management</h2>
              <div className="space-y-3 text-sm text-[#26354A]/85">
                <div className="bg-white rounded-2xl p-4 border border-[#26354A]/10">
                  <p className="font-display font-bold text-base">Colonel A. J. Kapil &amp; Mrs. Poonam Kapil</p>
                  <p className="text-xs text-[#26354A]/65 mt-0.5">Founders (Established 1991)</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#26354A]/10">
                  <p className="font-display font-bold text-base">{settings.management_contact}</p>
                  <p className="text-xs text-[#26354A]/65 mt-0.5">Management Contact · {settings.email}</p>
                </div>
              </div>
              <p className="text-xs text-[#26354A]/65">
                Additional leadership profiles and photographs are published only upon management approval.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#FFF9EC] rounded-3xl p-8 border border-[#26354A]/10 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#26354A]">Our Timeline</h2>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10">
                  <p className="font-display font-bold text-lg text-[#FF9A62] tabular-nums">1991</p>
                  <p className="font-bold text-base text-[#26354A] mt-0.5">Daffodils Begins Its Journey</p>
                  <p className="text-sm text-[#26354A]/75 mt-1">
                    Founded in Inder Puri, New Delhi by Colonel A. J. Kapil and Mrs. Poonam Kapil to bring joyful, nurturing early education to local families.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#26354A]/10">
                  <p className="font-display font-bold text-lg text-[#79B982]">Today</p>
                  <p className="font-bold text-base text-[#26354A] mt-0.5">Preschool, Daycare &amp; Enrichment</p>
                  <p className="text-sm text-[#26354A]/75 mt-1">
                    Continuing the founders&apos; child-centred spirit across Playgroup, Nursery, LKG, UKG, extended daycare care, and after-school activities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
