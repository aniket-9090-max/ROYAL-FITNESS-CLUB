import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Facilities } from './components/Facilities';
import { Memberships } from './components/Memberships';
import { GoogleReviews } from './components/GoogleReviews';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedInterest, setSelectedInterest] = useState<string>('Monthly Membership — ₹700/month');

  // Track active section for top bar highlight
  useEffect(() => {
    const sections = ['home', 'about', 'facilities', 'memberships', 'reviews', 'contact'];
    
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      const isMobile = window.innerWidth < 1024;
      const offset = isMobile ? 120 : 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          const top = sectionEl.offsetTop - offset;
          if (scrollY >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (elementId: string, customOffset?: number) => {
    const el = document.getElementById(elementId);
    if (el) {
      const isMobile = window.innerWidth < 1024;
      const defaultOffset = isMobile ? 72 : 84;
      const offset = customOffset !== undefined ? customOffset : defaultOffset;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectMembership = (planDropdownValue: string) => {
    setSelectedInterest(planDropdownValue);
    const isMobile = window.innerWidth < 1024;
    scrollToSection('membership-enquiry-form', isMobile ? 72 : 84);
  };

  const handleSelectFacility = (_facilityName: string) => {
    setSelectedInterest('General Enquiry');
    const isMobile = window.innerWidth < 1024;
    scrollToSection('membership-enquiry-form', isMobile ? 72 : 84);
  };

  return (
    <div className="min-h-screen bg-[#080909] text-[#F5F3EE] selection:bg-[#D4AF62] selection:text-black overflow-x-hidden w-full">
      {/* Sticky Top Bar Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Area */}
      <main className="w-full">
        {/* Hero Section */}
        <Hero
          onExploreMembershipsClick={() => scrollToSection('memberships')}
          onExploreFacilitiesClick={() => scrollToSection('facilities')}
        />

        {/* About Section */}
        <About
          onStartJourneyClick={() => scrollToSection('memberships')}
        />

        {/* Facilities Section (Exactly 4 Cards) */}
        <Facilities
          onSelectFacility={handleSelectFacility}
        />

        {/* Memberships Section (3 Plans: Monthly, Yearly, 2 Days Free Trial) */}
        <Memberships
          onSelectMembership={handleSelectMembership}
        />

        {/* Google Reviews Section (13 Genuine Reviews + 4.5/5 Rating) */}
        <GoogleReviews />

        {/* Contact & Enquiry Section */}
        <ContactSection
          selectedInterest={selectedInterest}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
