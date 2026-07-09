import React, { useState } from "react";
import { motion } from "motion/react";
import { Battery, Zap, Sliders, Heart, CheckCircle2, ChevronRight } from "lucide-react";

export default function OwnershipSandbox() {
  const [autonomy, setAutonomy] = useState<number>(50); // slider range 0 to 100

  // Derive dynamic state parameters based on autonomy level
  const getStateParameters = (val: number) => {
    if (val < 25) {
      return {
        mindset: "Passive Compliance",
        question: '"What sheet must I copy or finish next to be done?"',
        motivation: "External Fear (Avoid disappointment)",
        focus: "Completing tasks, not retaining meaning",
        batteryColor: "bg-red-500",
        batteryLabel: "Drained",
        resistance: "Extremely High (Anxiety & boredom)",
        resistanceColor: "text-red-500",
        emoji: "😮‍💨",
        accentColor: "border-red-200 bg-red-50/20 text-red-900"
      };
    } else if (val < 65) {
      return {
        mindset: "Guided Duty",
        question: '"I will follow the schedule, but my brain is on autopilot."',
        motivation: "Mixed (Obligation and appreciation)",
        focus: "Following steps to avoid friction",
        batteryColor: "bg-amber-500",
        batteryLabel: "Moderate",
        resistance: "Moderate (Brain feels restricted)",
        resistanceColor: "text-amber-600",
        emoji: "😐",
        accentColor: "border-amber-200 bg-amber-50/20 text-amber-900"
      };
    } else {
      return {
        mindset: "Active Mastery & Ownership",
        question: '"How does this system fit together? Let me build a project."',
        motivation: "Internal Discipline (Personal pride & growth)",
        focus: "Applying rules, creative writing, pattern-solving",
        batteryColor: "bg-emerald-500",
        batteryLabel: "Optimal Power",
        resistance: "None (Engaged, focused flow)",
        resistanceColor: "text-emerald-600",
        emoji: "⚡",
        accentColor: "border-emerald-200 bg-emerald-50/20 text-emerald-900"
      };
    }
  };

  const params = getStateParameters(autonomy);

  return (
    <div className="bg-slate-50/40 rounded-3xl border border-slate-100 p-6 lg:p-10 max-w-5xl mx-auto my-12" id="ownership-sandbox-card">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 text-xs px-3 py-1 rounded-full font-bold border border-amber-100 mb-3">
          <Sliders className="w-3.5 h-3.5" /> Mindset Physics
        </span>
        <h3 className="text-2xl lg:text-3xl font-bold font-sans text-slate-800 tracking-tight">
          How Autonomy Directly Generates Self-Discipline
        </h3>
        <p className="text-slate-500 mt-2 text-sm lg:text-base">
          Mom, the work required to study is exactly the same either way. But the mindset of holding the steering wheel completely rewrites my biological drive to succeed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Controls & Guages */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Autonomy Slider
              </span>
              <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded-md text-slate-700 font-bold">
                {autonomy}% Autonomy
              </span>
            </div>

            {/* Premium Range Input */}
            <div className="relative pt-2 pb-1">
              <input
                id="autonomy-range-slider"
                type="range"
                min="0"
                max="100"
                value={autonomy}
                onChange={(e) => setAutonomy(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-800 focus:outline-none"
              />
              <div className="flex justify-between text-4xs text-slate-400 font-mono mt-1 px-1">
                <span>0% MICROMANAGED</span>
                <span>50% SEMI-GUIDED</span>
                <span>100% FULL OWNERSHIP</span>
              </div>
            </div>
          </div>

          {/* Dynamic Gauges */}
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
            {/* Battery Gauge */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100/50 flex flex-col justify-between">
              <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block mb-1">
                Internal Battery Drive
              </span>
              <div className="flex items-center gap-2.5 my-2">
                <Battery className="w-6 h-6 text-slate-400 shrink-0" />
                <div className="h-4 bg-slate-200 rounded-md w-full overflow-hidden relative border border-slate-300/30">
                  <motion.div
                    animate={{ width: `${Math.max(autonomy, 10)}%` }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className={`h-full ${params.batteryColor}`}
                  ></motion.div>
                </div>
              </div>
              <div className="flex justify-between items-center text-3xs font-mono text-slate-500">
                <span>Value: {Math.max(autonomy, 10)}%</span>
                <span className="font-bold uppercase text-2xs">{params.batteryLabel}</span>
              </div>
            </div>

            {/* Stress/Anxiety Level Gauge */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100/50 flex flex-col justify-between">
              <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block mb-1">
                Mental Resistance
              </span>
              <div className="my-2 flex items-center gap-1.5">
                <Heart className={`w-5 h-5 shrink-0 animate-pulse ${autonomy < 30 ? "text-red-500" : "text-emerald-500"}`} />
                <span className="text-sm font-bold text-slate-800 font-sans">
                  {100 - autonomy}% Pressure
                </span>
              </div>
              <div className="text-3xs font-mono text-slate-500 flex justify-between">
                <span>Friction State:</span>
                <span className={`font-bold uppercase text-2xs ${params.resistanceColor}`}>{autonomy > 70 ? "Relaxed Focus" : "High Resistance"}</span>
              </div>
            </div>
          </div>

          {/* Summary Dashboard Block */}
          <div className={`p-4 rounded-xl border transition-all mt-4 text-xs space-y-2 ${params.accentColor}`}>
            <div className="flex justify-between items-center">
              <span className="font-bold uppercase tracking-wider text-2xs">Cognitive Mindset</span>
              <span className="text-lg">{params.emoji}</span>
            </div>
            <h4 className="font-bold text-sm tracking-tight">{params.mindset}</h4>
            <p className="italic font-serif text-slate-700 leading-relaxed">{params.question}</p>
            <div className="pt-2 border-t border-slate-200/50 flex flex-col gap-1 text-3xs font-mono uppercase tracking-wider text-slate-500">
              <div><span className="font-bold text-slate-700">Primary Fuel:</span> {params.motivation}</div>
              <div><span className="font-bold text-slate-700">Study Focus:</span> {params.focus}</div>
            </div>
          </div>
        </div>

        {/* Right Side: The Metaphors (The athlete and forced runner comparison) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between space-y-6">
          <span className="block text-2xs uppercase tracking-wider text-slate-400 font-bold">
            The Athlete Metaphor
          </span>

          <div className="space-y-4">
            {/* Forced Runner Card */}
            <div className="bg-red-50/30 p-4 rounded-xl border border-red-50 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
              <h4 className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                <span>🏃‍♂️</span> The Forced Runner
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans mt-1">
                A runner forced to jog because of strict demands. They count down every single minute, looking at their watch constantly. They want it to end, they run only to survive.
              </p>
              <div className="mt-2 text-3xs font-mono text-red-500">
                Result: Zero long-term self-discipline.
              </div>
            </div>

            <div className="flex justify-center my-1 text-slate-300">
              <ChevronRight className="w-5 h-5 rotate-90" />
            </div>

            {/* Autonomous Athlete Card */}
            <div className="bg-emerald-50/30 p-4 rounded-xl border border-emerald-50 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                <span>🥇</span> The Self-Directed Athlete
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium mt-1">
                An athlete who plans their own splits, tracks improvement logs, and chooses their exercises. They push through the identical exhaustion—but they do it because they want to get stronger.
              </p>
              <div className="mt-2 text-3xs font-mono text-emerald-600 font-bold">
                Result: Unbreakable life-long discipline.
              </div>
            </div>
          </div>

          <p className="text-4xs text-slate-400 text-center italic mt-2">
            "Both do identical physical tasks. But one develops resistance, while the other builds deep ownership."
          </p>
        </div>
      </div>
    </div>
  );
}
