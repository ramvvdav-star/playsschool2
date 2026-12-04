import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, Mail, MapPin, Facebook, X, ArrowRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { DaffodilEmblem } from './DaffodilArt';

const ABOUT_SUBLINKS = [
  { label: 'About Daffodils', to: '/about' },
  { label: 'Our Story (Since 1991)', to: '/our-story' },
  { label: 'Our Learning Approach', to: '/learning-approach' },
  { label: 'Facilities & Safety', to: '/facilities-safety' },
  { label: 'A Day at Daffodils', to: '/daily-routine' },
  { label: 'Parent FAQs', to: '/faqs' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { bundle } = useSchool();
  const { settings, announcements } = bundle;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const location = useLocation();

  const activeAnnouncement = announcements[0];

  const isAboutActive = ABOUT_SUBLINKS.some((l) => location.pathname === l.to);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EC] text-[#26354A]">
      {/* Top Announcement Strip (Non-sticky so mobile sticky header stays compact) */}
      {activeAnnouncement && (
        <div className="bg-[#FFD84D] text-[#26354A] border-b border-[#26354A]/10 px-4 py-2 text-center text-xs sm:text-sm font-semibold">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>{activeAnnouncement.message}</span>
            {activeAnnouncement.link_label && activeAnnouncement.link_href && (
              <Link
                to={activeAnnouncement.link_href}
                className="inline-flex items-center gap-1 underline underline-offset-4 decoration-2 hover:text-[#26354A]/80 font-bold whitespace-nowrap shrink-0"
              >
                {activeAnnouncement.link_label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Sticky 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FFF9EC]/95 backdrop-blur-md border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean Brand Mark */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26354A] rounded-xl"
          >
            {settings.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings.school_name}
                className="w-9 h-9 rounded-full object-cover"
              />
            ) : (
              <DaffodilEmblem className="w-9 h-9 shrink-0" />
            )}
            <span className="font-display font-bold text-xl tracking-tight text-[#26354A]">
              {settings.school_name}
            </span>
          </Link>

          {/* Zone 2: Concise Single-Line Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#26354A]/85" aria-label="Primary Navigation">
            <div
              className="relative"
              onMouseEnter={() => setAboutMenuOpen(true)}
              onMouseLeave={() => setAboutMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setAboutMenuOpen((v) => !v)}
                aria-expanded={aboutMenuOpen}
                className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] cursor-pointer ${
                  isAboutActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`}
              >
                About
                <ChevronDown className="w-4 h-4" />
              </button>
              {aboutMenuOpen && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#26354A]/10 py-2">
                    {ABOUT_SUBLINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setAboutMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm font-semibold text-[#26354A]/85 hover:bg-[#FFF9EC] hover:text-[#26354A] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/programmes"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] ${
                  isActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`
              }
            >
              Programmes
            </NavLink>
            <NavLink
              to="/daycare"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] ${
                  isActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`
              }
            >
              Daycare
            </NavLink>
            <NavLink
              to="/activities"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] ${
                  isActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`
              }
            >
              Activities
            </NavLink>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] ${
                  isActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`
              }
            >
              Gallery
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#26354A] ${
                  isActive ? 'text-[#26354A] underline underline-offset-8 decoration-[#FF9A62] decoration-2' : ''
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/admissions"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#26354A] text-white font-semibold text-sm hover:bg-[#1b2738] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Book a Visit
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#26354A]/15 bg-white text-[#26354A] hover:bg-[#FFD84D]/30 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#26354A]/10 max-h-[80vh] overflow-y-auto px-4 py-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Daffodils', to: '/about' },
                { label: 'Our Story', to: '/our-story' },
                { label: 'Learning Approach', to: '/learning-approach' },
                { label: 'Preschool Programmes', to: '/programmes' },
                { label: 'Daycare', to: '/daycare' },
                { label: 'After-School Activities', to: '/activities' },
                { label: 'Facilities & Safety', to: '/facilities-safety' },
                { label: 'A Day at Daffodils', to: '/daily-routine' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'Parent FAQs', to: '/faqs' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Privacy Policy', to: '/privacy-policy' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 rounded-xl text-sm font-semibold text-[#26354A] hover:bg-[#FFF9EC] transition-colors min-h-[44px] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-2 border-t border-[#26354A]/10">
              <Link
                to="/admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#FFD84D] text-[#26354A] font-bold text-sm min-h-[44px]"
              >
                Book a School Visit
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Warm Editorial Footer */}
      <footer className="bg-[#26354A] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <DaffodilEmblem className="w-10 h-10 shrink-0" />
                <span className="font-display font-bold text-2xl text-white">
                  {settings.school_name}
                </span>
              </Link>
              <p className="text-sm text-white/80 leading-relaxed">
                {settings.tagline} Nurturing curious young minds in Inder Puri, New Delhi since {settings.established_year}.
              </p>
              <p className="text-xs text-white/65">
                Founded by Colonel A. J. Kapil &amp; Mrs. Poonam Kapil
              </p>
            </div>

            {/* Explore School */}
            <div>
              <h3 className="font-display font-semibold text-base text-[#FFD84D] mb-4">Our School</h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li><Link to="/" className="hover:text-[#FFD84D] transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#FFD84D] transition-colors">About Daffodils</Link></li>
                <li><Link to="/our-story" className="hover:text-[#FFD84D] transition-colors">Our Story</Link></li>
                <li><Link to="/learning-approach" className="hover:text-[#FFD84D] transition-colors">Learning Approach</Link></li>
                <li><Link to="/facilities-safety" className="hover:text-[#FFD84D] transition-colors">Facilities &amp; Safety</Link></li>
                <li><Link to="/daily-routine" className="hover:text-[#FFD84D] transition-colors">A Day at Daffodils</Link></li>
              </ul>
            </div>

            {/* Programmes & Admissions */}
            <div>
              <h3 className="font-display font-semibold text-base text-[#FFD84D] mb-4">Learning &amp; Care</h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li><Link to="/programmes" className="hover:text-[#FFD84D] transition-colors">Preschool Programmes</Link></li>
                <li><Link to="/daycare" className="hover:text-[#FFD84D] transition-colors">Daycare Services</Link></li>
                <li><Link to="/activities" className="hover:text-[#FFD84D] transition-colors">After-School Activities</Link></li>
                <li><Link to="/gallery" className="hover:text-[#FFD84D] transition-colors">Gallery</Link></li>
                <li><Link to="/admissions" className="hover:text-[#FFD84D] transition-colors">Admissions</Link></li>
                <li><Link to="/faqs" className="hover:text-[#FFD84D] transition-colors">Parent FAQs</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display font-semibold text-base text-[#FFD84D] mb-4">Visit &amp; Connect</h3>
              <div className="space-y-3 text-sm text-white/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF9A62] shrink-0 mt-1" />
                  <span>{settings.address}</span>
                </p>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#79B982] shrink-0 mt-1" />
                  <div className="space-y-1 tabular-nums">
                    {settings.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        className="block hover:text-[#FFD84D] transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#8CCDF0] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-[#FFD84D] transition-colors">
                    {settings.email}
                  </a>
                </p>
                {settings.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#8CCDF0] hover:text-[#FFD84D] transition-colors pt-1"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook Page
                  </a>
                )}
                {settings.instagram_verified && settings.instagram_handle && (
                  <p className="text-xs text-white/75">Instagram: {settings.instagram_handle}</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <p>&copy; {new Date().getFullYear()} {settings.school_name}, Inder Puri, New Delhi. Established {settings.established_year}.</p>
            <div className="flex items-center gap-5">
              <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/admin" className="hover:text-white transition-colors">Admin Portal</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
