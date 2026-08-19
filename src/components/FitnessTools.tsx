import React, { useState } from 'react';
import { Calculator, Flame, Activity, Dumbbell, ArrowRight, RefreshCw, CheckCircle2, Info, Sparkles } from 'lucide-react';

export const FitnessTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bmi' | 'macros' | 'onerm' | 'split'>('bmi');

  // BMI State
  const [bmiUnit, setBmiUnit] = useState<'imperial' | 'metric'>('imperial');
  const [heightFeet, setHeightFeet] = useState<number>(5);
  const [heightInches, setHeightInches] = useState<number>(10);
  const [heightCm, setHeightCm] = useState<number>(178);
  const [weightLbs, setWeightLbs] = useState<number>(175);
  const [weightKg, setWeightKg] = useState<number>(79);
  const [bmiResult, setBmiResult] = useState<{ bmi: number; category: string; color: string; advice: string } | null>({
    bmi: 25.1,
    category: 'Slightly Overweight / Athletic Mass',
    color: 'text-amber-400',
    advice: 'For resistance-trained athletes, BMI may reflect lean muscle mass. Focus on body composition and strength milestones.',
  });

  const calculateBMI = () => {
    let bmiValue = 0;
    if (bmiUnit === 'imperial') {
      const totalInches = heightFeet * 12 + heightInches;
      if (totalInches > 0 && weightLbs > 0) {
        bmiValue = (weightLbs / (totalInches * totalInches)) * 703;
      }
    } else {
      if (heightCm > 0 && weightKg > 0) {
        const heightMeters = heightCm / 100;
        bmiValue = weightKg / (heightMeters * heightMeters);
      }
    }

    let cat = 'Normal Weight';
    let col = 'text-emerald-400';
    let adv = 'Optimal metabolic baseline. Ideal for progressive strength and conditioning programs.';

    if (bmiValue < 18.5) {
      cat = 'Underweight';
      col = 'text-blue-400';
      adv = 'Consider our Hypertrophy & Strength program combined with a caloric surplus to build dense muscle mass.';
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      cat = 'Overweight / High Muscle Mass';
      col = 'text-amber-400';
      adv = 'If you lift heavily, this frequently indicates lean muscle mass. Our MetCon HIIT or Barbell Club will optimize definition.';
    } else if (bmiValue >= 30) {
      cat = 'Obese';
      col = 'text-red-400';
      adv = 'Our low-impact functional training, cycling, and personalized nutrition plans will help safely build sustainable momentum.';
    }

    setBmiResult({
      bmi: parseFloat(bmiValue.toFixed(1)),
      category: cat,
      color: col,
      advice: adv,
    });
  };

  // Macro State
  const [macroGender, setMacroGender] = useState<'male' | 'female'>('male');
  const [macroAge, setMacroAge] = useState<number>(28);
  const [macroWeightLbs, setMacroWeightLbs] = useState<number>(175);
  const [macroActivity, setMacroActivity] = useState<number>(1.55); // moderate
  const [macroGoal, setMacroGoal] = useState<'cut' | 'maintain' | 'bulk'>('maintain');
  const [macroResult, setMacroResult] = useState<{ calories: number; protein: number; carbs: number; fats: number } | null>({
    calories: 2580,
    protein: 175,
    carbs: 290,
    fats: 80,
  });

  const calculateMacros = () => {
    const weightKg = macroWeightLbs * 0.453592;
    // Estimated height 175 cm
    let bmr = 10 * weightKg + 6.25 * 175 - 5 * macroAge + (macroGender === 'male' ? 5 : -161);
    let tdee = bmr * macroActivity;

    let targetCalories = tdee;
    if (macroGoal === 'cut') targetCalories -= 450;
    if (macroGoal === 'bulk') targetCalories += 350;

    targetCalories = Math.round(targetCalories);

    // 1g protein per lb of bodyweight
    const proteinGrams = Math.round(macroWeightLbs * (macroGoal === 'cut' ? 1.1 : 1.0));
    const proteinCalories = proteinGrams * 4;

    // 25% of calories from fat
    const fatCalories = targetCalories * 0.25;
    const fatGrams = Math.round(fatCalories / 9);

    // Remaining from carbs
    const carbCalories = Math.max(0, targetCalories - (proteinCalories + fatCalories));
    const carbGrams = Math.round(carbCalories / 4);

    setMacroResult({
      calories: targetCalories,
      protein: proteinGrams,
      carbs: carbGrams,
      fats: fatGrams,
    });
  };

  // 1-Rep Max State
  const [onermLift, setOnermLift] = useState('Barbell Back Squat');
  const [onermWeight, setOnermWeight] = useState<number>(225);
  const [onermReps, setOnermReps] = useState<number>(5);
  const [onermResult, setOnermResult] = useState<number>(260);

  const calculate1RM = () => {
    if (onermReps === 1) {
      setOnermResult(onermWeight);
      return;
    }
    // Epley Formula: 1RM = W * (1 + r / 30)
    // Brzycki: 1RM = W * (36 / (37 - r))
    const epley = onermWeight * (1 + onermReps / 30);
    const brzycki = onermWeight * (36 / (37 - onermReps));
    const avg = Math.round((epley + brzycki) / 2);
    setOnermResult(avg);
  };

  // Workout Split State
  const [splitDays, setSplitDays] = useState<number>(4);
  const [splitGoal, setSplitGoal] = useState<'hypertrophy' | 'strength' | 'conditioning'>('hypertrophy');

  const getSplitSchedule = () => {
    if (splitDays === 3) {
      return [
        { day: 'Day 1', name: 'Full Body A (Squat Focus)', focus: 'Back Squat, Overhead Press, Romanian Deadlift, Pull-ups' },
        { day: 'Day 2', name: 'Rest / Active Recovery', focus: 'Mobility, Sauna, Light Incline Walk' },
        { day: 'Day 3', name: 'Full Body B (Bench Focus)', focus: 'Barbell Bench Press, Barbell Rows, Bulgarian Split Squats, Dips' },
        { day: 'Day 4', name: 'Rest / Recovery', focus: 'Hydration & Contrast Cold Plunge' },
        { day: 'Day 5', name: 'Full Body C (Deadlift Focus)', focus: 'Conventional Deadlift, Incline DB Press, Walking Lunges, Lateral Raises' },
        { day: 'Day 6-7', name: 'Weekend Reset', focus: 'Apex Yoga & Zone 2 Cardio' },
      ];
    } else if (splitDays === 4) {
      return [
        { day: 'Day 1', name: 'Upper Body Power (Push/Pull)', focus: 'Barbell Bench Press, Bent-Over Rows, Overhead DB Press, Chin-ups' },
        { day: 'Day 2', name: 'Lower Body Strength (Squat)', focus: 'Back Squats, Romanian Deadlifts, Leg Press, Standing Calf Raises' },
        { day: 'Day 3', name: 'Midweek Active Recovery', focus: 'Infrared Yoga or 30m Cycle Zone 2' },
        { day: 'Day 4', name: 'Upper Body Hypertrophy', focus: 'Incline DB Press, Cable Lat Pulldowns, Lateral Raises, Tricep Pushdowns' },
        { day: 'Day 5', name: 'Lower Body & Posterior Chain', focus: 'Conventional Deadlifts, Front Squats, Hamstring Curls, Core Planks' },
        { day: 'Day 6-7', name: 'Weekend Recovery', focus: 'Cryo Spa & Sauna Suite' },
      ];
    } else if (splitDays === 5) {
      return [
        { day: 'Day 1', name: 'Push (Chest / Shoulders / Triceps)', focus: 'Flat Barbell Bench, Incline DB Press, Dips, Overhead Tricep Ext' },
        { day: 'Day 2', name: 'Pull (Back / Rear Delts / Biceps)', focus: 'Barbell Rows, Weighted Pull-Ups, Face Pulls, Incline DB Curls' },
        { day: 'Day 3', name: 'Legs & Quads Focus', focus: 'Barbell Squats, Leg Press, Walking DB Lunges, Hanging Leg Raises' },
        { day: 'Day 4', name: 'Rest & Mobility Reset', focus: 'Sauna + Contrast Hydrotherapy' },
        { day: 'Day 5', name: 'Upper Body Hypertrophy', focus: 'Close-Grip Bench, T-Bar Rows, Cable Flies, Hammer Curls' },
        { day: 'Day 6', name: 'Posterior Chain & Hamstrings', focus: 'Deadlifts, Hip Thrusts, Romanian Deadlifts, Calves' },
        { day: 'Day 7', name: 'Complete Rest', focus: 'Fuel Bar Smoothies & Rest' },
      ];
    } else {
      return [
        { day: 'Day 1', name: 'Push Strength', focus: 'Heavy Bench Press, Military Press, Dips' },
        { day: 'Day 2', name: 'Pull Strength', focus: 'Heavy Deadlifts, Barbell Rows, Weighted Pull-Ups' },
        { day: 'Day 3', name: 'Legs Strength', focus: 'Heavy Back Squats, Romanian Deadlifts, Calf Work' },
        { day: 'Day 4', name: 'Push Hypertrophy', focus: 'Incline Dumbbell Press, Cable Lateral Raises, Skullcrushers' },
        { day: 'Day 5', name: 'Pull Hypertrophy', focus: 'Chest-Supported Rows, Lat Pulldowns, Preacher Curls' },
        { day: 'Day 6', name: 'Legs Hypertrophy & Core', focus: 'Hack Squats, Hamstring Curls, Bulgarian Split Squats' },
        { day: 'Day 7', name: 'Full Recovery', focus: 'Apex Contrast Cold Plunge & Sauna' },
      ];
    }
  };

  return (
    <section id="calculators" className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ATHLETIC BIOMETRICS & TOOLS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            CALCULATE YOUR <span className="text-amber-400">FITNESS TARGETS</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Use our scientific calculators to determine your body metrics, nutritional macro breakdowns, estimated 1-rep maximums, and optimal weekly training routine.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          <button
            onClick={() => setActiveTab('bmi')}
            className={`px-5 py-3 rounded-xl font-display text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'bmi'
                ? 'bg-amber-400 text-neutral-950 shadow-lg shadow-amber-400/20'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>BMI & Body Mass</span>
          </button>
          <button
            onClick={() => setActiveTab('macros')}
            className={`px-5 py-3 rounded-xl font-display text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'macros'
                ? 'bg-amber-400 text-neutral-950 shadow-lg shadow-amber-400/20'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Calories & Macros</span>
          </button>
          <button
            onClick={() => setActiveTab('onerm')}
            className={`px-5 py-3 rounded-xl font-display text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'onerm'
                ? 'bg-amber-400 text-neutral-950 shadow-lg shadow-amber-400/20'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>1-Rep Max (1RM)</span>
          </button>
          <button
            onClick={() => setActiveTab('split')}
            className={`px-5 py-3 rounded-xl font-display text-sm uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'split'
                ? 'bg-amber-400 text-neutral-950 shadow-lg shadow-amber-400/20'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Workout Split Finder</span>
          </button>
        </div>

        {/* Tab 1: BMI Calculator */}
        {activeTab === 'bmi' && (
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Inputs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-display font-bold text-white uppercase">
                    Body Mass Index Calculator
                  </h3>
                  <div className="flex bg-neutral-950 p-1 rounded-lg border border-neutral-800 text-xs">
                    <button
                      onClick={() => setBmiUnit('imperial')}
                      className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                        bmiUnit === 'imperial' ? 'bg-amber-400 text-neutral-950' : 'text-neutral-400'
                      }`}
                    >
                      Imperial (lbs/ft)
                    </button>
                    <button
                      onClick={() => setBmiUnit('metric')}
                      className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                        bmiUnit === 'metric' ? 'bg-amber-400 text-neutral-950' : 'text-neutral-400'
                      }`}
                    >
                      Metric (kg/cm)
                    </button>
                  </div>
                </div>

                {bmiUnit === 'imperial' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                          Height (Feet)
                        </label>
                        <input
                          type="number"
                          value={heightFeet}
                          onChange={(e) => setHeightFeet(Number(e.target.value))}
                          min={3}
                          max={7}
                          className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                          Height (Inches)
                        </label>
                        <input
                          type="number"
                          value={heightInches}
                          onChange={(e) => setHeightInches(Number(e.target.value))}
                          min={0}
                          max={11}
                          className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                        Weight (lbs)
                      </label>
                      <input
                        type="number"
                        value={weightLbs}
                        onChange={(e) => setWeightLbs(Number(e.target.value))}
                        min={60}
                        max={500}
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value))}
                        min={100}
                        max={230}
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value))}
                        min={30}
                        max={250}
                        className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <button
                  onClick={calculateBMI}
                  className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Calculate BMI Score</span>
                </button>
              </div>

              {/* Result Display */}
              <div className="lg:col-span-6 bg-neutral-950 rounded-2xl p-6 sm:p-8 border border-neutral-800 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block">
                    Calculated Result
                  </span>
                  <div className="flex items-baseline gap-3 mt-2">
                    <span className="text-5xl sm:text-6xl font-display font-black text-white">
                      {bmiResult?.bmi}
                    </span>
                    <span className={`text-base font-bold ${bmiResult?.color}`}>
                      {bmiResult?.category}
                    </span>
                  </div>
                </div>

                {/* BMI Gauge Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] text-neutral-400 font-bold uppercase">
                    <span>Underweight (&lt;18.5)</span>
                    <span>Normal (18.5-24.9)</span>
                    <span>Overweight (25-29.9)</span>
                    <span>Obese (30+)</span>
                  </div>
                  <div className="h-3 w-full bg-neutral-800 rounded-full flex overflow-hidden">
                    <div className="w-1/4 bg-blue-500" />
                    <div className="w-1/4 bg-emerald-500" />
                    <div className="w-1/4 bg-amber-500" />
                    <div className="w-1/4 bg-red-500" />
                  </div>
                </div>

                <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800/80 space-y-1">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    Coach Recommendation:
                  </span>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {bmiResult?.advice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Calorie & Macro Calculator */}
        {activeTab === 'macros' && (
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Inputs */}
              <div className="lg:col-span-6 space-y-5">
                <h3 className="text-xl font-display font-bold text-white uppercase">
                  Daily Calorie & Macro Protocol
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Gender
                    </label>
                    <select
                      value={macroGender}
                      onChange={(e) => setMacroGender(e.target.value as 'male' | 'female')}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Age
                    </label>
                    <input
                      type="number"
                      value={macroAge}
                      onChange={(e) => setMacroAge(Number(e.target.value))}
                      min={15}
                      max={85}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Bodyweight (lbs)
                    </label>
                    <input
                      type="number"
                      value={macroWeightLbs}
                      onChange={(e) => setMacroWeightLbs(Number(e.target.value))}
                      min={80}
                      max={400}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Weekly Training
                    </label>
                    <select
                      value={macroActivity}
                      onChange={(e) => setMacroActivity(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    >
                      <option value={1.375}>Light (1-2 days/wk)</option>
                      <option value={1.55}>Moderate (3-5 days/wk)</option>
                      <option value={1.725}>Intense (6-7 days/wk)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Primary Fitness Goal
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setMacroGoal('cut')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        macroGoal === 'cut' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-950 text-neutral-300 border border-neutral-800'
                      }`}
                    >
                      Fat Loss (-450 kcal)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMacroGoal('maintain')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        macroGoal === 'maintain' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-950 text-neutral-300 border border-neutral-800'
                      }`}
                    >
                      Recomp / Maintain
                    </button>
                    <button
                      type="button"
                      onClick={() => setMacroGoal('bulk')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        macroGoal === 'bulk' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-950 text-neutral-300 border border-neutral-800'
                      }`}
                    >
                      Lean Bulk (+350 kcal)
                    </button>
                  </div>
                </div>

                <button
                  onClick={calculateMacros}
                  className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Generate Macro Targets</span>
                </button>
              </div>

              {/* Output Display */}
              <div className="lg:col-span-6 bg-neutral-950 rounded-2xl p-6 sm:p-8 border border-neutral-800 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block">
                    Daily Calorie Target
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-5xl font-display font-black text-amber-400">
                      {macroResult?.calories}
                    </span>
                    <span className="text-neutral-400 text-sm font-semibold">kcal / day</span>
                  </div>
                </div>

                {/* Macro cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                    <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">Protein</span>
                    <span className="text-2xl font-display font-bold text-white mt-1 block">{macroResult?.protein}g</span>
                    <span className="text-[10px] text-neutral-400 block mt-0.5">{(macroResult?.protein ?? 0) * 4} kcal</span>
                  </div>
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">Carbs</span>
                    <span className="text-2xl font-display font-bold text-white mt-1 block">{macroResult?.carbs}g</span>
                    <span className="text-[10px] text-neutral-400 block mt-0.5">{(macroResult?.carbs ?? 0) * 4} kcal</span>
                  </div>
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                    <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">Fats</span>
                    <span className="text-2xl font-display font-bold text-white mt-1 block">{macroResult?.fats}g</span>
                    <span className="text-[10px] text-neutral-400 block mt-0.5">{(macroResult?.fats ?? 0) * 9} kcal</span>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed bg-neutral-900/60 p-3.5 rounded-xl border border-neutral-800/60">
                  ⚡ <strong>Apex Nutrition Tip:</strong> Hit your daily protein goal within 3-4 meals to maximize muscle protein synthesis. Visit our Fuel Bar for clean whey isolate and post-workout smoothies!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: 1-Rep Max Calculator */}
        {activeTab === 'onerm' && (
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-5">
                <h3 className="text-xl font-display font-bold text-white uppercase">
                  1-Rep Max (1RM) Estimator
                </h3>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Exercise Lift
                  </label>
                  <select
                    value={onermLift}
                    onChange={(e) => setOnermLift(e.target.value)}
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                  >
                    <option value="Barbell Back Squat">Barbell Back Squat</option>
                    <option value="Barbell Flat Bench Press">Barbell Flat Bench Press</option>
                    <option value="Conventional Barbell Deadlift">Conventional Barbell Deadlift</option>
                    <option value="Overhead Strict Press">Overhead Strict Press</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Weight Lifted (lbs)
                    </label>
                    <input
                      type="number"
                      value={onermWeight}
                      onChange={(e) => setOnermWeight(Number(e.target.value))}
                      min={20}
                      max={1000}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Reps Completed (1-12)
                    </label>
                    <input
                      type="number"
                      value={onermReps}
                      onChange={(e) => setOnermReps(Number(e.target.value))}
                      min={1}
                      max={12}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={calculate1RM}
                  className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-black text-sm uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20"
                >
                  <Dumbbell className="w-4 h-4" />
                  <span>Calculate Estimated 1RM</span>
                </button>
              </div>

              {/* Output Table */}
              <div className="lg:col-span-7 bg-neutral-950 rounded-2xl p-6 sm:p-8 border border-neutral-800 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      Estimated 1-Rep Max
                    </span>
                    <span className="text-4xl font-display font-black text-amber-400">
                      {onermResult} <span className="text-lg text-neutral-400">lbs</span>
                    </span>
                  </div>
                  <span className="text-xs text-neutral-400 max-w-xs text-right">
                    Based on Brzycki & Epley biomechanics models
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                    Percentage Training Load Matrix:
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { pct: 95, reps: '1-2 Reps', tag: 'Max Effort' },
                      { pct: 90, reps: '3-4 Reps', tag: 'Heavy Power' },
                      { pct: 85, reps: '5-6 Reps', tag: 'Strength' },
                      { pct: 80, reps: '7-8 Reps', tag: 'Hypertrophy' },
                      { pct: 75, reps: '8-10 Reps', tag: 'Volume' },
                      { pct: 70, reps: '10-12 Reps', tag: 'Pump' },
                      { pct: 65, reps: '12-15 Reps', tag: 'Endurance' },
                      { pct: 60, reps: '15-20 Reps', tag: 'Speed / Deload' },
                    ].map((row) => (
                      <div key={row.pct} className="bg-neutral-900 p-2.5 rounded-lg border border-neutral-800 text-center">
                        <span className="text-amber-400 text-xs font-bold block">{row.pct}%</span>
                        <span className="text-white text-sm font-display font-bold block">
                          {Math.round((onermResult * row.pct) / 100)} lbs
                        </span>
                        <span className="text-[10px] text-neutral-400 block mt-0.5">{row.reps}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Workout Split Finder */}
        {activeTab === 'split' && (
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-white uppercase">
                  Customized Weekly Training Split
                </h3>
                <p className="text-xs text-neutral-400">
                  Select your available training frequency to generate a balanced routine.
                </p>
              </div>

              {/* Days Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-neutral-400 uppercase mr-1">Days:</span>
                {[3, 4, 5, 6].map((d) => (
                  <button
                    key={d}
                    onClick={() => setSplitDays(d)}
                    className={`w-10 h-10 rounded-xl font-display text-sm font-bold transition-all cursor-pointer ${
                      splitDays === d ? 'bg-amber-400 text-neutral-950 shadow-md' : 'bg-neutral-950 text-neutral-400 border border-neutral-800'
                    }`}
                  >
                    {d}D
                  </button>
                ))}
              </div>
            </div>

            {/* Split Schedule Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {getSplitSchedule().map((item, idx) => (
                <div key={idx} className="bg-neutral-950 p-5 rounded-xl border border-neutral-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                      {item.day}
                    </span>
                  </div>
                  <h4 className="text-base font-display font-bold text-white uppercase">
                    {item.name}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
