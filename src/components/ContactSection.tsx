import React, { useState, useEffect } from 'react';
import { Phone, MapPin, MessageSquare, ExternalLink, CheckCircle2 } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.71-.64-3.01-1.3-4.97-4.33-5.12-4.53-.15-.2-1.22-1.63-1.22-3.11s.77-2.21 1.05-2.51c.28-.3.6-.38.8-.38.2 0 .4.01.57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
  </svg>
);

interface ContactSectionProps {
  selectedInterest?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedInterest }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interestedIn: selectedInterest || 'Monthly Membership — ₹700/month',
    preferredTime: 'Evening',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'ready'>('idle');
  const [readyWhatsAppUrl, setReadyWhatsAppUrl] = useState<string>('');

  // Sync selected interest from membership plan clicks
  useEffect(() => {
    if (selectedInterest) {
      if (selectedInterest.includes('Trial') || selectedInterest === 'trial') {
        setFormData(prev => ({ ...prev, interestedIn: '2 Days Free Trial' }));
      } else if (selectedInterest.includes('Monthly') || selectedInterest === 'monthly') {
        setFormData(prev => ({ ...prev, interestedIn: 'Monthly Membership — ₹700/month' }));
      } else if (selectedInterest.includes('Yearly') || selectedInterest === 'yearly') {
        setFormData(prev => ({ ...prev, interestedIn: 'Yearly Membership — ₹8,000/year' }));
      } else if (
        selectedInterest === 'Monthly Membership — ₹700/month' || 
        selectedInterest === 'Yearly Membership — ₹8,000/year' || 
        selectedInterest === '2 Days Free Trial' ||
        selectedInterest === 'General Enquiry'
      ) {
        setFormData(prev => ({ ...prev, interestedIn: selectedInterest }));
      } else {
        setFormData(prev => ({ ...prev, interestedIn: 'General Enquiry' }));
      }
    }
  }, [selectedInterest]);

  const validate = () => {
    const errors: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      errors.name = 'Full name is required';
    }
    if (!trimmedPhone) {
      errors.phone = 'Mobile number is required';
    } else if (!/^[0-9+\s()-]+$/.test(trimmedPhone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid mobile number';
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address';
    }
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const buildWhatsAppUrl = () => {
    const detailLines = [
      `- Name: ${formData.name.trim()}`,
      `- Phone Number: ${formData.phone.trim()}`,
      ...(formData.email.trim() ? [`- Email: ${formData.email.trim()}`] : []),
      `- Selected Membership Plan: ${formData.interestedIn}`,
      `- Preferred Visit Time: ${formData.preferredTime}`,
      `- Message: ${formData.message.trim() || 'No additional message'}`,
    ];

    const message = [
      'Hello Royal Fitness Club!',
      '',
      'I would like to enquire about your gym membership.',
      '',
      'Customer Details:',
      '',
      ...detailLines,
      '',
      'I am interested in joining Royal Fitness Club. Please contact me with further details.',
      '',
      'Thank you!',
    ].join('\n');

    return `https://wa.me/${gymConfig.whatsAppNumber}?text=${encodeURIComponent(message)}`;
  };

  // WhatsApp Enquiry Submission
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSubmissionStatus('idle');
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();
    setFormErrors({});
    setReadyWhatsAppUrl(whatsappUrl);
    setSubmissionStatus('ready');

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 bg-[#101211] relative border-t border-white/[0.06] overflow-hidden scroll-mt-20">
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/4 -left-20 w-80 h-80 bg-[#D4AF62]/5 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-5 bg-[#D4AF62]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-semibold text-[#D4AF62]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EE] leading-tight mb-4 sm:mb-5">
            Let's Get You <span className="gold-gradient-text">Started.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B2] leading-relaxed font-light">
            Have questions about memberships, free trials, or gym facilities? Send an enquiry and connect directly with Royal Fitness Club.
          </p>
        </div>

        {/* Two-Column Grid: Contact Information & Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Direct Contact Details & Non-clickable Address */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 w-full">
            
            {/* Address Card (Plain Non-Clickable Address with View Profile Button) */}
            <div className="p-5 sm:p-7 rounded-2xl bg-[#151715] border border-white/[0.08] shadow-lg">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-white/[0.04] border border-[#D4AF62]/20 text-[#D4AF62] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D4AF62] block mb-1.5 sm:mb-2">
                    Club Location
                  </span>
                  
                  {/* Plain text address without clickable link */}
                  <div className="text-sm sm:text-base text-[#F5F3EE] font-medium leading-relaxed select-text mb-4">
                    <p className="font-semibold text-white">Royal Fitness Club</p>
                    <p className="text-[#B8B8B2] font-normal mt-0.5 text-xs sm:text-sm">{gymConfig.address}</p>
                  </div>
                  
                  {/* View Profile Button */}
                  <div className="pt-1">
                    <a
                      href={gymConfig.googleMapsProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#080909] bg-[#D4AF62] hover:bg-[#F0D28B] py-2.5 px-4 rounded-lg transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone Call Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#151715] border border-white/[0.08] hover:border-[#D4AF62]/40 transition-colors shadow-md">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-white/[0.04] border border-[#D4AF62]/20 text-[#D4AF62] shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D4AF62] block mb-1">
                    Call Club Desk
                  </span>
                  <a
                    href={`tel:${gymConfig.phoneTel}`}
                    className="text-base sm:text-lg font-mono font-bold text-[#F5F3EE] hover:text-[#D4AF62] transition-colors block mb-1 break-all"
                  >
                    {gymConfig.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#B8B8B2] font-light">
                    Direct phone line for quick enquiries and visiting questions.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#151715] border border-[#25D366]/30 hover:border-[#25D366] transition-colors shadow-md">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] shrink-0">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#25D366] block mb-1">
                    WhatsApp Chat
                  </span>
                  <p className="text-xs text-[#B8B8B2] font-light mb-3">
                    Chat directly with Royal Fitness Club on WhatsApp.
                  </p>
                  <a
                    href={gymConfig.whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-black bg-[#25D366] hover:bg-[#20ba5a] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                  >
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7 w-full">
            <div 
              id="membership-enquiry-form"
              className="scroll-mt-20 sm:scroll-mt-24 p-5 sm:p-8 lg:p-10 rounded-2xl bg-[#151715] border border-white/[0.08] shadow-2xl relative w-full"
            >
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EE] mb-2">
                Send Membership Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#B8B8B2] mb-6 font-light">
                Fill in your details below to enquire about membership plans, free trials, or workouts.
              </p>

              {/* Inline Notification Banner */}
              {submissionStatus === 'ready' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-[#25D366]/40 text-emerald-200 text-sm flex items-start gap-3 animate-fade-in-up"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="text-emerald-100 leading-relaxed font-normal text-xs sm:text-sm">
                      Your enquiry is ready! Please tap the Send button in WhatsApp to send your enquiry to Royal Fitness Club.
                    </p>
                    {readyWhatsAppUrl && (
                      <a
                        href={readyWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#25D366] hover:text-[#3ee37b] transition-colors underline underline-offset-4"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Open WhatsApp</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* WhatsApp Enquiry Form */}
              <form 
                onSubmit={handleFormSubmit}
                className="space-y-5 sm:space-y-6 w-full"
                noValidate
              >
                {/* Full Name */}
                <div className="w-full">
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                    Full Name <span className="text-[#D4AF62]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className={`min-h-[48px] w-full px-4 py-3 rounded-lg bg-[#080909] border text-[#F5F3EE] placeholder-[#B8B8B2]/40 text-sm focus:outline-none transition-colors ${
                      formErrors.name 
                        ? 'border-red-500/80 focus:border-red-500' 
                        : 'border-white/[0.1] focus:border-[#D4AF62]'
                    }`}
                  />
                  {formErrors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{formErrors.name}</p>
                  )}
                </div>

                {/* Mobile Number & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full">
                  <div className="w-full">
                    <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                      Mobile Number <span className="text-[#D4AF62]">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 097206 51869"
                      required
                      className={`min-h-[48px] w-full px-4 py-3 rounded-lg bg-[#080909] border text-[#F5F3EE] placeholder-[#B8B8B2]/40 text-sm font-mono focus:outline-none transition-colors ${
                        formErrors.phone 
                          ? 'border-red-500/80 focus:border-red-500' 
                          : 'border-white/[0.1] focus:border-[#D4AF62]'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">{formErrors.phone}</p>
                    )}
                  </div>

                  <div className="w-full">
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                      Email Address <span className="text-[#B8B8B2] font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`min-h-[48px] w-full px-4 py-3 rounded-lg bg-[#080909] border text-[#F5F3EE] placeholder-[#B8B8B2]/40 text-sm focus:outline-none transition-colors ${
                        formErrors.email 
                          ? 'border-red-500/80 focus:border-red-500' 
                          : 'border-white/[0.1] focus:border-[#D4AF62]'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="mt-1.5 text-xs text-red-400">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Membership Interest & Preferred Visit Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full">
                  <div className="w-full">
                    <label htmlFor="interestedIn" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                      Membership Interest <span className="text-[#D4AF62]">*</span>
                    </label>
                    <select
                      id="interestedIn"
                      name="interestedIn"
                      value={formData.interestedIn}
                      onChange={handleChange}
                      required
                      className="min-h-[48px] w-full px-4 py-3 rounded-lg bg-[#080909] border border-white/[0.1] text-[#F5F3EE] text-sm focus:outline-none focus:border-[#D4AF62] transition-colors"
                    >
                      <option value="Monthly Membership — ₹700/month">
                        Monthly Membership — ₹700/month
                      </option>
                      <option value="Yearly Membership — ₹8,000/year">
                        Yearly Membership — ₹8,000/year
                      </option>
                      <option value="2 Days Free Trial">
                        2 Days Free Trial
                      </option>
                      <option value="General Enquiry">
                        General Enquiry
                      </option>
                    </select>
                  </div>

                  <div className="w-full">
                    <label htmlFor="preferredTime" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                      Preferred Visit Time
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="min-h-[48px] w-full px-4 py-3 rounded-lg bg-[#080909] border border-white/[0.1] text-[#F5F3EE] text-sm focus:outline-none focus:border-[#D4AF62] transition-colors"
                    >
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Message (Optional) */}
                <div className="w-full">
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE] mb-1.5 sm:mb-2">
                    Message <span className="text-[#B8B8B2] font-normal lowercase">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your fitness targets, schedule, or questions..."
                    className="w-full px-4 py-3 rounded-lg bg-[#080909] border border-white/[0.1] text-[#F5F3EE] placeholder-[#B8B8B2]/40 text-sm focus:outline-none focus:border-[#D4AF62] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button with WhatsApp Icon and Touch-Friendly Height */}
                <button
                  type="submit"
                  className="min-h-[50px] w-full py-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#080909] bg-gradient-to-r from-[#F0D28B] via-[#D4AF62] to-[#A88438] hover:brightness-110 active:scale-[0.99] rounded-lg transition-all shadow-[0_4px_20px_rgba(212,175,98,0.3)] flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF62]"
                >
                  <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
