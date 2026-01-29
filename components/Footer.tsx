
import React from 'react';
import { NAV_LINKS, WHATSAPP_NUMBER, GYM_LOCATION } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="flex items-center space-x-2 mb-6">
              <span className="font-impact text-3xl text-white tracking-tighter">
                PRIME <span className="text-red-600">GYM</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm mb-6">
              Ludhiana's most energetic fitness sanctuary. Dedicated to helping you transform your body and mind with professional guidance.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-zinc-500 hover:text-red-500 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4">
              <li className="text-zinc-500 text-sm">Strength Training</li>
              <li className="text-zinc-500 text-sm">Fat Loss</li>
              <li className="text-zinc-500 text-sm">Muscle Building</li>
              <li className="text-zinc-500 text-sm">Personal Training</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Connect</h4>
            <ul className="space-y-4">
              <li className="text-zinc-500 text-sm flex items-center gap-2">
                📞 {WHATSAPP_NUMBER}
              </li>
              <li className="text-zinc-500 text-sm flex items-center gap-2">
                📍 {GYM_LOCATION}
              </li>
              <li className="flex gap-4 pt-4">
                {/* Social Placeholders */}
                <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-colors">f</div>
                <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-colors">ig</div>
                <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-colors">wa</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 font-medium">
          <p>© 2024 Prime Gym Ludhiana. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Built for champions by Prime Gym Team.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
