import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Maximize2, ShieldCheck, ChevronRight } from 'lucide-react';
import { AMENITIES } from '../data/gymData';
import { Amenity } from '../types';

export const Amenities: React.FC = () => {
  const [selectedAmenity, setSelectedAmenity] = useState<Amenity | null>(null);

  return (
    <section id="amenities" className="py-24 bg-neutral-900/30 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <span>25,000 SQ FT ATHLETIC CLUB</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            WORLD-CLASS <span className="text-amber-400">EQUIPMENT & AMENITIES</span>
          </h2>
          <p className="text-neutral-400 text-base">
            Every square foot is engineered for peak human performance, hygienic luxury, and restorative recovery.
          </p>
        </div>

        {/* Amenities Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              onClick={() => setSelectedAmenity(amenity)}
              className="group bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-400/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:shadow-amber-400/5 cursor-pointer"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={amenity.image}
                  alt={amenity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-neutral-950/90 backdrop-blur-md border border-neutral-700 text-amber-400 text-[10px] font-bold uppercase tracking-wider rounded-lg">
                    {amenity.category}
                  </span>
                </div>
                <div className="absolute bottom-3 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-950/80 p-2 rounded-lg text-amber-400">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors uppercase">
                    {amenity.title}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-neutral-800">
                  {amenity.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-neutral-300 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Amenity Modal */}
      {selectedAmenity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedAmenity(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 cursor-pointer"
            >
              ✕
            </button>

            <div>
              <span className="px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase rounded-lg">
                {selectedAmenity.category}
              </span>
              <h3 className="text-2xl font-display font-black text-white uppercase mt-2">
                {selectedAmenity.title}
              </h3>
            </div>

            <div className="h-72 rounded-xl overflow-hidden">
              <img
                src={selectedAmenity.image}
                alt={selectedAmenity.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed">
              {selectedAmenity.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Equipment & Specs Included
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                {selectedAmenity.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-neutral-200 bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                    <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedAmenity(null)}
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase rounded-lg cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
