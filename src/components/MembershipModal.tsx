import React, { useState } from 'react';
import { MembershipPlan } from '../types';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { Check, ShieldCheck, Sparkles, ArrowRight, CreditCard, Download, Dumbbell, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MembershipModalProps {
  initialPlanId?: string;
  onClose: () => void;
}

export const MembershipModal: React.FC<MembershipModalProps> = ({ initialPlanId = 'plan-pro', onClose }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  // Add-ons state
  const [addonTowel, setAddonTowel] = useState(false);
  const [addonLocker, setAddonLocker] = useState(false);
  const [addonFuelBar, setAddonFuelBar] = useState(false);

  // User form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedMember, setConfirmedMember] = useState<{
    memberId: string;
    planName: string;
    total: number;
    billing: string;
    joinedDate: string;
  } | null>(null);

  const currentPlan = MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) || MEMBERSHIP_PLANS[1];
  const basePrice = billingCycle === 'monthly' ? currentPlan.monthlyPrice : currentPlan.annualPrice;

  let totalMonthly = basePrice;
  if (addonTowel) totalMonthly += 12;
  if (addonLocker) totalMonthly += 19;
  if (addonFuelBar) totalMonthly += 25;

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const memberId = `APX-MEM-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedMember({
        memberId,
        planName: currentPlan.name,
        total: totalMonthly,
        billing: billingCycle === 'annual' ? 'Billed Annually (-20%)' : 'Monthly Recurring',
        joinedDate: new Date().toLocaleDateString(),
      });
      setIsSubmitting(false);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#eab308', '#f59e0b', '#fbbf24', '#ffffff'],
      });
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-neutral-900 border border-neutral-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          ✕
        </button>

        {!confirmedMember ? (
          <form onSubmit={handleJoin} className="space-y-6">
            {/* Header */}
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                MEMBERSHIP REGISTRATION
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase">
                Join Apex Gym Club
              </h3>
            </div>

            {/* Plan Selector Buttons */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                1. Select Your Tier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {MEMBERSHIP_PLANS.map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-neutral-950 border-amber-400 ring-2 ring-amber-400/20'
                          : 'bg-neutral-950/60 border-neutral-800 hover:border-neutral-700'
                      }`}
                    >
                      <span className="text-[11px] font-bold block text-white truncate">
                        {plan.name}
                      </span>
                      <span className="text-base font-display font-black text-amber-400">
                        ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                        <span className="text-[10px] text-neutral-400 font-normal">/mo</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Billing Interval Toggle */}
            <div className="flex items-center justify-between bg-neutral-950 p-3 rounded-xl border border-neutral-800 text-xs">
              <span className="text-neutral-300 font-medium">Billing Cycle:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    billingCycle === 'monthly' ? 'bg-amber-400 text-neutral-950' : 'text-neutral-400'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    billingCycle === 'annual' ? 'bg-amber-400 text-neutral-950' : 'text-neutral-400'
                  }`}
                >
                  Annual (-20%)
                </button>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                2. Customize Add-ons (Optional)
              </label>
              <div className="space-y-2 text-xs">
                <label className="flex items-center justify-between p-3 bg-neutral-950 rounded-xl border border-neutral-800 cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonTowel}
                      onChange={(e) => setAddonTowel(e.target.checked)}
                      className="accent-amber-400 w-4 h-4 rounded"
                    />
                    <span className="text-white font-medium">Daily Plush Towel Service</span>
                  </div>
                  <span className="text-amber-400 font-bold">+$12/mo</span>
                </label>

                <label className="flex items-center justify-between p-3 bg-neutral-950 rounded-xl border border-neutral-800 cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonLocker}
                      onChange={(e) => setAddonLocker(e.target.checked)}
                      className="accent-amber-400 w-4 h-4 rounded"
                    />
                    <span className="text-white font-medium">Personal Keyless Locker Rental</span>
                  </div>
                  <span className="text-amber-400 font-bold">+$19/mo</span>
                </label>

                <label className="flex items-center justify-between p-3 bg-neutral-950 rounded-xl border border-neutral-800 cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonFuelBar}
                      onChange={(e) => setAddonFuelBar(e.target.checked)}
                      className="accent-amber-400 w-4 h-4 rounded"
                    />
                    <span className="text-white font-medium">Apex Fuel Bar Shake Pass (1 Daily)</span>
                  </div>
                  <span className="text-amber-400 font-bold">+$25/mo</span>
                </label>
              </div>
            </div>

            {/* Member Details */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                3. Member Details
              </label>
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Total Summary */}
            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                  Total Due Monthly
                </span>
                <span className="text-xs text-emerald-400 font-semibold">$0 Initiation Fee Applied</span>
              </div>
              <div className="text-right">
                <span className="text-3xl font-display font-black text-amber-400">
                  ${totalMonthly}
                </span>
                <span className="text-xs text-neutral-400 block">/ month</span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-amber-400/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Activating Membership...</span>
              ) : (
                <>
                  <span>Activate Membership Now</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>14-day money-back guarantee • No lock-in contract</span>
            </div>
          </form>
        ) : (
          /* Member Welcome Card */
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-amber-400 text-neutral-950 rounded-full flex items-center justify-center mx-auto font-black shadow-lg shadow-amber-400/30">
                <Dumbbell className="w-6 h-6 transform -rotate-45" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase">
                Welcome to Apex Gym!
              </h3>
              <p className="text-xs text-neutral-300">
                Your membership is active and your digital keycard has been provisioned.
              </p>
            </div>

            {/* Digital Member Card */}
            <div className="bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border-2 border-amber-400 rounded-3xl p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div>
                  <span className="text-base font-display font-black text-white uppercase">
                    APEX ATHLETIC CLUB
                  </span>
                  <span className="text-xs text-amber-400 font-bold block">
                    {confirmedMember.planName} Tier
                  </span>
                </div>
                <span className="px-2.5 py-1 bg-amber-400/10 text-amber-400 border border-amber-400/30 text-[10px] font-bold rounded-lg uppercase">
                  24/7 ACTIVE
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-neutral-300">
                  <span>Member Name:</span>
                  <strong className="text-white">{name}</strong>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Member ID:</span>
                  <strong className="text-amber-400 font-mono">{confirmedMember.memberId}</strong>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Activation Date:</span>
                  <strong className="text-white">{confirmedMember.joinedDate}</strong>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Plan Rate:</span>
                  <strong className="text-emerald-400">${confirmedMember.total}/mo ({confirmedMember.billing})</strong>
                </div>
              </div>

              {/* Barcode Graphic */}
              <div className="bg-white p-3 rounded-xl text-center space-y-1">
                <div className="h-10 w-full flex items-center justify-center gap-1">
                  {[4, 2, 6, 1, 3, 5, 2, 4, 1, 6, 3, 2, 5, 1, 4, 3, 2, 5, 4, 1, 3].map((h, i) => (
                    <div
                      key={i}
                      className="bg-black"
                      style={{ width: `${h * 1.5}px`, height: '100%' }}
                    />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-black font-bold tracking-widest block">
                  {confirmedMember.memberId}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Digital Pass</span>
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
