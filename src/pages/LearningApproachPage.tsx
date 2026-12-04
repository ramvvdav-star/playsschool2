import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Blocks, BookOpen, Calculator, Heart, Music, PersonStanding } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { StoryImage } from '../components/DaffodilArt';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';

const PILLARS = [
  {
    title: 'Learning by Doing',
    icon: Blocks,
    color: '#FFD84D',
    description: 'Children understand concepts deeply through tactile Montessori-inspired materials, sorting trays, sensory exploration, and hands-on discovery.',
  },
  {
    title: 'Language and Communication',
    icon: BookOpen,
    color: '#8CCDF0',
    description: 'Stories, phonics sound games, new vocabulary, picture-book talk, and interactive speaking circles help children express ideas clearly.',
  },
  {
    title: 'Early Numeracy',
    icon: Calculator,
    color: '#79B982',
    description: 'Numbers, patterns, shapes, counting objects, and practical sorting bring mathematical ideas into everyday play.',
  },
  {
    title: 'Social and Emotional Development',
    icon: Heart,
    color: '#F7B8C9',
    description: 'Sharing, teamwork, confidence, empathy, self-help habits, and gentle emotional expression in a safe group setting.',
  },
  {
    title: 'Creative Development',
    icon: Music,
    color: '#B9A7E8',
    description: 'Art, painting, music, dance, puppetry, and storytelling keep imagination alive every single day.',
  },
  {
    title: 'Physical Development',
    icon: PersonStanding,
    color: '#FF9A62',
    description: 'Movement, rhythm, balance games, outdoor play, and fine-motor craft strengthen growing bodies and coordination.',
  },
];

const STAGE_EXAMPLES = [
  {
    id: 'toddlers',
    label: 'Playgroup (Early Toddlers)',
    focus: 'Sensory comfort, rhymes, sorting colours, and joyful social routines.',
    activities: [
      'Stacking rings and soft wooden blocks for grip and balance',
      'Action rhymes and finger-play songs during welcome circle',
      'Sponge painting and play-dough squeezing for hand strength',
    ],
  },
  {
    id: 'nursery',
    label: 'Nursery (Curious Explorers)',
    focus: 'Sound awareness, counting objects, pretend play, and creative expression.',
    activities: [
      'Matching letter sounds with picture cards and story props',
      'Counting beads, nature leaves, and colourful wooden shapes',
      'Role-play corners and brush painting on large easel sheets',
    ],
  },
  {
    id: 'kg',
    label: 'LKG & UKG (Kindergarten Readiness)',
    focus: 'Early reading confidence, practical maths puzzles, and expressive speaking.',
    activities: [
      'Phonics word-building games and show-and-tell storytelling',
      'Hands-on addition stories with counters and pattern boards',
      'Group skits, observation walks, and neat creative writing practice',
    ],
  },
];

export function LearningApproachPage() {
  const [selectedStage, setSelectedStage] = useState(STAGE_EXAMPLES[0].id);
  const currentStage = STAGE_EXAMPLES.find((s) => s.id === selectedStage) || STAGE_EXAMPLES[0];

  return (
    <>
      <PageSEO
        title="Our Learning Approach | Montessori & Play-Way at Daffodils School"
        description="Explore Daffodils School's Montessori and play-way inspired learning approach across language, early numeracy, creativity, and social confidence."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-[#79B982]">Montessori &amp; Play-Way Inspired</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
              Hands-On Curiosity, Gentle Guidance
            </h1>
            <p className="text-base sm:text-lg text-[#26354A]/80 leading-relaxed">
              Young children learn best when they can touch, ask, move, sing, and create. Our classrooms combine Montessori-inspired tactile materials with joyful play-way exploration—without claiming external accreditations not verified by the school.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white aspect-[4/3]">
              <StoryImage
                src={SCHOOL_IMAGES.learningAtelier}
                alt="Hands-on preschool art, puzzles, and Montessori discovery table"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="bg-[#FFF9EC] rounded-3xl p-7 border border-[#26354A]/10 space-y-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: pillar.color }}
                  >
                    <Icon className="w-6 h-6 text-[#26354A]" />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[#26354A]">{pillar.title}</h2>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>

          {/* Interactive Age-Stage Activity Explorer */}
          <div className="bg-[#8CCDF0]/15 rounded-[2rem] p-7 sm:p-10 border border-[#26354A]/10 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display font-bold text-3xl text-[#26354A]">
                Age-Appropriate Learning In Action
              </h2>
              <p className="text-sm sm:text-base text-[#26354A]/75">
                Select a developmental stage to preview typical classroom activities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STAGE_EXAMPLES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedStage === stage.id
                      ? 'bg-[#26354A] text-white'
                      : 'bg-white text-[#26354A] border border-[#26354A]/10 hover:bg-[#FFD84D]/30'
                  }`}
                >
                  {stage.label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#26354A]/10 space-y-4">
              <p className="font-display font-bold text-xl text-[#26354A]">{currentStage.focus}</p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentStage.activities.map((item, idx) => (
                  <li key={item} className="bg-[#FFF9EC] rounded-2xl p-4 text-sm text-[#26354A]/85">
                    <span className="font-display font-bold text-[#FF9A62] block mb-1">0{idx + 1}.</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                to="/programmes"
                className="inline-flex items-center gap-2 font-bold text-sm text-[#26354A] hover:underline"
              >
                Explore Playgroup, Nursery, LKG &amp; UKG Programmes
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
