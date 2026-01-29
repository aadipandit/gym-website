
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1920" 
          alt="Gym Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <h2 className="text-lime-400 font-bold uppercase tracking-[0.3em] mb-4 drop-shadow-lg text-sm md:text-base">
          BEST GYM IN LUDHIANA
        </h2>
        <h1 className="font-impact text-6xl md:text-8xl lg:text-9xl text-white mb-6 leading-none">
          TRANSFORM YOUR <br />
          <span className="text-red-600">BODY</span>
        </h1>
        <p className="max-w-2xl mx-auto text-zinc-300 text-lg md:text-xl mb-10 font-medium">
          The most professional and result-oriented gym in Ludhiana. 
          Expert guidance for Muscle Building, Fat Loss, and Professional Bodybuilding.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href={WHATSAPP_LINK} 
            className="group relative bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-full font-black text-lg transition-all animate-pulse-red w-full sm:w-auto overflow-hidden"
          >
            <span className="relative z-10 uppercase tracking-tighter flex items-center justify-center gap-2">
              Join Now on WhatsApp
            </span>
          </a>
          <a 
            href="#contact" 
            className="border-2 border-white hover:bg-white hover:text-zinc-950 text-white px-10 py-5 rounded-full font-black text-lg transition-all w-full sm:w-auto uppercase tracking-tighter"
          >
            Book a Gym Visit
          </a>
        </div>
      </div>

      {/* Stats Decor */}
      <div className="absolute bottom-10 left-0 right-0 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-end">
          <div className="flex space-x-12">
            <div>
              <div className="text-4xl font-impact text-lime-400">500+</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">Active Members</div>
            </div>
            <div>
              <div className="text-4xl font-impact text-lime-400">10+</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">Expert Trainers</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
             <div className="text-xs uppercase tracking-[0.5em] text-zinc-600 mb-2">Scroll Down</div>
             <div className="w-1 h-12 bg-zinc-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-red-600 animate-bounce"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
