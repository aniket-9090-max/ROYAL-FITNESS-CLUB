import React from 'react';
import { MessageSquare } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside 
      aria-label="Chat with us on WhatsApp" 
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40"
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
      }}
    >
      <a
        href={gymConfig.whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[48px] min-w-[48px] flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold rounded-full shadow-[0_6px_24px_rgba(37,211,102,0.45)] transition-all transform hover:scale-105 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
        aria-label="Chat on WhatsApp with Royal Fitness Club at 097206 51869"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="text-xs font-bold tracking-wider uppercase hidden sm:inline">WhatsApp</span>
      </a>
    </aside>
  );
};
