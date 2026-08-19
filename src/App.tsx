import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Programs } from './components/Programs';
import { ClassSchedule } from './components/ClassSchedule';
import { FitnessTools } from './components/FitnessTools';
import { Amenities } from './components/Amenities';
import { Trainers } from './components/Trainers';
import { Memberships } from './components/Memberships';
import { Testimonials } from './components/Testimonials';
import { FreePassSection } from './components/FreePassSection';
import { LocationAndFaq } from './components/LocationAndFaq';
import { Footer } from './components/Footer';

// Modals
import { BookingModal } from './components/BookingModal';
import { MembershipModal } from './components/MembershipModal';
import { TrainerModal } from './components/TrainerModal';

import { ClassItem, MembershipPlan, Trainer, DayPass } from './types';
import { Ticket, Dumbbell } from 'lucide-react';

export default function App() {
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | undefined>(undefined);
  const [membershipModalOpen, setMembershipModalOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleOpenFreePass = () => {
    const el = document.getElementById('free-pass');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenMembershipModal = (planId?: string) => {
    setSelectedPlanId(planId || 'plan-pro');
    setMembershipModalOpen(true);
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPlanId(plan.id);
    setMembershipModalOpen(true);
  };

  const handleCategorySelect = (category: string) => {
    setActiveCategoryFilter(category);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-400 selection:text-neutral-950 font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-400 text-neutral-950 px-5 py-3 rounded-2xl shadow-2xl font-bold text-xs flex items-center gap-2.5 animate-in slide-in-from-bottom-5 duration-300">
          <Dumbbell className="w-4 h-4 transform -rotate-45" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sticky Navigation */}
      <Navbar
        onOpenFreePass={handleOpenFreePass}
        onOpenMembership={handleOpenMembershipModal}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenFreePass={handleOpenFreePass}
          onOpenMembership={() => handleOpenMembershipModal('plan-pro')}
          onSelectCategory={handleCategorySelect}
        />

        {/* 2. Core Programs & Disciplines */}
        <Programs
          onBookClassForProgram={(title) => {
            const sched = document.getElementById('schedule');
            if (sched) sched.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Interactive Class Schedule Timetable */}
        <ClassSchedule
          initialCategory={activeCategoryFilter}
          onBookClass={(cls) => setSelectedClass(cls)}
        />

        {/* 4. Interactive Fitness Calculators (BMI, Macros, 1RM, Workout Split) */}
        <FitnessTools />

        {/* 5. 25,000 sq ft Amenities & Recovery Spa */}
        <Amenities />

        {/* 6. Elite Certified Trainers & Coaches */}
        <Trainers
          onBookTrainer={(trainer) => setSelectedTrainer(trainer)}
        />

        {/* 7. Membership Pricing & Features */}
        <Memberships
          onSelectPlan={handleSelectPlan}
        />

        {/* 8. Transformations & Member Reviews */}
        <Testimonials />

        {/* 9. Free 1-Day Pass Instant Generator */}
        <FreePassSection
          onPassGenerated={(pass: DayPass) => {
            showToast(`VIP Pass #${pass.passId} generated for ${pass.name}!`);
          }}
        />

        {/* 10. Location, 24/7 Hours, Map, & FAQs */}
        <LocationAndFaq />
      </main>

      {/* Footer */}
      <Footer
        onOpenFreePass={handleOpenFreePass}
        onOpenMembership={() => handleOpenMembershipModal()}
      />

      {/* Floating Quick Action Pill */}
      <div className="fixed bottom-5 left-5 z-40">
        <button
          onClick={handleOpenFreePass}
          className="px-4 py-2.5 bg-neutral-900/90 hover:bg-neutral-800 text-amber-400 border border-amber-400/40 rounded-full shadow-2xl backdrop-blur-md text-xs font-bold uppercase tracking-wider flex items-center gap-2 group transition-all cursor-pointer hover:scale-105"
        >
          <Ticket className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
          <span>Claim 1-Day Free Pass</span>
        </button>
      </div>

      {/* Modals */}
      {selectedClass && (
        <BookingModal
          classItem={selectedClass}
          onClose={() => setSelectedClass(null)}
          onBookingComplete={(bk) => {
            showToast(`Spot confirmed for ${bk.className} on ${bk.date}!`);
          }}
        />
      )}

      {membershipModalOpen && (
        <MembershipModal
          initialPlanId={selectedPlanId}
          onClose={() => setMembershipModalOpen(false)}
        />
      )}

      {selectedTrainer && (
        <TrainerModal
          trainer={selectedTrainer}
          onClose={() => setSelectedTrainer(null)}
          onBookingComplete={(bk) => {
            showToast(`Consultation requested with Coach ${bk.trainerName}!`);
          }}
        />
      )}
    </div>
  );
}
