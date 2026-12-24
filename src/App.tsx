import { Routes, Route } from 'react-router-dom';

import { CareersPage, CareersSection } from './pages/CareersPage';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import {
  AboutSection,
  HeroSection,
  JourneySection,
  TrackRecordSection,
} from './components/sections/CompanySections';

import {
  CapabilitiesSection,
  GccSolutionsSection,
  WhatWeDoSection,
} from './components/sections/ServicesAndGccSections';

import {
  ContactSection,
  IndustriesSection,
  LeadershipSection,
  PartnersSection,
  WhySigmaSoftSection,
} from './components/sections/EnterpriseAndContactSections';

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <TrackRecordSection />

      <WhatWeDoSection />
      <GccSolutionsSection />
      <CapabilitiesSection />

      <IndustriesSection />
      <LeadershipSection />
      <PartnersSection />
      <WhySigmaSoftSection />

      {/* Careers section on the homepage */}
      <CareersSection />

      <ContactSection />
    </>
  );
}

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252A2E]">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/careers" element={<CareersPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;