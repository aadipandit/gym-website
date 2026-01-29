
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-600/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-lime-400/10 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800" 
              alt="Hardcore Training"
              className="rounded-3xl border-2 border-zinc-800 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl relative z-10"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">WHO WE ARE</h2>
            <h3 className="font-impact text-5xl md:text-6xl text-white mb-6 leading-tight">
              LUDHIANA'S PREMIER <br /> FITNESS HUB
            </h3>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Prime Gym is more than just a place to lift weights. We are a professional fitness center in Ludhiana dedicated to results, discipline, and personal attention. 
              Whether you are a beginner looking to lose weight or a bodybuilder prepping for a competition, we provide the environment you need to succeed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0 text-red-500">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Result Oriented</h4>
                  <p className="text-zinc-500 text-sm">We focus on tracking your progress and ensuring you hit your goals.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0 text-lime-400">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Expert Support</h4>
                  <p className="text-zinc-500 text-sm">Get guidance directly from the owner and certified trainers.</p>
                </div>
              </div>
            </div>
            <a href="#features" className="text-white font-bold flex items-center gap-2 hover:gap-4 transition-all group">
              LEARN MORE ABOUT OUR PHILOSOPHY 
              <span className="text-red-600 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
