import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Blocks,
  Calendar,
  Compass,
  Flower2,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Music,
  Palette,
  Phone,
  Puzzle,
  ShieldCheck,
  Smile,
  Sparkles,
  Sun,
  Theater,
  Trees,
  Users,
} from 'lucide-react';
import { ButterflyDoodle, DaffodilEmblem, RainbowDoodle, StoryImage, WaveDivider } from '../components/DaffodilArt';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';
import { SCHOOL_IMAGES } from '../data/defaultSchoolData';

const PLAY_PILLARS = [
  {
    id: 'storytelling',
    title: 'Storytelling',
    icon: BookOpen,
    color: '#FFD84D',
    description: 'Picture books, puppet tales, and circle conversations that spark imagination, listening skills, and joyful vocabulary.',
  },
  {
    id: 'music',
    title: 'Music & Movement',
    icon: Music,
    color: '#FF9A62',
    description: 'Action rhymes, rhythm instruments, and cheerful dance that build coordination, listening, and expressive joy.',
  },
  {
    id: 'art',
    title: 'Art & Craft',
    icon: Palette,
    color: '#F7B8C9',
    description: 'Finger painting, clay shaping, origami, and collage work that strengthen fine-motor control and creative pride.',
  },
  {
    id: 'blocks',
    title: 'Building Blocks',
    icon: Blocks,
    color: '#8CCDF0',
    description: 'Hands-on towers, bridges, and wooden shapes encouraging early spatial awareness, balance, and persistence.',
  },
  {
    id: 'puzzles',
    title: 'Puzzles & Problem-Solving',
    icon: Puzzle,
    color: '#79B982',
    description: 'Matching, sorting, and pattern games that gently nurture curiosity, patience, and logical discovery.',
  },
  {
    id: 'roleplay',
    title: 'Role Play',
    icon: Theater,
    color: '#B9A7E8',
    description: 'Pretend kitchens, story corners, and mini theatre helping children practise empathy and everyday language.',
  },
  {
    id: 'outdoor',
    title: 'Outdoor & Physical Play',
    icon: Trees,
    color: '#79B982',
    description: 'Active movement, balance games, and cheerful group play supporting healthy energy and coordination.',
  },
  {
    id: 'group',
    title: 'Group Interaction',
    icon: Users,
    color: '#FFD84D',
    description: 'Sharing materials, taking turns, and celebrating friends’ ideas in warm, supportive small groups.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'A Journey That Began in 1991',
    body: 'Over three decades of caring early-childhood education rooted in Inder Puri, New Delhi.',
    icon: Sun,
    accent: '#FFD84D',
  },
  {
    title: 'Montessori & Play-Way Learning',
    body: 'Hands-on exploration and joyful discovery tailored to how young children naturally learn.',
    icon: Compass,
    accent: '#79B982',
  },
  {
    title: 'Focus on Confidence & Communication',
    body: 'Warm conversations, storytelling, and stage expression that help every child find their voice.',
    icon: MessageCircle,
    accent: '#8CCDF0',
  },
  {
    title: 'Creative Activities & Exploration',
    body: 'Daily spaces for painting, music, rhythm, puzzles, and imaginative play.',
    icon: Palette,
    accent: '#F7B8C9',
  },
  {
    title: 'Preschool & Daycare Options',
    body: 'Thoughtful morning preschool programmes alongside dependable extended daycare support.',
    icon: HeartHandshake,
    accent: '#B9A7E8',
  },
  {
    title: 'Individual Attention & Nurturing Care',
    body: 'Gentle teachers who respect each child’s pace, comfort, and emerging strengths.',
    icon: Smile,
    accent: '#FF9A62',
  },
  {
    title: 'Opportunities Beyond Classroom Learning',
    body: 'Enriching after-school pursuits spanning arts, performing arts, sports, and thinking skills.',
    icon: Sparkles,
    accent: '#FFD84D',
  },
];

export function HomePage() {
  const { bundle } = useSchool();
  const { settings, homepageSections, programmes, activities, galleryCategories, galleryMedia, testimonials, external_rating_note } = {
    ...bundle,
    external_rating_note: bundle.settings.external_rating_note,
  };

  const heroSection = homepageSections.find((s) => s.id === 'hero');
  const welcomeSection = homepageSections.find((s) => s.id === 'welcome');
  const daycareSection = homepageSections.find((s) => s.id === 'daycare');
  const admissionsCta = homepageSections.find((s) => s.id === 'admissions_cta');

  const [activePlayId, setActivePlayId] = useState(PLAY_PILLARS[0].id);
  const [activeGalleryCat, setActiveGalleryCat] = useState<string>('all');

  const activePlay = PLAY_PILLARS.find((p) => p.id === activePlayId) || PLAY_PILLARS[0];
  const filteredMedia =
    activeGalleryCat === 'all'
      ? galleryMedia.slice(0, 6)
      : galleryMedia.filter((m) => m.category_id === activeGalleryCat).slice(0, 6);

  return (
    <>
      <PageSEO title={settings.seo_title} description={settings.seo_description} />

      {/* C. Hero Section */}
      <section className="relative overflow-hidden bg-[#FFF9EC] pt-10 pb-16 sm:pt-14 sm:pb-20">
        {/* Gentle floating storybook accents */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-10 right-12 pointer-events-none opacity-85"
        >
          <ButterflyDoodle className="w-14 h-14" color="#F7B8C9" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute bottom-12 left-8 pointer-events-none opacity-80"
        >
          <DaffodilEmblem className="w-14 h-14" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <p className="text-sm font-bold tracking-wide text-[#26354A]/75 flex items-center gap-2">
                <Flower2 className="w-4 h-4 text-[#FF9A62]" />
                <span>{heroSection?.subtitle || 'Growing Little Minds Since 1991'} · Inder Puri, New Delhi</span>
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#26354A] max-w-xl">
                {heroSection?.title || 'Little Steps. Big Dreams. Beautiful Beginnings.'}
              </h1>

              <p className="text-base sm:text-lg text-[#26354A]/80 leading-relaxed max-w-xl">
                {heroSection?.body ||
                  'At Daffodils School, every day is an opportunity to explore, discover and grow. We create a happy, nurturing environment where children learn through play, build confidence and discover their unique talents.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-base shadow-sm hover:bg-[#f7cd35] active:scale-[0.98] transition-all whitespace-nowrap min-h-[48px]"
                >
                  Book a Visit
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={heroSection?.cta_href || '/about'}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-[#26354A] font-bold text-base border border-[#26354A]/15 hover:bg-[#FFF9EC] active:scale-[0.98] transition-all whitespace-nowrap min-h-[48px]"
                >
                  {heroSection?.cta_label || 'Explore Our School'}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white shadow-sm min-h-[300px] lg:min-h-[420px]">
                <StoryImage
                  src={SCHOOL_IMAGES.heroGarden}
                  alt="Storybook illustration of Daffodils School preschool garden with blooming yellow daffodils and sunny classroom"
                  className="w-full h-full object-cover"
                  fallbackTitle="Daffodils School Garden"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 border border-[#26354A]/10 shadow-sm flex items-center gap-3">
                  <DaffodilEmblem className="w-9 h-9 shrink-0" />
                  <div>
                    <p className="font-display font-bold text-sm text-[#26354A]">Growing Little Minds Since 1991</p>
                    <p className="text-xs text-[#26354A]/70">Playgroup · Nursery · LKG · UKG · Daycare</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#FFFFFF" />

      {/* D. Welcome to Daffodils */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-[#FFF9EC]">
                <StoryImage
                  src={SCHOOL_IMAGES.welcomeClassroom}
                  alt="Montessori-inspired preschool classroom corner with wooden blocks and yellow daffodils"
                  className="w-full h-full object-cover min-h-[280px]"
                  fallbackTitle="Warm Preschool Classroom"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-sm font-bold text-[#79B982]">
                {welcomeSection?.subtitle || 'Rooted in Inder Puri since 1991'}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                {welcomeSection?.title || 'More Than A School. A Happy Place To Grow.'}
              </h2>
              <p className="text-base sm:text-lg text-[#26354A]/80 leading-relaxed">
                {welcomeSection?.body}
              </p>
              <p className="text-base text-[#26354A]/75 leading-relaxed">
                Today, Daffodils brings together early childhood education, daycare support, and after-school activities so children grow academically, socially, emotionally, and creatively at their own joyful pace.
              </p>
              <div className="pt-2">
                <Link
                  to={welcomeSection?.cta_href || '/our-story'}
                  className="inline-flex items-center gap-2 font-bold text-[#26354A] underline underline-offset-4 decoration-[#FF9A62] decoration-2 hover:text-[#FF9A62] transition-colors"
                >
                  {welcomeSection?.cta_label || 'Discover Our Story'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#FFF9EC" />

      {/* E. Our Programmes */}
      <section className="bg-[#FFF9EC] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-bold text-[#FF9A62]">Early Years Foundation</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                Preschool Programmes Designed For Every Stage
              </h2>
              <p className="text-base text-[#26354A]/75">
                Every stage builds gently upon curiosity, language, hands-on numeracy, and warm friendships. Age ranges shown are subject to school confirmation.
              </p>
            </div>
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 font-bold text-sm text-[#26354A] hover:underline whitespace-nowrap shrink-0"
            >
              View All Programme Details
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programmes.map((prog, index) => (
              <motion.article
                key={prog.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="bg-white rounded-3xl p-6 border border-[#26354A]/10 flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div className="space-y-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-xl text-[#26354A]"
                    style={{ backgroundColor: prog.accent_color }}
                  >
                    {prog.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[#26354A]">{prog.name}</h3>
                    <p className="text-xs font-semibold text-[#26354A]/65 mt-1">{prog.age_range}</p>
                  </div>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed">{prog.overview}</p>
                  <div className="pt-2 border-t border-[#26354A]/10 space-y-2">
                    <p className="text-xs font-bold text-[#26354A]">Classroom Moments</p>
                    <ul className="space-y-1.5 text-xs text-[#26354A]/75">
                      {prog.daily_activities.slice(0, 3).map((act) => (
                        <li key={act} className="leading-snug">· {act}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pt-5">
                  <Link
                    to={`/programmes#${prog.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#26354A] hover:text-[#FF9A62] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* F. Daycare Highlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] bg-[#B9A7E8]/20 border border-[#26354A]/10 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                <p className="text-sm font-bold text-[#26354A]/75">
                  {daycareSection?.subtitle || 'Extended Care & Daycare Support'}
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                  {daycareSection?.title || 'Care, Comfort & Fun — Even After School!'}
                </h2>
                <p className="text-base text-[#26354A]/80 leading-relaxed">
                  {daycareSection?.body}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm font-semibold text-[#26354A]">
                  <div className="bg-white rounded-2xl p-3.5 border border-[#26354A]/10">Flexible full &amp; half-day options</div>
                  <div className="bg-white rounded-2xl p-3.5 border border-[#26354A]/10">Creative indoor activities</div>
                  <div className="bg-white rounded-2xl p-3.5 border border-[#26354A]/10">Calm rest &amp; relaxation time</div>
                  <div className="bg-white rounded-2xl p-3.5 border border-[#26354A]/10">Supervised play &amp; parent updates</div>
                </div>
                <p className="text-xs text-[#26354A]/65">
                  Meal arrangements and exact extended timings are confirmed directly by school management during enquiry.
                </p>
                <div className="pt-2">
                  <Link
                    to="/daycare"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors min-h-[44px]"
                  >
                    {daycareSection?.cta_label || 'Explore Daycare'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 flex">
                <div className="w-full rounded-[2rem] overflow-hidden border border-[#26354A]/10 bg-white">
                  <StoryImage
                    src={SCHOOL_IMAGES.daycareCorner}
                    alt="Cozy preschool daycare reading corner with soft cushions and bookshelves"
                    className="w-full h-full object-cover min-h-[280px]"
                    fallbackTitle="Warm Daycare Lounge"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Why Parents Choose Daffodils */}
      <section className="bg-[#FFF9EC] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-bold text-[#79B982]">Trusted By Inder Puri Families</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
              Why Parents Choose Daffodils School
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`bg-white rounded-3xl p-6 border border-[#26354A]/10 space-y-3 ${
                    idx === 0 ? 'lg:col-span-2 bg-gradient-to-br from-white to-[#FFD84D]/15' : ''
                  }`}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${item.accent}40` }}
                  >
                    <Icon className="w-5 h-5 text-[#26354A]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#26354A]">{item.title}</h3>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. Learning Through Play (Interactive Explorer) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <RainbowDoodle className="w-20 h-12 mx-auto" />
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
              Learning Through Play Every Day
            </h2>
            <p className="text-base text-[#26354A]/75">
              Select a play experience below to see how everyday joyful moments build lasting early skills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PLAY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = pillar.id === activePlayId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePlayId(pillar.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${
                      isActive
                        ? 'bg-[#26354A] text-white border-[#26354A] shadow-sm'
                        : 'bg-[#FFF9EC] text-[#26354A] border-[#26354A]/10 hover:bg-[#FFD84D]/25'
                    }`}
                  >
                    <Icon className="w-6 h-6 mb-2" style={{ color: isActive ? '#FFD84D' : '#26354A' }} />
                    <span className="font-display font-semibold text-sm leading-snug">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-[#FFF9EC] rounded-3xl border border-[#26354A]/10 overflow-hidden flex flex-col">
              <div className="h-52 overflow-hidden">
                <StoryImage
                  src={SCHOOL_IMAGES.learningAtelier}
                  alt="Creative early childhood art and puzzle table"
                  className="w-full h-full object-cover"
                  fallbackTitle={activePlay.title}
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-bold text-[#FF9A62]">Play-Way Discovery</p>
                  <h3 className="font-display font-bold text-2xl text-[#26354A] mt-1">{activePlay.title}</h3>
                  <p className="text-sm text-[#26354A]/80 leading-relaxed mt-2">{activePlay.description}</p>
                </div>
                <Link
                  to="/learning-approach"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#26354A] hover:text-[#FF9A62] transition-colors"
                >
                  Explore Our Learning Approach
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. Beyond the Classroom */}
      <section className="bg-[#8CCDF0]/20 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm font-bold text-[#26354A]/75">Enrichment &amp; Talents</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                Beyond The Classroom
              </h2>
              <p className="text-base text-[#26354A]/80 leading-relaxed">
                Alongside preschool learning, Daffodils showcases creative, musical, sports, and thinking-skill activities. Batches currently offered are updated by school management.
              </p>
              <div className="pt-2">
                <Link
                  to="/activities"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors"
                >
                  Browse All Activities
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#26354A]/10 bg-white aspect-video">
                <StoryImage
                  src={SCHOOL_IMAGES.activitiesGarden}
                  alt="Preschool activity garden with music stage, chess table, and basketball hoop"
                  className="w-full h-full object-cover"
                  fallbackTitle="Beyond the Classroom"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {activities.slice(0, 10).map((act) => (
              <Link
                key={act.id}
                to="/activities"
                className="bg-white rounded-2xl p-4 border border-[#26354A]/10 hover:border-[#26354A]/30 transition-colors"
              >
                <p className="text-xs text-[#26354A]/60 font-semibold">{act.category}</p>
                <h3 className="font-display font-bold text-base text-[#26354A] mt-1">{act.name}</h3>
              </Link>
            ))}
          </div>
          <p className="text-xs text-[#26354A]/70 mt-4">
            Activity batches are separate from standard preschool tuition unless specifically confirmed by school management.
          </p>
        </div>
      </section>

      {/* J. A Glimpse Into Our World */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <p className="text-sm font-bold text-[#FF9A62]">Campus Moments</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
                A Glimpse Into Our World
              </h2>
            </div>
            <Link to="/gallery" className="text-sm font-bold text-[#26354A] hover:underline inline-flex items-center gap-1.5">
              Open Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              type="button"
              onClick={() => setActiveGalleryCat('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeGalleryCat === 'all'
                  ? 'bg-[#26354A] text-white'
                  : 'bg-[#FFF9EC] text-[#26354A] hover:bg-[#FFD84D]/30'
              }`}
            >
              All Moments
            </button>
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveGalleryCat(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeGalleryCat === cat.id
                    ? 'bg-[#26354A] text-white'
                    : 'bg-[#FFF9EC] text-[#26354A] hover:bg-[#FFD84D]/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredMedia.length > 0 ? (
              filteredMedia.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group rounded-3xl overflow-hidden border border-[#26354A]/10 bg-[#FFF9EC] flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <StoryImage
                      src={item.media_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#26354A]/60">
                      {item.event_label || (item.is_authentic_photo ? 'School Photograph' : 'Illustrative Preview')}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#26354A] mt-0.5">{item.title}</h3>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full rounded-3xl bg-[#FFF9EC] p-8 text-center border border-[#26354A]/10">
                <p className="text-sm text-[#26354A]/75">
                  No media published in this category yet. Visit the Gallery page or upload approved photographs from the Admin Dashboard.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* K. Parent Trust Section (Truthful — Only Approved Testimonials) */}
      <section className="bg-[#FFF9EC] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <p className="text-sm font-bold text-[#79B982]">Since 1991</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#26354A]">
              Happy Childhoods. Happy Parents.
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="bg-white rounded-3xl p-6 border border-[#26354A]/10 flex flex-col justify-between space-y-4"
                >
                  <p className="text-sm text-[#26354A]/85 leading-relaxed">“{t.quote}”</p>
                  <footer className="pt-3 border-t border-[#26354A]/10">
                    <p className="font-display font-bold text-base text-[#26354A]">{t.parent_name}</p>
                    <p className="text-xs text-[#26354A]/65">
                      {[t.child_programme, t.source_label, t.retrieved_date].filter(Boolean).join(' · ')}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#26354A]/10 max-w-3xl mx-auto text-center space-y-4">
              <ShieldCheck className="w-10 h-10 text-[#79B982] mx-auto" />
              <h3 className="font-display font-bold text-2xl text-[#26354A]">
                Experience Daffodils In Person
              </h3>
              <p className="text-base text-[#26354A]/75 leading-relaxed">
                We only publish verified parent testimonials approved by families. We warmly invite you to visit our Inder Puri campus, meet our teachers, and see our classrooms first-hand.
              </p>
              {external_rating_note && (
                <p className="text-xs text-[#26354A]/65">{external_rating_note}</p>
              )}
              <div className="pt-2">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFD84D] text-[#26354A] font-bold text-sm hover:bg-[#f7cd35] transition-colors"
                >
                  Schedule a Campus Visit
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* L. Admissions CTA */}
      <section className="bg-[#FFD84D] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#26354A]">
            {admissionsCta?.title || 'Ready To Begin A Beautiful Learning Journey?'}
          </h2>
          <p className="text-base sm:text-lg text-[#26354A]/85 max-w-2xl mx-auto">
            {admissionsCta?.body ||
              'Come visit Daffodils School and discover a place where your child can learn, play and grow.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#26354A] text-white font-bold text-base hover:bg-[#1b2738] transition-colors min-h-[48px]"
            >
              Enquire About Admissions
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/admissions#visit-form"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white text-[#26354A] font-bold text-base hover:bg-[#FFF9EC] transition-colors min-h-[48px]"
            >
              <Calendar className="w-4 h-4" />
              Schedule A Visit
            </Link>
          </div>
        </div>
      </section>

      {/* M. Contact Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#FFF9EC] rounded-3xl p-7 sm:p-8 border border-[#26354A]/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-bold text-[#FF9A62]">Visit Us in Inder Puri</p>
                <h2 className="font-display font-bold text-3xl text-[#26354A]">Connect With Daffodils</h2>
                <div className="space-y-3 text-sm text-[#26354A]/85">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#FF9A62] shrink-0 mt-0.5" />
                    <span>{settings.address}</span>
                  </p>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#79B982] shrink-0 mt-0.5" />
                    <div className="space-y-1 tabular-nums font-semibold">
                      {settings.phones.map((p) => (
                        <a key={p} href={`tel:${p.replace(/[^+\d]/g, '')}`} className="block hover:underline">
                          {p}
                        </a>
                      ))}
                    </div>
                  </div>
                  <p className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#8CCDF0] shrink-0" />
                    <a href={`mailto:${settings.email}`} className="font-semibold hover:underline">
                      {settings.email}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#26354A] text-white font-bold text-sm hover:bg-[#1b2738] transition-colors"
                >
                  Send an Enquiry
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${settings.maps_query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#26354A]/15 text-[#26354A] font-bold text-sm hover:bg-[#FFD84D]/25 transition-colors"
                >
                  Open in Maps
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#26354A]/10 min-h-[300px] bg-[#FFF9EC]">
              <iframe
                title="Daffodils School Inder Puri Location Map"
                src={`https://www.google.com/maps?q=${settings.maps_query}&output=embed`}
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
