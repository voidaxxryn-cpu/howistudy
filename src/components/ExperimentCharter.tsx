import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Signature, Check, ShieldCheck, HeartHandshake, AlertCircle, Sparkles, Printer, FileText } from "lucide-react";

interface DayMilestone {
  day: number;
  phase: string;
  focus: string;
  deliverable: string;
}

export default function ExperimentCharter() {
  const [childName, setChildName] = useState<string>("");
  const [momName, setMomName] = useState<string>("");
  const [agreedGoals, setAgreedGoals] = useState<boolean>([false, false, false, false]);
  const [signed, setSigned] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const dayMilestones: DayMilestone[] = [
    { day: 1, phase: "Foundation & Metrics", focus: "Establish goals for the week, map out study material, and define 20-minute daily blocks.", deliverable: "Arabic study block schedule draft on the calendar" },
    { day: 2, phase: "Deconstruct & Pattern Map", focus: "Identify verb-subject patterns in chapter texts. Color-code the active parts.", deliverable: "5 highlighted patterns with verbal status notes" },
    { day: 3, phase: "Active Assembly", focus: "Synthesize sentences using personal Lego blocks or cards to test endings.", deliverable: "Interactive review quiz sheet scoring 90%+" },
    { day: 5, phase: "Visual Vocabulary Engine", focus: "Create an active digital mind map connecting newly acquired Arabic words.", deliverable: "15 new roots entered into vocabulary builder" },
    { day: 7, phase: "Mid-Term Self-Assessment", focus: "Take a sample grammar diagnostic independently and analyze missed rules.", deliverable: "Mom reviews mid-term results sheet" },
    { day: 9, phase: "Application Challenge", focus: "Draft a short story or paragraph in Arabic applying the week's grammar rules.", deliverable: "8-sentence paragraph submitted for review" },
    { day: 12, phase: "High-Density Revision", focus: "Review all recorded errors and reconstruct correct structures.", deliverable: "Clean error log demonstrating logical correction" },
    { day: 14, phase: "Mom's Official Diagnostic", focus: "Mom hosts an official review test of the chapter. Evaluation of results.", deliverable: "Demonstration of true mastery and high grade" },
  ];

  const toggleAgreement = (index: number) => {
    const next = [...agreedGoals];
    next[index] = !next[index];
    setAgreedGoals(next);
  };

  const allAgreed = agreedGoals.every(g => g === true) && childName.trim().length > 1 && momName.trim().length > 1;

  const handleSign = () => {
    if (allAgreed) {
      setSigned(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const currentDayData = dayMilestones.find(m => m.day === selectedDay) || dayMilestones[0];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 lg:p-10 max-w-5xl mx-auto my-12" id="experiment-charter-card">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 text-xs px-3 py-1 rounded-full font-bold border border-amber-100 mb-3">
          <HeartHandshake className="w-3.5 h-3.5" /> Shared Responsibility Charter
        </span>
        <h3 className="text-2xl lg:text-3xl font-bold font-sans text-slate-800 tracking-tight">
          My Proposed 2-Week Trial Challenge
        </h3>
        <p className="text-slate-500 mt-2 text-sm lg:text-base">
          Mom, let's establish a formal covenant. Let's test this system for exactly two weeks. If my performance or mastery declines, we will immediately return to your system.
        </p>
      </div>

      {/* Responsibility Division Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Mom's Control */}
        <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-800"></div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span> Mom's Sovereign Domain (Goal Control)
          </h4>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            You hold absolute sovereignty over the endpoints, standards, and checking. You define the destination.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
              <span>Define the chapter target (e.g., "Master grammar chapter 4 by Sunday").</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
              <span>Set daily study block quantity requirements (e.g., "25 minutes per day").</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
              <span>Administer checking diagnostics and test assessments at any time.</span>
            </li>
          </ul>
        </div>

        {/* My Control */}
        <div className="bg-amber-50/20 p-5 rounded-2xl border border-amber-100/35 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500"></div>
          <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> My Sovereign Domain (Process Control)
          </h4>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            I hold responsibility over how I climb the mountain, which methods I deploy, and my study schedule timing.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Design the sequence of study (e.g., verbs first, then nouns, then assembly).</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Select memorization and revision techniques (active recall, visual mind maps).</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Control precise hour blocks (e.g., study at 4:00 PM when my focus is peak).</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 2-Week Timeline Interactive Selector */}
      <div className="bg-slate-50/30 p-6 rounded-2xl border border-slate-100 mb-10">
        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-4">
          <Calendar className="w-4.5 h-4.5 text-amber-500" /> Interactive Trial Timeline Map
        </h4>
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 border-b border-slate-100">
          {dayMilestones.map((milestone) => (
            <button
              key={milestone.day}
              id={`timeline-day-btn-${milestone.day}`}
              onClick={() => setSelectedDay(milestone.day)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedDay === milestone.day
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50"
              }`}
            >
              Day {milestone.day}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -5 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
          >
            <div className="md:col-span-4 bg-white p-4 rounded-xl border border-slate-100 text-center">
              <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Trial Milestone</span>
              <span className="text-3xl font-extrabold text-slate-800 block my-1">Day {currentDayData.day}</span>
              <span className="text-2xs bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full border border-amber-100 font-bold">
                {currentDayData.phase}
              </span>
            </div>
            <div className="md:col-span-8 space-y-2">
              <div>
                <span className="text-3xs font-mono uppercase text-slate-400 font-bold block">Study Focus</span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{currentDayData.focus}</p>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <span className="text-3xs font-mono uppercase text-emerald-600 font-bold block">Tangible Evidence (My Proof)</span>
                <p className="text-xs text-emerald-800 font-semibold flex items-center gap-1">
                  <span>✨</span> {currentDayData.deliverable}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Signable Charter Form */}
      <div className="bg-amber-50/20 p-6 rounded-3xl border border-amber-200/40 relative overflow-hidden">
        <h4 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-4">
          <Signature className="w-5 h-5 text-amber-600" /> Digital Sign-off Agreement
        </h4>

        {!signed ? (
          <div className="space-y-6">
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Mom, to verify that we are entering this trial with mutual maturity, please check the formal conditions below, fill in our names, and sign to begin.
            </p>

            {/* Checkable Rules */}
            <div className="space-y-3">
              {[
                "We both agree that Arabic learning is deeply important and non-negotiable.",
                "The target goal and required time-blocks remain defined by Mom.",
                "I will actively design and execute my study method and daily scheduling blocks.",
                "If my mastery or check-up test results fall below standard, I will immediately return to Mom's system."
              ].map((term, idx) => (
                <label
                  key={idx}
                  id={`covenant-rule-label-${idx}`}
                  className="flex items-start gap-3 cursor-pointer select-none text-xs text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={agreedGoals[idx]}
                    onChange={() => toggleAgreement(idx)}
                    className="mt-0.5 rounded text-amber-600 focus:ring-amber-500"
                  />
                  <span>{term}</span>
                </label>
              ))}
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-3xs font-mono uppercase text-slate-400 font-bold mb-1">
                  Child's Name (Promise of Responsibility)
                </label>
                <input
                  id="child-signature-input"
                  type="text"
                  placeholder="Enter your name"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs focus:ring-1 focus:ring-slate-800 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-3xs font-mono uppercase text-slate-400 font-bold mb-1">
                  Mom's Name (Covenant of Trust)
                </label>
                <input
                  id="mom-signature-input"
                  type="text"
                  placeholder="Enter Mom's name"
                  value={momName}
                  onChange={(e) => setMomName(e.target.value)}
                  className="w-full bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs focus:ring-1 focus:ring-slate-800 focus:outline-none"
                />
              </div>
            </div>

            {/* Button */}
            <button
              id="sign-covenant-btn"
              onClick={handleSign}
              disabled={!allAgreed}
              className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                allAgreed
                  ? "bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
              }`}
            >
              <FileText className="w-4 h-4 text-amber-400" /> Commit and Launch Trial Experiment
            </button>
            {!allAgreed && (
              <p className="text-[10px] text-slate-400 text-center">
                * Please agree to all 4 clauses and enter both names to validate the document.
              </p>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 space-y-4"
          >
            <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-200">
              <Sparkles className="w-8 h-8 fill-emerald-100 animate-spin-slow" />
            </div>
            <h4 className="font-serif font-extrabold text-2xl text-slate-850 tracking-tight">
              The Arabic Study Independence Covenant is Active!
            </h4>
            <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
              Congratulations, <span className="font-bold text-slate-800">{childName}</span> and <span className="font-bold text-slate-800">{momName}</span>. 
              This digital charter logs our mutual agreements. The two-week independence experiment is officially signed on this day.
            </p>

            <div className="bg-white/80 p-6 rounded-2xl border border-amber-200/50 max-w-md mx-auto text-left font-serif space-y-4 shadow-xs">
              <div className="text-center border-b border-slate-100 pb-3">
                <span className="uppercase text-3xs font-mono font-bold tracking-widest text-amber-700">Official Charter Certificate</span>
              </div>
              <div className="text-xs space-y-2 text-slate-700">
                <p>📝 <span className="font-sans font-bold text-3xs uppercase tracking-wider text-slate-400">AGREEMENT:</span> 2-Week Autonomous Learning Trial</p>
                <p>🎯 <span className="font-sans font-bold text-3xs uppercase tracking-wider text-slate-400">STANDARDS:</span> Goals, blocks, and diagnostics remain defined by {momName}.</p>
                <p>🛠️ <span className="font-sans font-bold text-3xs uppercase tracking-wider text-slate-400">PROCESS:</span> Schedule, techniques, and method ownership managed by {childName}.</p>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between text-2xs font-sans italic text-slate-500 font-semibold">
                <span>Signature: {childName}</span>
                <span>Signature: {momName}</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
              <button
                onClick={() => setSigned(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-3 py-2 cursor-pointer"
              >
                Edit Agreement Terms
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
