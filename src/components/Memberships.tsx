import React, { useState } from 'react';
import { Check, X, Sparkles, Shield, ArrowRight, Star, HelpCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface MembershipsProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const Memberships: React.FC<MembershipsProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="memberships" className="py-24 bg-neutral-900/50 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TRANSPARENT PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            MEMBERSHIP TIERS BUILT FOR <span className="text-amber-400">EVERY GOAL</span>
          </h2>
          <p className="text-neutral-400 text-base">
            No hidden maintenance fees, no cancellation penalties. Choose the plan that fuels your journey.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span className={`text-xs font-bold uppercase tracking-wider ${billingCycle === 'monthly' ? 'text-white' : 'text-neutral-500'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-14 h-8 bg-neutral-800 rounded-full p-1 border border-neutral-700 transition-colors cursor-pointer relative"
              aria-label="Toggle Billing Interval"
            >
              <div
                className={`w-6 h-6 rounded-full bg-amber-400 transition-transform duration-200 ${
                  billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-bold uppercase tracking-wider ${billingCycle === 'annual' ? 'text-white' : 'text-neutral-500'}`}>
                Annual Billing
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 border-2 border-amber-400 shadow-2xl shadow-amber-400/10 lg:-translate-y-3'
                    : 'bg-neutral-900/70 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 shadow-xl'
                }`}
              >
                {/* Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-400 text-neutral-950 font-display font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-400/30 flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-neutral-950" />
                    <span>MOST POPULAR CHOICE</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Title & Tag */}
                  <div>
                    {plan.tag && (
                      <span className="text-[10px] font-bold text-amber-400 tracking-widest uppercase block mb-1">
                        {plan.tag}
                      </span>
                    )}
                    <h3 className="text-2xl font-display font-black text-white uppercase">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-2 min-h-10 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="border-y border-neutral-800 py-4 flex items-baseline gap-1">
                    <span className="text-5xl font-display font-black text-white">
                      ${price}
                    </span>
                    <span className="text-sm font-semibold text-neutral-400">
                      / month {billingCycle === 'annual' && '(billed annually)'}
                    </span>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block">
                      What's Included:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-200">
                        <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}

                    {plan.notIncluded && plan.notIncluded.length > 0 && (
                      <div className="pt-2 space-y-2">
                        {plan.notIncluded.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-500 line-through">
                            <X className="w-4 h-4 text-neutral-600 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Plan Join CTA */}
                <div className="pt-8 space-y-3">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-4 rounded-xl font-display font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                      plan.popular
                        ? 'bg-amber-400 hover:bg-amber-300 text-neutral-950 shadow-amber-400/25 hover:shadow-amber-400/40'
                        : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                    }`}
                  >
                    <span>Choose {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <span className="text-[10px] text-neutral-400">
                      14-day money-back guarantee • Freeze anytime
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Perks Grid Banner */}
        <div className="mt-16 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 grid sm:grid-cols-3 gap-6 text-center">
          <div className="space-y-1">
            <span className="text-lg font-display font-bold text-amber-400 block">ZERO INITIATION FEE</span>
            <p className="text-xs text-neutral-400">Sign up online today and skip all standard enrollment setup fees.</p>
          </div>
          <div className="space-y-1 border-y sm:border-y-0 sm:border-x border-neutral-800 py-4 sm:py-0">
            <span className="text-lg font-display font-bold text-amber-400 block">FREE MOBILE APP ACCESS</span>
            <p className="text-xs text-neutral-400">Track PR lifts, scan keyless 24/7 barcode, and book classes in 1 tap.</p>
          </div>
          <div className="space-y-1">
            <span className="text-lg font-display font-bold text-amber-400 block">FREEZE OR CANCEL ANYTIME</span>
            <p className="text-xs text-neutral-400">No predatory lock-ins. Put your membership on hold whenever life happens.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
