import React, { useState } from 'react';
import { Trainer, TrainerBooking } from '../types';
import { Award, Calendar, Check, ArrowRight, ShieldCheck, Clock, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TrainerModalProps {
  trainer: Trainer | null;
  onClose: () => void;
  onBookingComplete?: (booking: TrainerBooking) => void;
}

export const TrainerModal: React.FC<TrainerModalProps> = ({ trainer, onClose, onBookingComplete }) => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [sessionType, setSessionType] = useState<'Free Assessment' | '1-on-1 PT' | 'Nutritional Consultation'>('Free Assessment');
  const [goal, setGoal] = useState('Powerlifting & Barbell Strength');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<TrainerBooking | null>(null);

  if (!trainer) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const booking: TrainerBooking = {
        id: `tr-bk-${Date.now()}`,
        trainerId: trainer.id,
        trainerName: trainer.name,
        name: userName,
        email: userEmail,
        phone: userPhone,
        preferredDate,
        goal,
        sessionType,
        createdAt: new Date().toLocaleDateString(),
      };

      setConfirmedBooking(booking);
      setIsSubmitting(false);

      if (onBookingComplete) {
        onBookingComplete(booking);
      }

      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#eab308', '#f59e0b', '#3b82f6'],
      });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-neutral-900 border border-neutral-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          ✕
        </button>

        {!confirmedBooking ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Header */}
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                COACHING CONSULTATION
              </span>
              <h3 className="text-2xl font-display font-black text-white uppercase">
                Book Session with {trainer.name.split(' ')[0]}
              </h3>
            </div>

            {/* Coach Preview Card */}
            <div className="flex items-center gap-4 bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
              <img
                src={trainer.photo}
                alt={trainer.name}
                className="w-14 h-14 rounded-full object-cover object-top border-2 border-amber-400 flex-shrink-0"
              />
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-white uppercase">
                  {trainer.name}
                </h4>
                <span className="text-xs text-amber-400 block">{trainer.role}</span>
                <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{trainer.rating} rating</span>
                  <span>•</span>
                  <span>{trainer.experienceYears} yrs experience</span>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Session Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { type: 'Free Assessment', label: 'Free Screen' },
                    { type: '1-on-1 PT', label: '1-on-1 Training' },
                    { type: 'Nutritional Consultation', label: 'Nutrition Plan' },
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setSessionType(item.type as any)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        sessionType === item.type
                          ? 'bg-amber-400 text-neutral-950 shadow-md'
                          : 'bg-neutral-950 text-neutral-300 border border-neutral-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    Primary Goal
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option>Powerlifting & Barbell Strength</option>
                    <option>Hypertrophy & Physique Building</option>
                    <option>Fat Loss & Athletic Conditioning</option>
                    <option>Boxing & Striking Mechanics</option>
                    <option>Mobility & Joint Rehab</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Samuel Green"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sam@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-amber-400/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Scheduling Consultation...</span>
              ) : (
                <>
                  <span>Request Coaching Session</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Complimentary initial assessment • No obligation</span>
            </div>
          </form>
        ) : (
          /* Confirmation */
          <div className="space-y-6 animate-in zoom-in-95 duration-300 text-center">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-black text-white uppercase">
              Consultation Requested!
            </h3>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto">
              Coach <strong>{confirmedBooking.trainerName}</strong> will reach out via email/phone within 4 hours to confirm your time slot on <strong>{confirmedBooking.preferredDate}</strong>.
            </p>

            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-neutral-400">Coach:</span>
                <span className="text-white font-bold">{confirmedBooking.trainerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Type:</span>
                <span className="text-amber-400 font-bold">{confirmedBooking.sessionType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Focus:</span>
                <span className="text-white">{confirmedBooking.goal}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-display font-black uppercase rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
