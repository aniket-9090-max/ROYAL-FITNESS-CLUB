import React from 'react';
import { membershipPlans } from '../config/gymConfig';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface MembershipsProps {
  onSelectMembership: (planDropdownValue: string) => void;
}

export const Memberships: React.FC<MembershipsProps> = ({ onSelectMembership }) => {
  return (
    <section id="memberships" className="py-16 sm:py-20 lg:py-28 bg-[#101211] relative border-t border-white/[0.06] overflow-hidden scroll-mt-20">
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[700px] h-[250px] sm:h-[350px] bg-[#D4AF62]/5 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-semibold text-[#D4AF62]">
              MEMBERSHIPS
            </span>
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EE] leading-tight mb-4 sm:mb-5">
            Choose Your Plan. <span className="gold-gradient-text">Start Your Journey.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B2] leading-relaxed font-light max-w-2xl mx-auto">
            Find the membership that fits your routine and take the first step towards your fitness goals.
          </p>
        </div>

        {/* Exactly Three Plans Grid: 3 columns on lg / 1 column on mobile & tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {membershipPlans.map((plan) => {
            const isFeatured = plan.featured;
            const isTrial = plan.isTrial;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                  isFeatured
                    ? 'bg-[#151715] border-2 border-[#D4AF62]/75 shadow-[0_12px_40px_rgba(212,175,98,0.18)]'
                    : isTrial
                    ? 'bg-[#151715] border border-[#D4AF62]/40 hover:border-[#D4AF62]/80 shadow-lg'
                    : 'bg-[#151715] border border-white/[0.08] hover:border-[#D4AF62]/40 shadow-lg'
                }`}
              >
                {/* Highlight Badge for Yearly or Trial */}
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F0D28B] to-[#D4AF62] text-[#080909] text-[10px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                    Annual Commitment
                  </div>
                )}
                {isTrial && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#1A1C1A] border border-[#D4AF62]/60 text-[#D4AF62] text-[10px] font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1 shadow-md whitespace-nowrap">
                    <Sparkles className="w-3 h-3 text-[#D4AF62]" />
                    <span>Free Trial Pass</span>
                  </div>
                )}

                <div>
                  {/* Category Eyebrow */}
                  <div className="mb-2.5 pt-1">
                    <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#D4AF62]">
                      {isTrial ? "Trial Pass" : "Membership Plan"}
                    </span>
                  </div>

                  {/* Plan Name */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EE] mb-3 sm:mb-4">
                    {plan.name}
                  </h3>

                  {/* Price Block */}
                  <div className="flex items-baseline gap-2 mb-5 sm:mb-6 pb-5 sm:pb-6 border-b border-white/[0.08]">
                    <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F3EE] font-mono tabular-nums tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs sm:text-sm text-[#B8B8B2] font-light">
                      {plan.cadence}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#B8B8B2] leading-relaxed mb-6 sm:mb-8 font-light min-h-[44px]">
                    {plan.description}
                  </p>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectMembership(plan.dropdownValue)}
                    className={`min-h-[48px] w-full py-3.5 px-5 rounded-lg text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62] ${
                      isFeatured
                        ? 'bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] text-[#080909] hover:brightness-110 active:scale-[0.98] shadow-[0_4px_16px_rgba(212,175,98,0.3)]'
                        : isTrial
                        ? 'bg-[#D4AF62]/15 text-[#F0D28B] border border-[#D4AF62]/60 hover:bg-[#D4AF62]/25 hover:border-[#D4AF62] active:scale-[0.98]'
                        : 'bg-white/[0.06] text-[#F5F3EE] border border-white/[0.12] hover:border-[#D4AF62]/60 hover:bg-white/[0.1] active:scale-[0.98]'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
