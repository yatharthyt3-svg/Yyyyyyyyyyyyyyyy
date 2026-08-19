import React, { useState } from 'react';
import { Clock, Flame, Users, Calendar, Filter, Sparkles, CheckCircle2, ChevronRight, Search, MapPin } from 'lucide-react';
import { CLASSES_SCHEDULE } from '../data/gymData';
import { DayOfWeek, ClassCategory, ClassItem } from '../types';

interface ClassScheduleProps {
  onBookClass: (classItem: ClassItem) => void;
  initialCategory?: string;
}

export const ClassSchedule: React.FC<ClassScheduleProps> = ({ onBookClass, initialCategory = 'All' }) => {
  const days: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const categories: ClassCategory[] = ['All', 'Strength', 'HIIT', 'Boxing', 'Yoga & Mobility', 'Spin & Cycling', 'CrossFit'];

  const [activeDay, setActiveDay] = useState<DayOfWeek>('Monday');
  const [activeCategory, setActiveCategory] = useState<ClassCategory>(
    (initialCategory as ClassCategory) || 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClasses = CLASSES_SCHEDULE.filter((cls) => {
    const matchesDay = cls.dayOfWeek.includes(activeDay);
    const matchesCategory = activeCategory === 'All' || cls.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.room.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDay && matchesCategory && matchesSearch;
  });

  const getIntensityBadge = (intensity: string) => {
    switch (intensity) {
      case 'Advanced':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'Intermediate':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Beginner':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <section id="schedule" className="py-24 bg-neutral-900/40 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <span>LIVE TIMETABLE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
              WEEKLY CLASS <span className="text-amber-400">TIMETABLE</span>
            </h2>
            <p className="text-neutral-400 text-sm max-w-xl">
              Over 65 high-energy group classes every week. Pick your day, filter your preferred discipline, and reserve your spot in advance.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search class or coach..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {days.map((day) => {
            const isActive = activeDay === day;
            return (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-5 py-3 rounded-xl font-display text-sm tracking-wider uppercase font-bold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-amber-400 text-neutral-950 shadow-lg shadow-amber-400/20 scale-102'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{day}</span>
              </button>
            );
          })}
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
          <span className="text-xs uppercase font-bold text-neutral-400 flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-neutral-800 text-amber-400 border border-amber-400/40 shadow-sm'
                  : 'bg-neutral-950/60 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80 hover:bg-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Classes List */}
        {filteredClasses.length > 0 ? (
          <div className="grid gap-4">
            {filteredClasses.map((cls) => {
              const spotsAvailable = cls.spotsTotal - cls.spotsBooked;
              const isNearlyFull = spotsAvailable <= 3;

              return (
                <div
                  key={cls.id}
                  className="bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 p-5 sm:p-6 rounded-2xl transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md hover:shadow-xl group"
                >
                  {/* Left: Time & Class Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    {/* Time Badge */}
                    <div className="sm:w-44 flex-shrink-0 bg-neutral-950 p-3.5 rounded-xl border border-neutral-800/80 flex flex-col justify-center">
                      <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{cls.duration}</span>
                      </div>
                      <span className="text-base font-display font-bold text-white mt-0.5">
                        {cls.time}
                      </span>
                      <span className="text-[11px] text-neutral-400 truncate flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-neutral-500" />
                        {cls.room}
                      </span>
                    </div>

                    {/* Class Details */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-md border border-amber-400/20">
                          {cls.category}
                        </span>
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getIntensityBadge(cls.intensity)}`}>
                          {cls.intensity}
                        </span>
                        <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                          <Flame className="w-3 h-3 text-orange-400" /> ~{cls.calories} kcal
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-amber-400 transition-colors uppercase">
                        {cls.name}
                      </h3>
                      <p className="text-xs text-neutral-300 max-w-xl leading-relaxed">
                        {cls.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Instructor, Capacity & Book CTA */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6 border-t lg:border-t-0 pt-4 lg:pt-0 border-neutral-800">
                    {/* Instructor Info */}
                    <div className="flex items-center gap-3">
                      <img
                        src={cls.instructorAvatar}
                        alt={cls.instructor}
                        className="w-10 h-10 rounded-full object-cover border border-neutral-700"
                      />
                      <div>
                        <span className="text-xs font-bold text-white block">
                          {cls.instructor}
                        </span>
                        <span className="text-[11px] text-neutral-400 block">
                          {cls.instructorRole}
                        </span>
                      </div>
                    </div>

                    {/* Spots left indicator */}
                    <div className="min-w-28 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-neutral-400">Capacity</span>
                        <span className={`font-bold ${isNearlyFull ? 'text-amber-400' : 'text-neutral-300'}`}>
                          {spotsAvailable} left
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isNearlyFull ? 'bg-amber-400' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${(cls.spotsBooked / cls.spotsTotal) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => onBookClass(cls)}
                      className="w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-black text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-amber-400/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer flex-shrink-0"
                    >
                      <span>Reserve Spot</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800 space-y-3">
            <p className="text-neutral-300 font-medium">
              No classes found for {activeCategory} on {activeDay}.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="text-xs text-amber-400 font-bold uppercase underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
