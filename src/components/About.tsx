import React, { useState } from 'react';
import { Target, Clock, Repeat, ArrowRight, Dumbbell } from 'lucide-react';
import aboutImage from '../assets/images/about_gym_floor_1792228367927.jpg';

interface AboutProps {
  onStartJourneyClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onStartJourneyClick }) => {
  const [currentImg, setCurrentImg] = useState<string>(aboutImage);
  const [hasError, setHasError] = useState(false);

  return (
    <section 
      id="about" 
      className="py-16 sm:py-20 lg:py-28 bg-[#101211] relative overflow-hidden border-t border-b border-white/[0.06] scroll-mt-20"
    >
      {/* Background radial gold glow */}
      <div 
        className="absolute -top-40 -right-40 w-80 sm:w-96 h-80 sm:h-96 bg-[#D4AF62]/5 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Gym Floor Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              {/* Subtle gold offset border frame */}
              <div className="absolute -inset-2 rounded-xl border border-[#D4AF62]/20 translate-x-2 translate-y-2 pointer-events-none hidden sm:block" />
              
              <div className="relative rounded-xl overflow-hidden bg-[#151715] border border-white/[0.08] shadow-2xl aspect-[4/3] flex items-center justify-center">
                {!hasError ? (
                  <img
                    src={currentImg}
                    alt="Training floor and free weights equipment at Royal Fitness Club Sikandrabad"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                    onError={() => {
                      if (currentImg !== '/images/about_gym_floor_1792228367927.jpg') {
                        setCurrentImg('/images/about_gym_floor_1792228367927.jpg');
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
                    <p className="font-display text-lg font-bold text-[#F5F3EE] uppercase tracking-wider">Gym Training Floor</p>
                    <p className="text-xs text-[#D4AF62] mt-1 font-mono">Royal Fitness Club · Sikandrabad</p>
                  </div>
                )}
                
                {/* Image overlay badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-[#080909]/85 backdrop-blur-md p-3 sm:p-4 rounded-lg border border-white/[0.08]">
                  <p className="text-xs sm:text-sm text-[#F5F3EE] font-medium leading-relaxed">
                    A dedicated, distraction-free environment on Bulandshahr Road built to foster discipline and steady progress.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-semibold text-[#D4AF62]">
                About Royal Fitness Club
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EE] leading-tight mb-4 sm:mb-6">
              Your Goals. Your Journey. <br />
              <span className="text-[#D4AF62]">Your Gym.</span>
            </h2>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-[#B8B8B2] leading-relaxed mb-6 font-light">
              Fitness is built one session at a time. Royal Fitness Club is a place to focus on your goals, build consistency, and take meaningful steps towards a stronger, healthier lifestyle.
            </p>

            {/* Vision Statement */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#151715] border border-[#D4AF62]/25 mb-6 sm:mb-8">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D4AF62] block mb-1">
                Our Vision
              </span>
              <p className="text-xs sm:text-sm text-[#F5F3EE] leading-relaxed italic font-serif">
                "Our vision is to encourage a more active, confident, and fitness-conscious community in Sikandrabad."
              </p>
            </div>

            {/* Three Concise Principles */}
            <div className="space-y-3.5 sm:space-y-4 mb-6 sm:mb-8">
              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[#D4AF62] shrink-0 mt-0.5">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE] tracking-wide">
                    1. Train With Purpose
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B2] mt-0.5 font-light leading-relaxed">
                    Every repetition and workout should align with your personal well-being and physical health targets.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[#D4AF62] shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE] tracking-wide">
                    2. Progress Through Consistency
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B2] mt-0.5 font-light leading-relaxed">
                    Real, lasting change happens through showing up regularly rather than searching for overnight shortcuts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[#D4AF62] shrink-0 mt-0.5">
                  <Repeat className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE] tracking-wide">
                    3. Make Fitness a Habit
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B2] mt-0.5 font-light leading-relaxed">
                    Transform physical movement into an essential, energizing pillar of your everyday routine.
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Gold CTA */}
            <div>
              <button
                type="button"
                onClick={onStartJourneyClick}
                className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#D4AF62] hover:text-[#F0D28B] group transition-colors cursor-pointer py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] rounded"
              >
                <span>Start Your Fitness Journey</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
