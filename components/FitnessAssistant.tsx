
import React, { useState } from 'react';
import { getQuickFitnessTip } from '../geminiService';
import { WHATSAPP_LINK } from '../constants';

const FitnessAssistant: React.FC = () => {
  const [goal, setGoal] = useState('Build Muscle');
  const [tip, setTip] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetTip = async () => {
    setLoading(true);
    const result = await getQuickFitnessTip(goal);
    setTip(result);
    setLoading(false);
  };

  return (
    <section className="py-20 bg-zinc-900 border-y border-zinc-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">PRIME AI ASSISTANT</h2>
        <h3 className="font-impact text-4xl md:text-5xl text-white mb-8">WHAT IS YOUR FITNESS GOAL?</h3>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {['Build Muscle', 'Lose Weight', 'Improve Stamina', 'Powerlifting'].map((g) => (
            <button
              key={g}
              onClick={() => { setGoal(g); setTip(null); }}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                goal === g ? 'bg-lime-400 text-zinc-950' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          {tip ? (
            <div className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 animate-fade-in">
              <p className="text-xl text-zinc-200 italic mb-6">"{tip}"</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setTip(null)}
                  className="text-zinc-500 hover:text-white font-bold"
                >
                  Try Another Goal
                </button>
                <a 
                  href={WHATSAPP_LINK} 
                  className="bg-lime-400 text-zinc-950 px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  Get Full Plan on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <button
              onClick={handleGetTip}
              disabled={loading}
              className="bg-red-600 text-white px-12 py-4 rounded-full font-black text-xl hover:bg-red-700 transition-all disabled:opacity-50"
            >
              {loading ? 'GENERATING...' : 'GENERATE MOTIVATION'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default FitnessAssistant;
