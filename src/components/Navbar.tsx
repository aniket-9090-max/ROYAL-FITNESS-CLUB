import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { CrownLogo } from './CrownLogo';
import { gymConfig } from '../config/gymConfig';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open to prevent awkward scroll leakage
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Memberships', href: '#memberships' },
    { name: 'Google Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const target = document.querySelector(href);
    if (target) {
      // Account for fixed navbar height across mobile (70px) and desktop (84px)
      const isMobile = window.innerWidth < 1024;
      const navOffset = isMobile ? 72 : 84;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
          isScrolled
            ? 'bg-[#080909]/95 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.6)] py-3 sm:py-3.5'
            : 'bg-gradient-to-b from-black/85 via-black/50 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded-md transition-opacity hover:opacity-95 shrink-0"
              aria-label="Royal Fitness Club Home"
            >
              <CrownLogo size="md" />
            </a>

            {/* Desktop Navigation Links */}
            <nav 
              className="hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide"
              aria-label="Main Navigation"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative py-2 transition-colors duration-200 whitespace-nowrap text-[13px] uppercase tracking-wider font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded px-1 ${
                      isActive ? 'text-[#D4AF62] font-semibold' : 'text-[#B8B8B2] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span 
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF62] to-transparent rounded-full"
                        aria-hidden="true" 
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Quick Actions */}
            <div className="hidden sm:flex items-center gap-3 sm:gap-4 shrink-0">
              <a
                href={`tel:${gymConfig.phoneTel}`}
                className="hidden md:flex items-center gap-2 text-xs tracking-wider text-[#B8B8B2] hover:text-[#D4AF62] transition-colors py-2 px-3 rounded-lg border border-white/5 hover:border-[#D4AF62]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
                title="Call Royal Fitness Club"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF62]" />
                <span className="font-mono tabular-nums">{gymConfig.phoneDisplay}</span>
              </a>
              
              <a
                href="#memberships"
                onClick={(e) => handleNavClick(e, '#memberships')}
                className="px-4 sm:px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#080909] bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] rounded-md hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_2px_12px_rgba(212,175,98,0.25)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
              >
                Join Now
              </a>
            </div>

            {/* Mobile Controls: Join CTA + Accessible Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="#memberships"
                onClick={(e) => handleNavClick(e, '#memberships')}
                className="sm:hidden px-3 py-2 text-[11px] font-semibold tracking-wider uppercase text-[#080909] bg-[#D4AF62] active:bg-[#F0D28B] rounded min-h-[40px] flex items-center justify-center font-sans-clean"
              >
                Join
              </a>

              <button
                ref={toggleButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-[44px] min-h-[44px] p-2.5 rounded-lg text-[#F5F3EE] hover:text-[#D4AF62] bg-white/[0.04] border border-white/[0.08] active:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF62]" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div 
            id="mobile-navigation-drawer"
            ref={menuRef}
            className="lg:hidden border-b border-white/[0.08] bg-[#0A0C0B] px-4 pt-3 pb-6 shadow-2xl animate-fade-in-up"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`min-h-[44px] px-3.5 py-3 rounded-lg text-sm tracking-wide transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-[#151715] text-[#D4AF62] font-semibold border-l-2 border-[#D4AF62]' 
                        : 'text-[#B8B8B2] hover:text-[#F5F3EE] hover:bg-white/[0.04] active:bg-white/[0.06]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF62]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/[0.06] flex flex-col gap-2.5">
                <a
                  href={`tel:${gymConfig.phoneTel}`}
                  className="min-h-[48px] flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg text-sm font-medium text-[#F5F3EE] bg-white/[0.04] border border-white/[0.08] hover:border-[#D4AF62]/40 active:bg-white/[0.08]"
                >
                  <Phone className="w-4 h-4 text-[#D4AF62]" />
                  <span>Call {gymConfig.phoneDisplay}</span>
                </a>

                <a
                  href="#membership-enquiry-form"
                  onClick={(e) => handleNavClick(e, '#membership-enquiry-form')}
                  className="min-h-[48px] w-full text-center py-3.5 px-4 text-xs font-semibold tracking-wider uppercase text-[#080909] bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] rounded-lg shadow-md flex items-center justify-center gap-2 active:brightness-95"
                >
                  <span>Enquire for Membership</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden animate-fade-in-up"
          aria-hidden="true"
        />
      )}
    </>
  );
};
