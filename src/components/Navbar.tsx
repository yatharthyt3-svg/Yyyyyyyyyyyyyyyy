import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, Shield, Phone, ArrowRight, Sparkles, Clock, MapPin } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenFreePass: () => void;
  onOpenMembership: (planId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenFreePass, onOpenMembership }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Programs', href: '#programs' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Coaches', href: '#trainers' },
    { name: 'Calculators', href: '#calculators' },
    { name: 'Memberships', href: '#memberships' },
    { name: 'Location & FAQs', href: '#location' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification Announcement */}
      <div className="bg-amber-400 text-neutral-950 text-xs font-semibold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>
          <strong>FALL PROMOTION:</strong> $0 Initiation Fee + 1 Free Personal Training Session with any Pro or Elite Plan!
        </span>
        <button
          onClick={() => onOpenMembership('plan-pro')}
          className="underline hover:text-neutral-800 ml-1 font-bold inline-flex items-center gap-0.5 cursor-pointer"
        >
          Claim Offer <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-neutral-950/95 backdrop-blur-md border-neutral-800/80 py-3.5 shadow-2xl shadow-black/50'
            : 'bg-neutral-950/60 backdrop-blur-sm border-neutral-800/40 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center text-neutral-950 font-black shadow-lg shadow-amber-400/20 group-hover:scale-105 transition-transform duration-200">
              <Dumbbell className="w-6 h-6 transform -rotate-45" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-display font-black tracking-wider text-white flex items-center gap-1.5">
                APEX <span className="text-amber-400">GYM</span>
              </span>
              <span className="block text-[10px] tracking-widest text-neutral-400 font-medium uppercase -mt-1">
                Athletic Performance Club
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="nav-free-pass-btn"
              onClick={onOpenFreePass}
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-400 border border-amber-400/40 hover:bg-amber-400/10 rounded-lg transition-all cursor-pointer"
            >
              Free 1-Day Pass
            </button>
            <button
              id="nav-join-now-btn"
              onClick={() => onOpenMembership()}
              className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-all cursor-pointer flex items-center gap-1.5 group"
            >
              <span>Join Club</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenFreePass}
              className="sm:hidden px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400 border border-amber-400/40 rounded-lg"
            >
              Free Pass
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-950/98 backdrop-blur-xl border-b border-neutral-800 px-6 py-6 space-y-4 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-semibold text-neutral-200 hover:text-amber-400 hover:bg-neutral-900 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenFreePass();
              }}
              className="w-full py-3 text-center text-sm font-bold uppercase tracking-wider text-amber-400 border border-amber-400/40 hover:bg-amber-400/10 rounded-xl transition-all"
            >
              Claim Free 1-Day Pass
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMembership();
              }}
              className="w-full py-3 text-center text-sm font-bold uppercase tracking-wider text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg shadow-amber-400/20 font-display text-base"
            >
              Join Apex Gym Now
            </button>
          </div>

          <div className="pt-2 text-xs text-neutral-400 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> 24/7 Access for Members
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> {GYM_INFO.phone}
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
