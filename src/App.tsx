import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SchoolProvider } from './context/SchoolContext';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AdminPage } from './pages/AdminPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { DailyRoutinePage } from './pages/DailyRoutinePage';
import { DaycarePage } from './pages/DaycarePage';
import { FacilitiesSafetyPage } from './pages/FacilitiesSafetyPage';
import { FaqsPage } from './pages/FaqsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LearningApproachPage } from './pages/LearningApproachPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProgrammesPage } from './pages/ProgrammesPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <SchoolProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/learning-approach" element={<LearningApproachPage />} />
            <Route path="/programmes" element={<ProgrammesPage />} />
            <Route path="/daycare" element={<DaycarePage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/facilities-safety" element={<FacilitiesSafetyPage />} />
            <Route path="/daily-routine" element={<DailyRoutinePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </SchoolProvider>
  );
}
