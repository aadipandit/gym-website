
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[99] bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.383 1.44 5.212 1.441l.001.001c5.441 0 9.868-4.427 9.87-9.869 0-2.635-1.026-5.111-2.89-6.975s-4.337-2.891-6.971-2.891c-5.442 0-9.87 4.426-9.872 9.869-.001 1.889.536 3.728 1.554 5.292l-.991 3.621 3.71-.973zm11.734-6.853c-.307-.154-1.817-.897-2.097-1.002-.28-.103-.485-.155-.69.154-.205.308-.79 1.002-.97 1.208-.18.205-.359.231-.666.077-.307-.154-1.297-.478-2.47-1.526-.913-.815-1.53-1.822-1.709-2.13-.18-.308-.02-.475.134-.629.14-.139.307-.359.462-.54.154-.18.205-.308.307-.514.103-.205.051-.385-.026-.54-.077-.154-.69-1.667-.946-2.287-.25-.6-.521-.518-.716-.528l-.615-.011c-.205 0-.539.077-.821.385-.282.308-1.078 1.053-1.078 2.568 0 1.515 1.103 2.978 1.258 3.184.154.205 2.169 3.313 5.253 4.646.734.316 1.307.505 1.753.647.737.234 1.409.201 1.94.121.591-.089 1.817-.745 2.074-1.464.256-.718.256-1.334.179-1.464-.077-.13-.282-.205-.589-.359z"/></svg>
      <div className="absolute right-full mr-4 bg-white text-zinc-950 px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
        Chat with us!
      </div>
    </a>
  );
};

export default FloatingWhatsApp;
