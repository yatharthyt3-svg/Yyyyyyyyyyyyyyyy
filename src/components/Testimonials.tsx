import React from 'react';
import { Star, MessageSquareQuote, Trophy, Heart, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/gymData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5" />
            <span>MEMBER MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            REAL ATHLETES. <span className="text-amber-400">UNSTOPPABLE RESULTS</span>
          </h2>
          <p className="text-neutral-400 text-base">
            From powerlifters setting lifetime PRs to marathoners building durability and corporate leaders de-stressing.
          </p>

          {/* Social Proof Stats */}
          <div className="inline-flex items-center gap-3 bg-neutral-900 px-4 py-2 rounded-full border border-neutral-800 text-xs text-neutral-300">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-white">4.9 / 5.0</span>
            <span className="text-neutral-500">•</span>
            <span>Over 1,200+ Verified Member Reviews</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-400/40 rounded-2xl p-7 flex flex-col justify-between space-y-6 shadow-xl transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <MessageSquareQuote className="w-6 h-6 text-neutral-700 group-hover:text-amber-400 transition-colors" />
                </div>

                <p className="text-sm text-neutral-200 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-800">
                {/* Highlight Badge */}
                <div className="bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
                  <Trophy className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-amber-400 truncate">
                    {testimonial.achievement}
                  </span>
                </div>

                {/* Author Details */}
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-amber-400/50"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {testimonial.name}
                    </h4>
                    <span className="text-xs text-neutral-400 block">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
