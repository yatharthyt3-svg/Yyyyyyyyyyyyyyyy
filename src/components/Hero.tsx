import React from 'react';
import { ArrowRight, Flame, ShieldCheck, Dumbbell, Zap, Play, CheckCircle2, Sparkles, MapPin, Award } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeroProps {
  onOpenFreePass: () => void;
  onOpenMembership: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFreePass, onOpenMembership, onSelectCategory }) => {
  const quickCategories = [
    { label: 'Olympic Strength', icon: Dumbbell, cat: 'Strength' },
    { label: 'MetCon HIIT', icon: Flame, cat: 'HIIT' },
    { label: 'Boxing Arena', icon: Zap, cat: 'Boxing' },
    { label: 'Infrared Yoga', icon: Sparkles, cat: 'Yoga & Mobility' },
  ];

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden border-b border-neutral-800">
      {/* Background Graphic & Dark Athletic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
          alt="Apex Gym Strength Floor"
          className="w-full h-full object-cover object-center opacity-25 scale-105 filter saturate-150 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/15 via-transparent to-transparent" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-7">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-amber-400/30 text-amber-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-4 inline-block" />
              <span>FACILITY OPEN NOW • 24/7 KEYCARD ACCESS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-white uppercase leading-[0.95]">
              UNLEASH YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 drop-shadow-sm">
                FULL POTENTIAL
              </span> <br />
              AT APEX GYM
            </h1>

            {/* Sub-description */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed font-normal">
              25,000 sq ft of Olympic Eleiko lifting platforms, pulse-pounding HIIT & boxing studios, 
              contrast recovery cold plunges & saunas, and 18 elite certified strength coaches.
            </p>

            {/* Trust points */}
            <div className="flex flex-wrap gap-y-2 gap-x-5 text-xs text-neutral-300 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" /> No Lock-in Contracts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" /> Free 1-Day Trial Pass
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" /> 65+ Classes Weekly
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" /> 2 Hours Free Parking
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-free-pass-cta"
                onClick={onOpenFreePass}
                className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-black text-lg tracking-wider uppercase rounded-xl shadow-xl shadow-amber-400/25 hover:shadow-amber-400/40 transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Claim Free 1-Day Pass</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-explore-memberships"
                onClick={onOpenMembership}
                className="px-8 py-4 bg-neutral-900/90 hover:bg-neutral-800 text-neutral-100 border border-neutral-700 hover:border-neutral-500 font-display font-bold text-lg tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Memberships</span>
              </button>
            </div>

            {/* Quick Filter Navigation Cards */}
            <div className="pt-6">
              <p className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-3">
                Explore Core Disciplines:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickCategories.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        onSelectCategory(item.cat);
                        const scheduleElem = document.getElementById('schedule');
                        if (scheduleElem) {
                          scheduleElem.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="p-3 bg-neutral-900/80 hover:bg-neutral-800/90 border border-neutral-800 hover:border-amber-400/50 rounded-xl text-left transition-all group cursor-pointer"
                    >
                      <Icon className="w-5 h-5 text-amber-400 mb-1.5 group-hover:scale-110 transition-transform" />
                      <span className="block text-xs font-bold text-neutral-200 group-hover:text-amber-400">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Floating Showcase / Feature Card */}
          <div className="lg:col-span-4">
            <div className="relative bg-gradient-to-b from-neutral-900/90 to-neutral-950/95 border border-neutral-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
              {/* Highlight Badge */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-200">
                    Voted #1 Athletic Club
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/10 text-amber-400 border border-amber-400/30">
                  2025 Metro Award
                </span>
              </div>

              {/* Quick Feature Stats */}
              <div className="grid grid-cols-2 gap-4">
                {GYM_INFO.stats.map((stat, idx) => (
                  <div key={idx} className="bg-neutral-950/80 border border-neutral-800/60 p-3.5 rounded-xl">
                    <span className="block text-xl sm:text-2xl font-display font-black text-amber-400">
                      {stat.value}
                    </span>
                    <span className="block text-xs text-neutral-400 mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Today's Featured Live Class Preview */}
              <div className="bg-neutral-950/90 border border-neutral-800 p-4 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-400 font-bold uppercase tracking-wider">
                    Next Up On The Floor
                  </span>
                  <span className="text-neutral-400">06:00 PM • Studio A</span>
                </div>
                <p className="text-sm font-bold text-white">
                  Apex MetCon: Shred & Conditioning
                </p>
                <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                  <span>Coach Marcus Vance</span>
                  <span className="text-amber-400 font-semibold">4 spots remaining</span>
                </div>
              </div>

              {/* Location Mini Banner */}
              <div className="flex items-start gap-3 text-xs text-neutral-400 bg-neutral-900/40 p-3 rounded-lg border border-neutral-800/40">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-neutral-200 font-semibold block">{GYM_INFO.address}</span>
                  <span>Validated parking & 24/7 keycard entry</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
