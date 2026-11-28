import React, { useState } from 'react';
import { facilitiesData, Facility } from '../config/gymConfig';
import { ArrowUpRight, Dumbbell } from 'lucide-react';

interface FacilitiesProps {
  onSelectFacility: (facilityName: string) => void;
}

const FacilityCardImage: React.FC<{
  primarySrc: string;
  fallbackSrc: string;
  title: string;
  tag: string;
}> = ({ primarySrc, fallbackSrc, title, tag }) => {
  const [src, setSrc] = useState(primarySrc);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#101211] flex items-center justify-center">
      {!failed ? (
        <img
          src={src}
          alt={`${title} at Royal Fitness Club Sikandrabad`}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={() => {
            if (src !== fallbackSrc) {
              setSrc(fallbackSrc);
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#151715]">
          <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-[#D4AF62]/40 flex items-center justify-center text-[#D4AF62] mb-2">
            <Dumbbell className="w-6 h-6" />
          </div>
          <span className="font-display text-xs sm:text-sm font-bold text-[#F5F3EE] uppercase tracking-wider">{title}</span>
        </div>
      )}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-[#151715] via-transparent to-black/20 pointer-events-none" 
        aria-hidden="true" 
      />
      
      {/* Category badge */}
      <div className="absolute top-3 right-3 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-[#D4AF62] bg-[#080909]/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-[#D4AF62]/30">
        {tag}
      </div>
    </div>
  );
};

export const Facilities: React.FC<FacilitiesProps> = ({ onSelectFacility }) => {
  return (
    <section id="facilities" className="py-16 sm:py-20 lg:py-28 bg-[#080909] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-semibold text-[#D4AF62]">
              TRAIN YOUR WAY
            </span>
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EE] leading-tight mb-4 sm:mb-5">
            Everything You Need to <span className="gold-gradient-text">Train Strong.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B2] leading-relaxed font-light max-w-2xl mx-auto">
            Explore focused training environments designed to build strength, enhance endurance, and keep you consistent.
          </p>
        </div>

        {/* Exactly Four Cards Layout: 4 cols on lg / 2 cols on sm / 1 col on mobile (<640px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilitiesData.map((item: Facility) => (
            <div
              key={item.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-[#151715] border border-white/[0.08] hover:border-[#D4AF62]/40 transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              {/* Image Container with Consistent 4:3 Ratio & Object-Cover */}
              <FacilityCardImage
                primarySrc={item.image}
                fallbackSrc={item.fallbackImage}
                title={item.title}
                tag={item.tag}
              />

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Subtle top gold accent line */}
                  <div className="w-8 h-[2px] bg-[#D4AF62]/50 group-hover:w-14 group-hover:bg-[#D4AF62] transition-all duration-300 mb-3" />

                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F3EE] tracking-wide mb-2 group-hover:text-[#D4AF62] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#B8B8B2] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-[#B8B8B2]/80">
                    Dedicated Space
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectFacility(item.title)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF62] hover:text-[#F0D28B] active:text-white transition-colors cursor-pointer py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
