
import React from 'react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER, GYM_LOCATION } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">JOIN THE TRIBE</h2>
            <h3 className="font-impact text-6xl text-white mb-8">START YOUR <br />JOURNEY TODAY</h3>
            <p className="text-zinc-400 text-lg mb-10">
              Stop making excuses. Every champion was once a beginner. Whether you have a question about membership or need advice on training, our doors are open.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-red-600 border border-zinc-800 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                </div>
                <div>
                  <div className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Call Us Directly</div>
                  <div className="text-white text-xl font-bold">{WHATSAPP_NUMBER}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-lime-400 border border-zinc-800 group-hover:bg-lime-400 group-hover:text-zinc-950 transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" /></svg>
                </div>
                <div>
                  <div className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Location</div>
                  <div className="text-white text-xl font-bold">{GYM_LOCATION}</div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-zinc-900 rounded-3xl border border-zinc-800">
               <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                 <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
                 INSTANT WHATSAPP ENQUIRY
               </h4>
               <p className="text-zinc-400 mb-6">Chat directly with the owner for membership, personal training, or a free trial request.</p>
               <a 
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 bg-lime-400 text-zinc-950 px-8 py-4 rounded-xl font-black uppercase tracking-tight hover:scale-105 transition-transform"
               >
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.383 1.44 5.212 1.441l.001.001c5.441 0 9.868-4.427 9.87-9.869 0-2.635-1.026-5.111-2.89-6.975s-4.337-2.891-6.971-2.891c-5.442 0-9.87 4.426-9.872 9.869-.001 1.889.536 3.728 1.554 5.292l-.991 3.621 3.71-.973zm11.734-6.853c-.307-.154-1.817-.897-2.097-1.002-.28-.103-.485-.155-.69.154-.205.308-.79 1.002-.97 1.208-.18.205-.359.231-.666.077-.307-.154-1.297-.478-2.47-1.526-.913-.815-1.53-1.822-1.709-2.13-.18-.308-.02-.475.134-.629.14-.139.307-.359.462-.54.154-.18.205-.308.307-.514.103-.205.051-.385-.026-.54-.077-.154-.69-1.667-.946-2.287-.25-.6-.521-.518-.716-.528l-.615-.011c-.205 0-.539.077-.821.385-.282.308-1.078 1.053-1.078 2.568 0 1.515 1.103 2.978 1.258 3.184.154.205 2.169 3.313 5.253 4.646.734.316 1.307.505 1.753.647.737.234 1.409.201 1.94.121.591-.089 1.817-.745 2.074-1.464.256-.718.256-1.334.179-1.464-.077-.13-.282-.205-.589-.359z"/></svg>
                 START CHAT NOW
               </a>
            </div>
          </div>

          <div className="h-full min-h-[500px] rounded-3xl overflow-hidden border border-zinc-800 grayscale hover:grayscale-0 transition-all duration-700">
             {/* Note: In a real app, you'd use a real Google Maps embed. This is a visual representation. */}
             <div className="w-full h-full bg-zinc-900 relative flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1524666041070-9d87656c25bb?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="Map" />
                <div className="relative z-10 text-center">
                   <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center animate-bounce">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                   </div>
                   <h5 className="text-2xl font-impact text-white uppercase mb-2">PRIME GYM LUDHIANA</h5>
                   <p className="text-zinc-400">Visit us in Punjab for a tour!</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
