import React, { useState } from 'react';
import { Dumbbell, Flame, Swords, HeartPulse, Zap, Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';
import { Program } from '../types';

interface ProgramsProps {
  onBookClassForProgram: (programTitle: string) => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onBookClassForProgram }) => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell':
        return <Dumbbell className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Swords':
        return <Swords className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="programs" className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <span>TRAINING DISCIPLINES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            PROGRAMS ENGINEERED FOR <span className="text-amber-400">MAXIMUM RESULTS</span>
          </h2>
          <p className="text-neutral-400 text-base">
            From raw barbell strength and high-octane conditioning to technical striking and restorative recovery, our specialized training zones are equipped for every athletic pursuit.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              className="group bg-neutral-900/70 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-400/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:shadow-amber-400/5"
            >
              {/* Program Image & Top Badges */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-neutral-950/90 backdrop-blur-md border border-neutral-700 text-amber-400 text-[11px] font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 shadow-md">
                    {getIcon(program.iconName)}
                    {program.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs text-amber-300 font-semibold tracking-wide block">
                    Target: {program.targetFocus}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-amber-400 transition-colors uppercase">
                    {program.title}
                  </h3>
                  <p className="text-xs font-medium text-neutral-400 mt-1 mb-3">
                    {program.subtitle}
                  </p>
                  <p className="text-sm text-neutral-300 line-clamp-3 leading-relaxed">
                    {program.description}
                  </p>
                </div>

                {/* Key Bullet Highlights */}
                <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                  {program.highlights.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="text-xs font-bold text-neutral-300 hover:text-white uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                  >
                    Full Details
                  </button>
                  <button
                    onClick={() => {
                      const sched = document.getElementById('schedule');
                      if (sched) sched.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 bg-neutral-800 hover:bg-amber-400 hover:text-neutral-950 text-neutral-200 text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Schedule</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-3">
              <span className="px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase rounded-lg">
                {selectedProgram.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase">
                {selectedProgram.title}
              </h3>
              <p className="text-amber-400 text-sm font-medium">
                {selectedProgram.subtitle}
              </p>
            </div>

            <div className="h-64 rounded-xl overflow-hidden">
              <img
                src={selectedProgram.image}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-neutral-300 text-sm leading-relaxed">
                {selectedProgram.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                <div>
                  <span className="text-xs text-neutral-400 uppercase tracking-wider block">Intensity Rating</span>
                  <span className="text-sm font-bold text-white">{selectedProgram.intensity}</span>
                </div>
                <div>
                  <span className="text-xs text-neutral-400 uppercase tracking-wider block">Frequency</span>
                  <span className="text-sm font-bold text-white">{selectedProgram.scheduleFrequency}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Program Equipment & Amenities
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {selectedProgram.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-neutral-200">
                      <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-800">
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold uppercase rounded-lg"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedProgram(null);
                  const sched = document.getElementById('schedule');
                  if (sched) sched.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-black uppercase tracking-wider rounded-lg shadow-lg shadow-amber-400/20"
              >
                Check Available Classes
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
