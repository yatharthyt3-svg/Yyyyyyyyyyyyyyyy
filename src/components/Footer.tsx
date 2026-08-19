import React, { useState } from 'react';
import { Dumbbell, ArrowRight, Check, MapPin, Phone, Mail, Instagram, Youtube, Twitter, Shield } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface FooterProps {
  onOpenFreePass: () => void;
  onOpenMembership: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFreePass, onOpenMembership }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 pt-20 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          {/* Col 1: Brand & Manifesto */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center text-neutral-950 font-black">
                <Dumbbell className="w-6 h-6 transform -rotate-45" />
              </div>
              <span className="text-2xl font-display font-black tracking-wider text-white">
                APEX <span className="text-amber-400">GYM</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Forging human strength, resilience, and endurance through world-class Olympic lifting, high-intensity conditioning, and contrast recovery hydrotherapy.
            </p>

            <div className="space-y-2 text-xs text-neutral-300">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                {GYM_INFO.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                {GYM_INFO.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                {GYM_INFO.email}
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#programs" className="hover:text-amber-400 transition-colors">
                  Olympic Strength
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-amber-400 transition-colors">
                  Apex MetCon HIIT
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-amber-400 transition-colors">
                  Boxing Arena
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-amber-400 transition-colors">
                  Infrared Yoga
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-amber-400 transition-colors">
                  Cold Plunge & Sauna
                </a>
              </li>
              <li>
                <a href="#calculators" className="hover:text-amber-400 transition-colors">
                  Fitness Calculators
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Memberships & Passes */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Memberships
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onOpenMembership()}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Essential Iron ($39/mo)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenMembership()}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  All-Access Pro ($69/mo)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenMembership()}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Apex Elite VIP ($129/mo)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenFreePass}
                  className="text-amber-400 font-bold hover:underline cursor-pointer text-left"
                >
                  Claim Free 1-Day Pass
                </button>
              </li>
              <li>
                <a href="#trainers" className="hover:text-amber-400 transition-colors">
                  Personal Training
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Guide */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Free Weekly Workout & Meal Protocol
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe to receive weekly progressive lifting templates, high-protein recipes, and recovery protocols straight from our head coaches.
            </p>

            {newsletterSubscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Check className="w-4 h-4" />
                <span>You're on the list! Check your inbox for the 4-week split.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase rounded-xl transition-colors cursor-pointer flex-shrink-0"
                  >
                    Join
                  </button>
                </div>
                <span className="text-[10px] text-neutral-500 block">
                  Zero spam. Unsubscribe anytime.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Apex Athletics & Gym LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Guest Waiver</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
