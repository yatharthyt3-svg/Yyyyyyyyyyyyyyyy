import React, { useState } from 'react';
import { ClassItem, ClassBooking } from '../types';
import { Clock, MapPin, Check, Calendar, ArrowRight, User, Mail, Phone, QrCode, Download, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  classItem: ClassItem | null;
  onClose: () => void;
  onBookingComplete?: (booking: ClassBooking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ classItem, onClose, onBookingComplete }) => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [confirmedBooking, setConfirmedBooking] = useState<ClassBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!classItem) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const bookingCode = `APX-RES-${Math.floor(100000 + Math.random() * 900000)}`;
      const booking: ClassBooking = {
        id: `bk-${Date.now()}`,
        classId: classItem.id,
        className: classItem.name,
        instructor: classItem.instructor,
        date: selectedDate,
        time: classItem.time,
        room: classItem.room,
        name: userName,
        email: userEmail,
        phone: userPhone,
        bookingCode,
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
        colors: ['#eab308', '#f59e0b', '#10b981'],
      });
    }, 600);
  };

  const qrUrl = confirmedBooking
    ? `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
        `APEX-CLASS-PASS:${confirmedBooking.bookingCode}:${confirmedBooking.className}:${confirmedBooking.date}`
      )}&color=eab308&bgcolor=09090b`
    : '';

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
                CLASS RESERVATION
              </span>
              <h3 className="text-2xl font-display font-black text-white uppercase">
                Reserve Your Spot
              </h3>
            </div>

            {/* Class Info Box */}
            <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                  {classItem.category}
                </span>
                <span className="text-xs text-neutral-400">{classItem.duration}</span>
              </div>
              <h4 className="text-base font-display font-bold text-white uppercase">
                {classItem.name}
              </h4>
              <div className="flex items-center justify-between text-xs text-neutral-300 pt-1 border-t border-neutral-900">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> {classItem.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" /> {classItem.room}
                </span>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Select Date *
                </label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Miller"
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
                    placeholder="jordan@example.com"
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
                <span>Confirming Spot...</span>
              ) : (
                <>
                  <span>Confirm Class Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant confirmation • Cancel anytime 2h prior</span>
            </div>
          </form>
        ) : (
          /* Confirmation Ticket Card */
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-black text-white uppercase">
                Spot Reserved!
              </h3>
              <p className="text-xs text-neutral-400">
                We've locked your spot for {confirmedBooking.className}.
              </p>
            </div>

            {/* Digital Ticket */}
            <div className="bg-neutral-950 border-2 border-amber-400 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                    APEX CLASS TICKET
                  </span>
                  <span className="text-sm font-display font-bold text-white uppercase">
                    {confirmedBooking.className}
                  </span>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">
                  CONFIRMED
                </span>
              </div>

              <div className="flex items-center gap-4 bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                <img
                  src={qrUrl}
                  alt="Ticket QR Code"
                  className="w-20 h-20 rounded bg-neutral-950 object-contain"
                />
                <div className="text-xs space-y-1">
                  <span className="text-[10px] text-neutral-400 font-bold uppercase block">
                    Code: <strong className="text-amber-400">{confirmedBooking.bookingCode}</strong>
                  </span>
                  <p className="text-neutral-200">Date: <strong>{confirmedBooking.date}</strong></p>
                  <p className="text-neutral-200">Time: <strong>{confirmedBooking.time}</strong></p>
                  <p className="text-neutral-400 text-[11px]">Coach: {confirmedBooking.instructor}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Ticket</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-display font-black uppercase rounded-xl transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
