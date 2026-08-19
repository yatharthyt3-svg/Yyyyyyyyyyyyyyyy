import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, ChevronDown, HelpCircle, Car, Shield, Navigation } from 'lucide-react';
import { GYM_INFO, FAQS } from '../data/gymData';

export const LocationAndFaq: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="location" className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>CLUB ACCESS & FAQS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            FIND US & <span className="text-amber-400">GET ANSWERS</span>
          </h2>
          <p className="text-neutral-400 text-base">
            Conveniently located with dedicated underground parking, seamless transit access, and round-the-clock entry for members.
          </p>
        </div>

        {/* Top Grid: Location + Hours */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          {/* Location & Map Graphic Card */}
          <div className="lg:col-span-7 bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-display font-bold text-white uppercase">
                  Flagship Facility
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20">
                  25,000 SQ FT
                </span>
              </div>

              {/* Visual Map Simulator */}
              <div className="relative h-64 rounded-2xl overflow-hidden border border-neutral-800 group">
                <img
                  src="https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=1200&q=80"
                  alt="City map area"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 filter contrast-125"
                />
                <div className="absolute inset-0 bg-neutral-950/40" />

                {/* Animated Map Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="px-3 py-1.5 bg-neutral-950/95 border border-amber-400 text-amber-400 text-xs font-display font-black tracking-wider uppercase rounded-xl shadow-2xl mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    <span>APEX ATHLETICS</span>
                  </div>
                  <MapPin className="w-8 h-8 text-amber-400 fill-amber-400 drop-shadow-2xl animate-bounce" />
                </div>

                <div className="absolute bottom-3 left-3 bg-neutral-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-neutral-800 text-[11px] text-neutral-300">
                  Metro Red Line: 2 min walk from Central Station
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Address
                  </span>
                  <p className="text-xs text-white font-semibold">
                    {GYM_INFO.address}
                  </p>
                  <p className="text-[11px] text-neutral-400">Subterranean Entrance B</p>
                </div>

                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5" /> Member Parking
                  </span>
                  <p className="text-xs text-white font-semibold">
                    2 Hours Free Validated
                  </p>
                  <p className="text-[11px] text-neutral-400">120 underground stalls + EV charging</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-neutral-800">
              <a
                href={`tel:${GYM_INFO.phone}`}
                className="flex items-center gap-2 text-xs font-bold text-neutral-200 hover:text-amber-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{GYM_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${GYM_INFO.email}`}
                className="flex items-center gap-2 text-xs font-bold text-neutral-200 hover:text-amber-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{GYM_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Hours & Access Card */}
          <div className="lg:col-span-5 bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-display font-bold text-white uppercase">
                  Hours & Access
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  OPEN 365 DAYS
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" /> 24/7 Keycard Entry
                    </span>
                    <span className="text-emerald-400">Continuous</span>
                  </div>
                  <p className="text-xs text-neutral-300">
                    Pro & Elite members have round-the-clock unstaffed keycard access via the encrypted Apex app.
                  </p>
                </div>

                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block">
                    Staffed Front Desk & Coaching Hours:
                  </span>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-neutral-200">
                      <span className="font-semibold">Monday – Friday:</span>
                      <span className="text-amber-400 font-bold">6:00 AM – 9:00 PM</span>
                    </div>
                    <div className="flex justify-between text-neutral-200">
                      <span className="font-semibold">Saturday – Sunday:</span>
                      <span className="text-amber-400 font-bold">8:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between text-neutral-200">
                      <span className="font-semibold">Holidays:</span>
                      <span className="text-amber-400 font-bold">8:00 AM – 2:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block">
                    Apex Fuel & Protein Bar Hours:
                  </span>
                  <p className="text-xs text-neutral-300">
                    Mon–Fri 6:30 AM – 8:00 PM | Sat–Sun 8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-400/10 border border-amber-400/20 p-4 rounded-xl text-xs text-amber-300">
              ⚡ <strong>First-Time Visitor?</strong> Please arrive during staffed hours for your facility orientation and keycard activation.
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-display font-black text-white uppercase">
              Frequently Asked <span className="text-amber-400">Questions</span>
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-neutral-900/80 border border-neutral-800 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-900 transition-colors"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-white uppercase">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-400 transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-neutral-300 text-sm leading-relaxed border-t border-neutral-800/60 mt-1">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
