import React, { useState } from 'react';
import { Ticket, QrCode, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Download, Clock, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DayPass } from '../types';
import { GYM_INFO } from '../data/gymData';

interface FreePassSectionProps {
  onPassGenerated?: (pass: DayPass) => void;
}

export const FreePassSection: React.FC<FreePassSectionProps> = ({ onPassGenerated }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [preferredTime, setPreferredTime] = useState('Morning (06:00 AM – 12:00 PM)');
  const [fitnessGoal, setFitnessGoal] = useState('Strength & Muscle Hypertrophy');
  const [generatedPass, setGeneratedPass] = useState<DayPass | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const passId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
      const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
        `APEX-GYM-PASS:${passId}:${name}:${visitDate}`
      )}&color=eab308&bgcolor=09090b`;

      const newPass: DayPass = {
        passId,
        name,
        email,
        phone,
        visitDate,
        preferredTime,
        fitnessGoal,
        generatedAt: new Date().toLocaleDateString(),
        qrCodeUrl: qrDataUrl,
      };

      setGeneratedPass(newPass);
      setIsSubmitting(false);

      if (onPassGenerated) {
        onPassGenerated(newPass);
      }

      // Celebrate
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#eab308', '#f59e0b', '#ffffff'],
      });
    }, 600);
  };

  return (
    <section id="free-pass" className="py-24 bg-neutral-900/60 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border-2 border-amber-400/40 rounded-3xl p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
                <Ticket className="w-3.5 h-3.5" />
                <span>EXPERIENCE APEX FIRSTHAND</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-display font-black text-white uppercase leading-tight">
                CLAIM YOUR FREE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
                  1-DAY VIP PASS
                </span>
              </h2>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                Test drive our Olympic barbell platforms, high-energy group studios, sauna & cold plunge suite, and luxury amenities with zero sales pressure and zero cost.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Full all-day access to gym floor and free weights</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Includes 1 group class (HIIT, Boxing, Cycle, or Yoga)</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Access to recovery cold plunges & Finnish sauna</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Complimentary locker, towel & validated 2-hour parking</span>
                </div>
              </div>
            </div>

            {/* Right: Pass Generator Form OR Generated Digital Pass */}
            <div className="lg:col-span-6">
              {!generatedPass ? (
                <form
                  onSubmit={handleGeneratePass}
                  className="bg-neutral-950/90 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl backdrop-blur-md"
                >
                  <h3 className="text-xl font-display font-bold text-white uppercase flex items-center justify-between">
                    <span>Instant Digital Pass</span>
                    <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded">
                      100% Free
                    </span>
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Time of Arrival
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option>Morning (06:00 AM – 12:00 PM)</option>
                        <option>Afternoon (12:00 PM – 05:00 PM)</option>
                        <option>Evening (05:00 PM – 10:00 PM)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                        Main Fitness Interest
                      </label>
                      <select
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option>Strength & Barbell Lifting</option>
                        <option>MetCon HIIT & Conditioning</option>
                        <option>Boxing & Striking Arena</option>
                        <option>Infrared Yoga & Mobility</option>
                        <option>General Fitness & Sauna Spa</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-amber-400/25 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    {isSubmitting ? (
                      <span>Generating VIP Pass...</span>
                    ) : (
                      <>
                        <span>Generate Instant Pass</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-neutral-500 text-center">
                    Must be 18+ with valid ID. Pass expires 7 days from generation.
                  </p>
                </form>
              ) : (
                /* Generated Digital Pass Card */
                <div className="bg-neutral-950 border-2 border-amber-400 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                        APEX ATHLETIC PASS
                      </span>
                      <h4 className="text-xl font-display font-black text-white uppercase">
                        1-Day VIP Access
                      </h4>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-lg uppercase">
                      ACTIVE & VERIFIED
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-neutral-900/90 p-5 rounded-xl border border-neutral-800">
                    <div className="p-2 bg-neutral-950 rounded-lg border border-neutral-800 flex-shrink-0">
                      <img
                        src={generatedPass.qrCodeUrl}
                        alt="Pass QR Code"
                        className="w-28 h-28 object-contain rounded"
                      />
                    </div>

                    <div className="space-y-1.5 text-center sm:text-left flex-1">
                      <span className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider block">
                        Pass Code:
                      </span>
                      <span className="text-xl font-display font-black text-amber-400 tracking-wider block">
                        {generatedPass.passId}
                      </span>
                      <p className="text-xs text-white font-semibold">
                        Guest: {generatedPass.name}
                      </p>
                      <p className="text-[11px] text-neutral-400">
                        Date: {generatedPass.visitDate} • {generatedPass.preferredTime.split(' ')[0]}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-neutral-300 space-y-1 bg-neutral-900/50 p-3.5 rounded-xl border border-neutral-800/60">
                    <span className="font-bold text-white block">Next Steps:</span>
                    <p>Show this screen or quote code <strong>{generatedPass.passId}</strong> at front desk.</p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Save / Print Pass</span>
                    </button>
                    <button
                      onClick={() => setGeneratedPass(null)}
                      className="px-4 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 text-xs font-bold uppercase rounded-xl transition-colors cursor-pointer"
                    >
                      New Pass
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
