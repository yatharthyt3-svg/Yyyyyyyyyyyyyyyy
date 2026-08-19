export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type ClassCategory = 'All' | 'Strength' | 'HIIT' | 'Boxing' | 'Yoga & Mobility' | 'Spin & Cycling' | 'CrossFit';

export interface ClassItem {
  id: string;
  name: string;
  category: ClassCategory;
  instructor: string;
  instructorRole: string;
  instructorAvatar: string;
  time: string;
  duration: string;
  room: string;
  spotsTotal: number;
  spotsBooked: number;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  calories: number;
  description: string;
  image: string;
  dayOfWeek: DayOfWeek[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  photo: string;
  experienceYears: number;
  bio: string;
  certifications: string[];
  specialties: string[];
  rating: number;
  reviewCount: number;
  motto: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  tag?: string;
  popular?: boolean;
  description: string;
  features: string[];
  notIncluded?: string[];
  highlightColor?: string;
}

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  iconName: string;
  description: string;
  highlights: string[];
  intensity: string;
  scheduleFrequency: string;
  image: string;
  targetFocus: string;
}

export interface Amenity {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  achievement: string;
  duration: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ClassBooking {
  id: string;
  classId: string;
  className: string;
  instructor: string;
  date: string;
  time: string;
  room: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  bookingCode: string;
  createdAt: string;
}

export interface DayPass {
  passId: string;
  name: string;
  email: string;
  phone: string;
  visitDate: string;
  preferredTime: string;
  fitnessGoal: string;
  generatedAt: string;
  qrCodeUrl: string;
}

export interface TrainerBooking {
  id: string;
  trainerId: string;
  trainerName: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  goal: string;
  sessionType: 'Free Assessment' | '1-on-1 PT' | 'Nutritional Consultation';
  createdAt: string;
}
