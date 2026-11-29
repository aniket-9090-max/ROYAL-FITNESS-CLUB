import React, { useState } from 'react';
import { Star, ExternalLink, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';
import { genuineGoogleReviews, gymConfig } from '../config/gymConfig';

// Authentic Google "G" logo SVG for review cards
const GoogleGIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Google">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

export const GoogleReviews: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? genuineGoogleReviews : genuineGoogleReviews.slice(0, 6);

  // Helper function to extract initials from reviewer name
  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-28 bg-[#080909] relative border-t border-white/[0.06] overflow-hidden scroll-mt-20">
      {/* Background ambient lighting */}
      <div 
        className="absolute bottom-10 right-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-[#D4AF62]/5 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/4 -left-20 w-72 sm:w-80 h-72 sm:h-80 bg-[#D4AF62]/5 rounded-full blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Subtitle */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-semibold text-[#D4AF62]">
              GOOGLE REVIEWS
            </span>
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EE] leading-tight mb-3 sm:mb-4">
            Real Words. <span className="gold-gradient-text">Real Results.</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#B8B8B2] leading-relaxed font-light max-w-2xl mx-auto mb-6">
            “See what members of Royal Fitness Club, Sikandrabad, have shared about their experience.”
          </p>

          {/* Overall Rating Clearly Displayed */}
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl sm:rounded-full bg-[#151715] border border-[#D4AF62]/30 shadow-lg max-w-full">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg sm:text-xl font-bold text-[#F5F3EE] font-mono tabular-nums">
                {gymConfig.rating}/5
              </span>
              <span className="text-[#D4AF62]/60">·</span>
              <span className="text-xs sm:text-sm font-medium text-[#F5F3EE]">
                {gymConfig.reviewCount} Google Reviews
              </span>
            </div>

            <div className="hidden sm:block w-[1px] h-4 bg-white/10" aria-hidden="true" />

            {/* Overall Rating Star Display */}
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
              <span className="text-[11px] text-[#B8B8B2] ml-1.5 font-light">
                (Overall Rating)
              </span>
            </div>
          </div>
        </div>

        {/* 13 Real Reviews Grid: Responsive 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {displayedReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl p-5 sm:p-7 bg-[#151715] border border-white/[0.08] hover:border-[#D4AF62]/50 hover:shadow-[0_8px_30px_rgba(212,175,98,0.12)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative"
            >
              <div>
                {/* Top Row: Reviewer Details & Google Logo in Top-Right Corner */}
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Circular Gold-Accented Avatar with Initials */}
                    <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-gradient-to-br from-[#202220] to-[#121312] border border-[#D4AF62]/40 flex items-center justify-center text-[#D4AF62] font-semibold text-xs font-mono tracking-wider shrink-0 shadow-sm group-hover:border-[#D4AF62] transition-colors">
                      {getInitials(review.author)}
                    </div>

                    {/* Reviewer Name & Age */}
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-[#F5F3EE] tracking-wide truncate group-hover:text-white transition-colors">
                        {review.author}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#B8B8B2]/80 mt-0.5">
                        <span>{review.age}</span>
                        {review.isNew && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider bg-[#D4AF62] text-[#080909]">
                            New
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Google Logo / Icon in Top-Right Corner */}
                  <div 
                    className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] shrink-0 flex items-center justify-center shadow-xs" 
                    title="Google Review"
                  >
                    <GoogleGIcon className="w-4 h-4" />
                  </div>
                </div>

                {/* Individual 5-Star Rating (Gold Stars) */}
                <div 
                  className="flex items-center gap-1 mb-3 sm:mb-4" 
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-[#D4AF62] text-[#D4AF62]"
                    />
                  ))}
                </div>

                {/* Original Review Text with Quotation Styling and word break protection */}
                <div className="space-y-2 mb-4 break-words">
                  <p className="text-sm sm:text-[15px] text-[#F5F3EE] leading-relaxed font-normal">
                    “{review.text}”
                  </p>

                  {review.subtext && (
                    <p className="text-xs sm:text-sm text-[#D4AF62]/90 leading-relaxed font-light italic border-l-2 border-[#D4AF62]/40 pl-3 py-0.5">
                      “{review.subtext}”
                    </p>
                  )}

                  {review.subtext2 && (
                    <p className="text-xs sm:text-sm text-[#B8B8B2] leading-relaxed font-light italic pl-3">
                      “{review.subtext2}”
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Card Footer: Clean Verification Metadata */}
              <div className="pt-3.5 mt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#B8B8B2]/70">
                <div className="inline-flex items-center gap-1.5 text-[#B8B8B2]/80">
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF62]" />
                  <span className="text-[11px] font-medium tracking-wide">Verified Google Member</span>
                </div>
                <span className="text-[11px] text-[#B8B8B2]/50 font-light">
                  Sikandrabad
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Review Controls: Functional Show More / Fewer and View All on Google */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-lg mx-auto">
          {/* Functional Show More / Fewer Button */}
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] bg-white/[0.04] border border-white/[0.12] hover:border-[#D4AF62]/60 hover:bg-white/[0.08] active:bg-white/[0.1] transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
          >
            <span>
              {showAll ? 'Show Fewer Reviews' : `Show More Reviews (${genuineGoogleReviews.length - 6} more)`}
            </span>
            {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {/* View All Reviews on Google Link */}
          <a
            href={gymConfig.googleMapsProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#080909] bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_4px_16px_rgba(212,175,98,0.25)] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
          >
            <span>View All Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
