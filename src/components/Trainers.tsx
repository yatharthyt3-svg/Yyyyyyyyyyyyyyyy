import React from 'react';
import { Star, Award, ShieldCheck, ArrowRight, MessageSquareQuote, Check } from 'lucide-react';
import { TRAINERS } from '../data/gymData';
import { Trainer } from '../types';

interface TrainersProps {
  onBookTrainer: (trainer: Trainer) => void;
}

export const Trainers: React.FC<TrainersProps> = ({ onBookTrainer }) => {
  return (
    <section id="trainers" className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>ELITE ATHLETIC COACHES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            LEARN FROM <span className="text-amber-400">CERTIFIED MASTER TRAINERS</span>
          </h2>
          <p className="text-neutral-400 text-base">
            Our team holds the world's most rigorous strength and conditioning credentials (CSCS, USAW, EXOS, Precision Nutrition). Book a 1-on-1 consultation or join their daily group clinics.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-400/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:shadow-amber-400/5 group"
            >
              {/* Image & Experience Badge */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={trainer.photo}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent" />
                <div className="absolute top-3 left-3 bg-neutral-950/90 backdrop-blur-md border border-neutral-700 px-2.5 py-1 rounded-lg text-amber-400 text-[11px] font-bold">
                  {trainer.experienceYears} Yrs Experience
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-1 bg-neutral-950/80 px-2 py-0.5 rounded backdrop-blur-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{trainer.rating}</span>
                    <span className="text-neutral-400">({trainer.reviewCount})</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-display font-bold text-white uppercase group-hover:text-amber-400 transition-colors">
                    {trainer.name}
                  </h3>
                  <span className="text-xs font-semibold text-amber-400 block mt-0.5">
                    {trainer.role}
                  </span>
                  <p className="text-xs text-neutral-300 mt-2.5 line-clamp-3 leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>

                {/* Specialties */}
                <div className="space-y-2 pt-2 border-t border-neutral-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                    Specializations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {trainer.specialties.slice(0, 3).map((spec, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-neutral-950 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800 font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Motto */}
                <div className="bg-neutral-950/60 p-3 rounded-xl border border-neutral-800/60 text-neutral-400 text-[11px] italic flex items-start gap-1.5">
                  <MessageSquareQuote className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>"{trainer.motto}"</span>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => onBookTrainer(trainer)}
                  className="w-full py-2.5 bg-neutral-800 hover:bg-amber-400 hover:text-neutral-950 text-neutral-200 text-xs font-display font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
