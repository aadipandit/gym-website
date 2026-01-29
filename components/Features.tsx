
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">WHY PRIME GYM?</h2>
            <h3 className="font-impact text-5xl md:text-6xl text-white mb-8">BUILT FOR REAL RESULTS</h3>
            
            <div className="space-y-8">
              {FEATURES.map((feature, index) => (
                <div key={index} className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-2xl group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white text-xl font-bold mb-2 uppercase tracking-wide">{feature.title}</h4>
                    <p className="text-zinc-500 max-w-md">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img src="https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&q=80&w=400" className="rounded-2xl border border-zinc-800" alt="Training" />
                <img src="https://images.unsplash.com/photo-1574673402453-c33c4f697427?auto=format&fit=crop&q=80&w=400" className="rounded-2xl border border-zinc-800" alt="Dumbbells" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&q=80&w=400" className="rounded-2xl border border-zinc-800" alt="Cardio" />
                <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400" className="rounded-2xl border border-zinc-800" alt="Lifting" />
              </div>
            </div>
            {/* Owner Tag Overlay */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-lime-400 text-zinc-950 px-8 py-4 rounded-xl font-black text-center shadow-2xl rotate-3 border-4 border-zinc-950">
               <div className="text-xs uppercase tracking-widest opacity-80">Trusted Support</div>
               <div className="text-2xl uppercase">DIRECT OWNER CONTACT</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
