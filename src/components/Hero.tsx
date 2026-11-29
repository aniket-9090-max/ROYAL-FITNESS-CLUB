import React, { useState } from 'react';
import { Star, ArrowRight, Dumbbell, Flame, Compass, ShieldCheck } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import heroImage from '../assets/images/hero_male_bench_dumbbells_1792232555261.jpg';

interface HeroProps {
  onExploreMembershipsClick: () => void;
  onExploreFacilitiesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onExploreMembershipsClick, 
  onExploreFacilitiesClick 
}) => {
  const [currentImg, setCurrentImg] = useState<string>(heroImage);
  const [hasError, setHasError] = useState(false);
  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] pt-24 sm:pt-28 pb-10 sm:pb-12 lg:pt-36 lg:pb-16 flex flex-col justify-between overflow-hidden bg-[#080909] scroll-mt-20"
    >
      {/* =========================================================================
          CINEMATIC STUDIO LIGHTING LAYERS
         ========================================================================= */}
      
      {/* Floating ambient golden beams */}
      <div 
        className="absolute -top-24 -left-20 w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] rounded-full bg-gradient-to-br from-[#D4AF62]/12 via-[#A88438]/6 to-transparent blur-[120px] sm:blur-[140px] pointer-events-none animate-ambient-beam-1" 
        aria-hidden="true" 
      />

      <div 
        className="absolute top-1/4 -right-24 w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] rounded-full bg-gradient-to-tl from-[#F0D28B]/10 via-[#D4AF62]/5 to-transparent blur-[120px] sm:blur-[140px] pointer-events-none animate-ambient-beam-2" 
        aria-hidden="true" 
      />

      <div 
        className="absolute bottom-10 left-1/3 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full bg-gradient-to-t from-[#A88438]/10 via-[#7E6124]/5 to-transparent blur-[110px] sm:blur-[130px] pointer-events-none animate-bronze-accent" 
        aria-hidden="true" 
      />

      <div 
        className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#D4AF62]/10 blur-[130px] pointer-events-none animate-spotlight-pulse hidden lg:block" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          
          {/* Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 mb-3.5 sm:mb-4.5 opacity-0 animate-fade-in-up">
              <span className="h-[1px] w-5 sm:w-6 bg-[#D4AF62]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold text-[#D4AF62]">
                ROYAL FITNESS CLUB · SIKANDRABAD
              </span>
            </div>

            {/* Main Heading with Fluid Typography */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F3EE] leading-[1.12] mb-4 sm:mb-6 text-balance opacity-0 animate-fade-in-up delay-100">
              Stronger Body. <br />
              <span className="gold-gradient-text drop-shadow-[0_2px_18px_rgba(212,175,98,0.25)]">
                Sharper Mind.
              </span> <br />
              Better You.
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base lg:text-lg text-[#B8B8B2] leading-relaxed max-w-xl mb-6 sm:mb-8 font-light opacity-0 animate-fade-in-up delay-200">
              Make every workout count. Build strength, improve endurance, and take the next step towards your fitness goals at Royal Fitness Club on Bulandshahr Road.
            </p>

            {/* Touch-Friendly CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8 opacity-0 animate-fade-in-up delay-300">
              <button
                type="button"
                onClick={onExploreMembershipsClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#080909] bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] rounded-lg hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(212,175,98,0.3)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
              >
                <span>Explore Memberships</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreFacilitiesClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F5F3EE] bg-white/[0.04] border border-white/[0.12] hover:border-[#D4AF62]/60 hover:bg-white/[0.08] active:bg-white/[0.1] rounded-lg transition-all cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
              >
                <span>Explore Facilities</span>
              </button>
            </div>

            {/* Verified Google Rating Indicator */}
            <div className="flex flex-wrap items-center gap-3 pt-5 sm:pt-6 border-t border-white/[0.08] opacity-0 animate-fade-in-up delay-400">
              <div className="flex items-center text-[#D4AF62] gap-0.5" aria-label="4.5 out of 5 stars overall rating">
                {[...Array(4)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-4 h-4 fill-[#D4AF62] text-[#D4AF62]" 
                  />
                ))}
                <div className="relative w-4 h-4 text-[#D4AF62]">
                  <Star className="w-4 h-4 text-[#D4AF62] opacity-30" />
                  <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
                    <Star className="w-4 h-4 fill-[#D4AF62] text-[#D4AF62]" />
                  </div>
                </div>
              </div>
              <div className="text-xs sm:text-sm text-[#F5F3EE] font-medium flex items-center gap-2">
                <span className="font-semibold text-[#D4AF62] tabular-nums font-mono">{gymConfig.rating}/5</span>
                <span className="text-white/20">·</span>
                <span className="text-[#B8B8B2] tabular-nums font-mono">{gymConfig.reviewCount} Google Reviews</span>
              </div>
            </div>
          </div>

          {/* Photograph Column with Natural Anatomy Gym Photograph */}
          <div className="lg:col-span-6 relative opacity-0 animate-fade-in-up delay-200 mt-2 lg:mt-0">
            <div className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-none">
              
              {/* Studio Spotlight Aura */}
              <div 
                className="absolute -inset-2.5 rounded-2xl bg-gradient-to-b from-[#D4AF62]/20 via-[#D4AF62]/5 to-transparent blur-md pointer-events-none" 
                aria-hidden="true" 
              />
              
              <div className="relative rounded-xl overflow-hidden border border-white/[0.12] bg-[#101211] shadow-[0_20px_50px_rgba(0,0,0,0.8)] aspect-[16/10] sm:aspect-[4/3] group flex items-center justify-center">
                {!hasError ? (
                  <img
                    src={currentImg}
                    alt="Male athlete training with dumbbells at Royal Fitness Club Sikandrabad"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="eager"
                    fetchPriority="high"
                    onError={() => {
                      if (currentImg !== '/images/hero_male_bench_dumbbells_1792232555261.jpg') {
                        setCurrentImg('/images/hero_male_bench_dumbbells_1792232555261.jpg');
                      } else {
                        setHasError(true);
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#151715]">
                    <div className="w-14 h-14 rounded-full bg-white/[0.04] border border-[#D4AF62]/40 flex items-center justify-center text-[#D4AF62] mb-3">
                      <Dumbbell className="w-7 h-7" />
                    </div>
                    <p className="font-display text-lg font-bold text-[#F5F3EE] uppercase tracking-wider">Royal Fitness Club</p>
                    <p className="text-xs text-[#D4AF62] mt-1 font-mono">Bulandshahr Road, Sikandrabad</p>
                  </div>
                )}

                {/* Dark Cinematic Vignette */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-[#080909]/80 via-transparent to-black/20 pointer-events-none" 
                  aria-hidden="true" 
                />

                {/* Subtle gold bottom accent */}
                <div 
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF62]/70 to-transparent" 
                  aria-hidden="true" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fitness Highlights Strip: Responsive 2-cols on mobile / 4-cols on md+ */}
      <div className="w-full mt-8 sm:mt-12 border-t border-[#D4AF62]/20 bg-gradient-to-r from-[#080909] via-[#101211] to-[#080909] relative z-10">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-3.5 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { title: "Strength", desc: "Build physical resilience", icon: Dumbbell },
              { title: "Endurance", desc: "Sustain stamina daily", icon: Flame },
              { title: "Consistency", desc: "Discipline creates results", icon: Compass },
              { title: "Progress", desc: "Every session counts", icon: ShieldCheck }
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={pillar.title} 
                  className="flex items-center gap-2.5 sm:gap-3.5 py-1 px-1 sm:px-2 group"
                >
                  <div className="p-1.5 sm:p-2 rounded-md bg-white/[0.03] border border-[#D4AF62]/20 text-[#D4AF62] group-hover:border-[#D4AF62]/50 group-hover:shadow-[0_0_12px_rgba(212,175,98,0.2)] transition-all shrink-0">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-semibold tracking-wider text-xs sm:text-sm text-[#F5F3EE] uppercase group-hover:text-[#D4AF62] transition-colors truncate">
                      {pillar.title}
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#B8B8B2] font-light truncate">
                      {pillar.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF62]/30 to-transparent" />
      </div>
    </section>
  );
};
