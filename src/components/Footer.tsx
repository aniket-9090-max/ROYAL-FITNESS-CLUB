import React from 'react';
import { CrownLogo } from './CrownLogo';
import { gymConfig } from '../config/gymConfig';
import { Phone, MapPin, ExternalLink, ArrowUp, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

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
    const target = document.querySelector(href);
    if (target) {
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
    <footer className="bg-[#080909] text-[#F5F3EE] border-t border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <CrownLogo size="lg" />
            <p className="text-xs sm:text-sm text-[#B8B8B2] leading-relaxed max-w-md font-light pt-1 sm:pt-2">
              Royal Fitness Club (रॉयल फिटनेस क्लब) in Sikandrabad is dedicated to building strength, endurance, and consistency through disciplined fitness training and high-standard gym facilities.
            </p>
            <div className="text-xs text-[#D4AF62] font-semibold tracking-wider uppercase pt-1">
              Stronger Body · Sharper Mind · Better You
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF62]">
              Quick Navigation
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="inline-block py-1 text-[#B8B8B2] hover:text-[#D4AF62] transition-colors text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Club Information */}
          <div className="lg:col-span-4 space-y-3 sm:space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF62]">
              Club Information
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3 text-[#B8B8B2]">
                <MapPin className="w-4 h-4 text-[#D4AF62] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{gymConfig.address}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF62] shrink-0" />
                <a
                  href={`tel:${gymConfig.phoneTel}`}
                  className="text-[#F5F3EE] hover:text-[#D4AF62] transition-colors font-mono tabular-nums py-1"
                >
                  {gymConfig.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={gymConfig.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F3EE] hover:text-[#25D366] transition-colors font-mono tabular-nums py-1"
                >
                  +91 97206 51869 (WhatsApp)
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={gymConfig.googleMapsProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF62] hover:text-[#F0D28B] transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded"
                >
                  <span>Google Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B8B2]/60">
          <p className="text-center sm:text-left">
            &copy; {currentYear} Royal Fitness Club. All rights reserved. Bulandshahr Road, Sikandrabad, Uttar Pradesh.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-3 flex items-center gap-2 hover:text-[#D4AF62] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
