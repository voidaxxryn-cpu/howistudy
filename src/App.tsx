import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Compass,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Heart,
  Calendar,
  Layers,
  FileText,
  Sliders,
  Check,
  Info,
  Maximize2,
  Minimize2,
  Users
} from "lucide-react";

// Import custom interactive components
import BrainDiagram from "./components/BrainDiagram";
import MethodBuilder from "./components/MethodBuilder";
import MemoryChart from "./components/MemoryChart";
import OwnershipSandbox from "./components/OwnershipSandbox";
import ExperimentCharter from "./components/ExperimentCharter";

export default function App() {
  const [viewMode, setViewMode] = useState<"slideshow" | "document">("slideshow");
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Bind keyboard navigation for slideshow mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "slideshow") return;
      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, currentSlide]);

  const slideContent = [
    {
      id: "cover",
      category: "A Thoughtful Proposal",
      title: "How I Learn Best: Why I Need Responsibility Over My Arabic Learning",
      subtitle: "Mom, I know you want me to succeed. I want the same thing. The only difference is that I want to find the learning system that actually works for my brain.",
      layout: "cover"
    },
    {
      id: "first-thing",
      category: "Section 1: Mutual Agreement",
      title: "The Most Important Thing First",
      subtitle: "Let us clarify the conversation. This is not about avoiding work; it is about choosing the optimal route to success.",
      layout: "first-thing"
    },
    {
      id: "brain",
      category: "Section 2: Cognitive Architecture",
      title: "How My Brain Actually Learns",
      subtitle: "I possess a builder brain. My mind is wired to deconstruct, find rules, and assemble patterns to store knowledge permanently.",
      layout: "brain"
    },
    {
      id: "memorizing",
      category: "Section 3: Retention Science",
      title: "The Difference Between Memorizing and Learning",
      subtitle: "Cramming results in rapid mental decay. Systemic understanding guarantees active, permanent recall.",
      layout: "memorizing"
    },
    {
      id: "autonomy",
      category: "Section 4: The Physics of Motivation",
      title: "Why Controlling Every Step Hinders My Growth",
      subtitle: "When the process is fully dictated, my mind shifts from 'How does this work?' to 'How do I check off the next instruction?'",
      layout: "autonomy"
    },
    {
      id: "ownership",
      category: "Section 5: Intrinsic Drive",
      title: "The Problem is Not Studying — The Problem is Ownership",
      subtitle: "Humans excel when they hold responsibility. I want to develop deep lifelong discipline, not temporary compliance.",
      layout: "ownership"
    },
    {
      id: "alignment",
      category: "Section 6: Where You Are Right",
      title: "What My Mom Is Right About",
      subtitle: "Our goal is identical. I fully respect and agree with your core rules and values.",
      layout: "alignment"
    },
    {
      id: "asking",
      category: "Section 7: The Proposal",
      title: "What I Am Asking For",
      subtitle: "A logical separation of roles: Mom defines the target goal, and I design the learning process to reach it.",
      layout: "asking"
    },
    {
      id: "experiment",
      category: "Section 8: Trial Phase",
      title: "My Proposed 2-Week Experiment",
      subtitle: "Let's launch a scientific trial. I will prove my responsibility, with clear deliverables and progress checks.",
      layout: "experiment"
    },
    {
      id: "beyond",
      category: "Section 9: Lifelong Growth",
      title: "Why This Matters Far Beyond Arabic",
      subtitle: "Learning how to learn is the supreme asset of adulthood. I need to practice self-regulation now while I have your guidance.",
      layout: "beyond"
    },
    {
      id: "closing",
      category: "Final Plea",
      title: "Mom, I Need Your Trust",
      subtitle: "You successfully taught me how to stand. Now, please allow me to practice walking on my own.",
      layout: "closing"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slideContent.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/30 text-slate-900 font-sans selection:bg-amber-100 selection:text-amber-900 overflow-x-hidden antialiased">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Vibe */}
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-50 text-amber-700 p-2 rounded-xl border border-amber-100 shadow-3xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-sans font-bold text-sm tracking-tight text-slate-800">
                How I Learn Best
              </h1>
              <span className="text-[10px] text-slate-400 font-mono block tracking-wide uppercase">
                A Letter of Responsibility
              </span>
            </div>
          </div>

          {/* Core Navigation Toggles */}
          <div className="flex items-center bg-slate-100/85 p-1 rounded-xl border border-slate-200/50">
            <button
              id="view-toggle-slideshow"
              onClick={() => {
                setViewMode("slideshow");
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === "slideshow"
                  ? "bg-white text-slate-850 shadow-xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-600" /> TED-Style Slide Deck
            </button>
            <button
              id="view-toggle-document"
              onClick={() => {
                setViewMode("document");
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === "document"
                  ? "bg-white text-slate-850 shadow-xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-amber-600" /> Premium Essay View
            </button>
          </div>

          {/* Quick Stats indicator */}
          <div className="hidden lg:flex items-center gap-1.5 text-3xs font-mono text-slate-400 uppercase tracking-widest font-bold">
            <span>Goal: Permanent Fluency</span>
          </div>
        </div>
      </header>

      {/* VIEWPORT AREA */}
      <main className="relative">
        <AnimatePresence mode="wait">
          
          {/* 1. SLIDESHOW VIEW MODE */}
          {viewMode === "slideshow" && (
            <motion.div
              key="slideshow-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl mx-auto px-4 py-8 lg:py-16 flex flex-col justify-between min-h-[calc(100vh-140px)]"
            >
              {/* Progress Bar */}
              <div className="w-full bg-slate-100 h-1 rounded-full mb-8 overflow-hidden">
                <div
                  className="bg-amber-500 h-full transition-all duration-300"
                  style={{ width: `${((currentSlide + 1) / slideContent.length) * 100}%` }}
                ></div>
              </div>

              {/* Dynamic Slide Container */}
              <div className="flex-1 flex flex-col justify-center min-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="space-y-8"
                  >
                    {/* Category Label */}
                    <span className="inline-block text-xs font-mono font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100/50">
                      {slideContent[currentSlide].category}
                    </span>

                    {/* COVER LAYOUT */}
                    {slideContent[currentSlide].layout === "cover" && (
                      <div className="space-y-6 max-w-4xl">
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                          {slideContent[currentSlide].title}
                        </h2>
                        <p className="text-slate-600 text-lg md:text-xl font-sans leading-relaxed">
                          {slideContent[currentSlide].subtitle}
                        </p>
                        <div className="pt-6 flex flex-wrap gap-4 items-center text-xs text-slate-500">
                          <span className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200/40">
                            ⏱️ Estimated read time: 6 mins
                          </span>
                          <span className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200/40">
                            💡 Concept: Intrinsic Motivation
                          </span>
                          <button
                            onClick={nextSlide}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-5 rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                          >
                            Begin Presentation <ArrowRight className="w-4 h-4 text-amber-300" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* SECTION 1: FIRST THING FIRST */}
                    {slideContent[currentSlide].layout === "first-thing" && (
                      <div className="space-y-8">
                        <div className="max-w-3xl space-y-4">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                            Before looking at methods, please realize what this request is NOT. I completely agree with your goals. The disagreement is purely about the mechanics of the learning process.
                          </p>
                        </div>

                        {/* Traditional vs My View Table */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                          <div className="bg-white p-6 rounded-2xl border border-red-50 shadow-xs relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-red-400"></div>
                            <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-3">
                              What I am NOT saying:
                            </h3>
                            <ul className="space-y-3.5 text-xs text-slate-600">
                              <li className="flex items-start gap-2.5">
                                <span className="text-red-500 font-bold">❌</span>
                                <span>"I don't want to study Arabic." — I know Arabic is key to our values.</span>
                              </li>
                              <li className="flex items-start gap-2.5">
                                <span className="text-red-500 font-bold">❌</span>
                                <span>"Arabic is useless." — I deeply value classical literature and script.</span>
                              </li>
                              <li className="flex items-start gap-2.5">
                                <span className="text-red-500 font-bold">❌</span>
                                <span>"I want to play Minecraft instead." — This is about my education, not recreation.</span>
                              </li>
                              <li className="flex items-start gap-2.5">
                                <span className="text-red-500 font-bold">❌</span>
                                <span>"I want no rules or discipline." — I seek self-discipline, not chaos.</span>
                              </li>
                            </ul>
                          </div>

                          <div className="bg-white p-6 rounded-2xl border border-emerald-50 shadow-xs relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
                            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
                              What I AM saying:
                            </h3>
                            <ul className="space-y-3.5 text-xs text-slate-700">
                              <li className="flex items-start gap-2.5">
                                <span className="text-emerald-500 font-bold">✅</span>
                                <span className="font-medium">"I want to study Arabic in a way that builds permanent systemic understanding, rather than brief temporary memorization."</span>
                              </li>
                              <li className="flex items-start gap-2.5">
                                <span className="text-emerald-500 font-bold">✅</span>
                                <span className="font-medium">"Studying and controlling the study method are completely different variables."</span>
                              </li>
                              <li className="flex items-start gap-2.5">
                                <span className="text-emerald-500 font-bold">✅</span>
                                <span className="font-medium">"I want to connect grammar to logic, treating it as an beautiful language operating system."</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        {/* Coach Athlete Metaphor block */}
                        <div className="bg-amber-50/45 p-5 rounded-2xl border border-amber-100 max-w-4xl flex items-start gap-4">
                          <span className="text-2xl mt-1 shrink-0">🏃‍♂️</span>
                          <div className="text-xs space-y-1.5">
                            <h4 className="font-bold text-slate-800">The Coach & Athlete Analogy</h4>
                            <p className="text-slate-600 leading-relaxed">
                              A track coach tells an athlete: <span className="font-bold">"You must run a sub-5 minute mile."</span> This is the non-negotiable target. But the athlete is the one running. The athlete chooses what drills prevent their muscle fatigue, how they space their breathing, and what training style fits their body mechanics. The goal stays the same. The route is personalized for success.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SECTION 2: HOW MY BRAIN LEARNS */}
                    {slideContent[currentSlide].layout === "brain" && (
                      <div className="space-y-6">
                        <div className="max-w-3xl space-y-2">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            My brain processes information through a systemic "builder" lens. When I can interactively test patterns, write digital scripts, and construct ideas, I retain them instantly. This diagram illustrates how this operates across subjects.
                          </p>
                        </div>
                        <BrainDiagram />
                      </div>
                    )}

                    {/* SECTION 3: THE MEMORIZING VS LEARNING */}
                    {slideContent[currentSlide].layout === "memorizing" && (
                      <div className="space-y-6">
                        <div className="max-w-3xl space-y-2">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            Let's look at the science. Standard rote copying leads to a steep memory drop (the forgetting curve). When my brain handles grammar rules like a Lego builder, retention remains virtually flat.
                          </p>
                        </div>
                        <MemoryChart />
                        <MethodBuilder />
                      </div>
                    )}

                    {/* SECTION 4: MICROMANAGEMENT */}
                    {slideContent[currentSlide].layout === "autonomy" && (
                      <div className="space-y-6 max-w-4xl">
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                          {slideContent[currentSlide].title}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 items-center">
                          <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                            <p>
                              Mom, when every aspect of my study is managed—when I study, what book to copy, how many rows to fill, what exact exercises to run:
                            </p>
                            <p className="font-semibold text-slate-800">
                              My brain shifts its core goal. It ceases to ask: "How do I understand this grammatical system?"
                            </p>
                            <p className="italic text-amber-700 bg-amber-50 p-3 rounded-xl border border-amber-100">
                              Instead, it asks: "What instruction do I follow next so I can finish this homework sheet and get relief?"
                            </p>
                            <p>
                              I become focused on finishing tasks instead of mastering Arabic. I want to build a mind that craves fluency, not one that checks off boxes.
                            </p>
                          </div>
                          
                          {/* Animated comparison boxes */}
                          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
                            <div className="p-4 rounded-xl bg-red-50/40 border border-red-50">
                              <span className="text-3xs uppercase font-mono tracking-widest text-red-500 font-bold">Under Full Direction:</span>
                              <span className="block text-sm font-bold text-slate-800 mt-1">"The Compliant Worker Mindset"</span>
                              <p className="text-xs text-slate-500 mt-1">I do exactly what's demanded. My creative intelligence goes to sleep. Passive memory dominates.</p>
                            </div>
                            <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-50">
                              <span className="text-3xs uppercase font-mono tracking-widest text-emerald-600 font-bold">Under Independence:</span>
                              <span className="block text-sm font-bold text-slate-800 mt-1">"The System Designer Mindset"</span>
                              <p className="text-xs text-slate-600 mt-1">I search out grammar patterns, analyze endings, and assemble real Arabic sentences because my pride is on the line.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SECTION 5: THE PROBLEM IS NOT STUDYING */}
                    {slideContent[currentSlide].layout === "ownership" && (
                      <div className="space-y-6">
                        <div className="max-w-3xl space-y-2">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            Humans are wired for responsibility. Shifting the ownership of discipline to me doesn't mean I study less—it means I take personal pride in the training. Try adjusting the interactive autonomy gauge below:
                          </p>
                        </div>
                        <OwnershipSandbox />
                      </div>
                    )}

                    {/* SECTION 6: WHAT MY MOM IS RIGHT ABOUT */}
                    {slideContent[currentSlide].layout === "alignment" && (
                      <div className="space-y-8 max-w-4xl">
                        <div className="space-y-4">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            This is not a dispute. This is an alignment. Mom, you have spent years laying down critical truths. I completely agree and submit to these core points:
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { title: "Arabic is Absolutely Critical", desc: "It connects us to classical texts, beautiful architecture, and deep heritage. I value it immensely." },
                            { title: "Consistency is Mandatory", desc: "No human can master language with erratic study. Daily contact is the only way." },
                            { title: "I Need Structure and Practice", desc: "A loose study format fails. I require a firm calendar blocks, grammar repetition, and tests." },
                            { title: "I Cannot Ignore My Responsibilities", desc: "Independence is not an escape hatch to avoid work. It is taking the responsibility to work smarter." }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-3xs flex gap-3">
                              <span className="text-emerald-500 font-extrabold text-base mt-0.5">✓</span>
                              <div className="space-y-1">
                                <h4 className="font-bold text-slate-800 text-xs">{item.title}</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-slate-900 text-white p-6 rounded-2xl text-center space-y-1.5 border border-slate-800">
                          <p className="text-xs font-serif italic text-amber-300">
                            "The argument is never about WHAT we are trying to achieve. The argument is simply about WHO controls the vehicle's mechanics."
                          </p>
                        </div>
                      </div>
                    )}

                    {/* SECTION 7: WHAT I AM ASK FOR */}
                    {slideContent[currentSlide].layout === "asking" && (
                      <div className="space-y-6">
                        <div className="max-w-3xl space-y-2">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            I am asking for a highly rational, balanced partnership. You maintain sovereign authority over the goals and progress checks, and I gain custody over the process and methods.
                          </p>
                        </div>
                        <ExperimentCharter />
                      </div>
                    )}

                    {/* SECTION 8: MY PROPOSED EXPERIMENT */}
                    {slideContent[currentSlide].layout === "experiment" && (
                      <div className="space-y-6">
                        <div className="max-w-3xl space-y-2">
                          <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                            Let's execute a clean 14-day experiment. Read the timeline below, agree to the parameters, and enter our names to digitally sign our covenant.
                          </p>
                        </div>
                        {/* Inline instance of charter to guarantee smooth flow */}
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                          <span className="text-xs text-slate-500 font-mono block text-center mb-2">Scroll or interact directly below to sign:</span>
                          <ExperimentCharter />
                        </div>
                      </div>
                    )}

                    {/* SECTION 9: WHY THIS MATTERS BEYOND ARABIC */}
                    {slideContent[currentSlide].layout === "beyond" && (
                      <div className="space-y-6 max-w-4xl">
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight">
                          {slideContent[currentSlide].title}
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 items-center">
                          <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                            <p className="font-semibold text-slate-800">
                              This proposal represents something far bigger than a single language class. This is about learning how to self-regulate.
                            </p>
                            <p>
                              As I grow older and progress through high school, college, and complex software projects:
                            </p>
                            <ul className="space-y-2 text-xs text-slate-500 list-disc pl-4">
                              <li>• Nobody will stand over my desk to enforce homework sessions.</li>
                              <li>• Nobody will hand-craft daily schedules for my projects.</li>
                              <li>• Nobody will force me to revise difficult engineering concepts.</li>
                            </ul>
                            <p>
                              I need to develop the muscle of <span className="font-bold text-slate-800">self-directed discipline</span> right now, while I still have your loving safety net and active diagnostic checking to guide me.
                            </p>
                          </div>

                          <div className="bg-amber-50/20 p-6 rounded-2xl border border-amber-200/40 space-y-3">
                            <span className="text-3xl">🔑</span>
                            <h4 className="font-bold text-amber-900">The Ultimate Goal of Parenting</h4>
                            <p className="text-xs text-slate-700 leading-relaxed">
                              You aren't just raising a child who can memorize Arabic grammar tables on command. You are raising a self-motivated man who possesses the internal grit, maturity, and structural wisdom to master any discipline on Earth independently.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* CLOSING */}
                    {slideContent[currentSlide].layout === "closing" && (
                      <div className="space-y-8 max-w-3xl mx-auto text-center py-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
                          <Heart className="w-6 h-6 fill-rose-100" />
                        </div>
                        
                        <div className="space-y-4">
                          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-slate-900 tracking-tight">
                            {slideContent[currentSlide].title}
                          </h2>
                          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-sans">
                            Mom, I know you are doing this out of infinite love, care, and the desire to see me succeed. I appreciate every second of sacrifice you have made for my education.
                          </p>
                          <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium">
                            I am not asking you to step away or stop caring. I am asking you to trust me with the steering wheel of the learning process. 
                          </p>
                          <p className="text-slate-600 text-base md:text-lg leading-relaxed italic">
                            "You taught me how to walk. Now, please trust me to practice walking on my own."
                          </p>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 text-xs text-slate-500 max-w-lg mx-auto">
                          I promise I will not abuse this freedom. I seek independence because I want to take absolute ownership of my work. Give me this chance to prove my responsibility.
                        </div>

                        <div className="pt-4">
                          <button
                            id="restart-presentation-btn"
                            onClick={() => setCurrentSlide(0)}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl text-xs transition-colors cursor-pointer"
                          >
                            Review Proposal from Start
                          </button>
                        </div>
                      </div>
                    )}

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Deck Navigation controls */}
              <div className="mt-12 pt-6 border-t border-slate-150 flex items-center justify-between">
                <button
                  id="prev-slide-btn"
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentSlide === 0
                      ? "text-slate-300 pointer-events-none"
                      : "text-slate-600 hover:bg-slate-100 border border-slate-100 bg-white"
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous Section
                </button>

                <div className="hidden sm:flex items-center gap-1">
                  {slideContent.map((_, idx) => (
                    <button
                      key={idx}
                      id={`slide-dot-btn-${idx}`}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        currentSlide === idx ? "w-6 bg-slate-800" : "w-2 bg-slate-200 hover:bg-slate-350"
                      }`}
                    ></button>
                  ))}
                </div>

                <button
                  id="next-slide-btn"
                  onClick={nextSlide}
                  disabled={currentSlide === slideContent.length - 1}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentSlide === slideContent.length - 1
                      ? "text-slate-300 pointer-events-none"
                      : "bg-slate-900 hover:bg-slate-800 text-white shadow-xs"
                  }`}
                >
                  Next Section <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* 2. FULL SCROLLABLE ESSAY/DOCUMENT VIEW MODE */}
          {viewMode === "document" && (
            <motion.div
              key="document-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-6 py-12 lg:py-20 space-y-24"
            >
              {/* Document Cover Title */}
              <section className="space-y-6 text-center max-w-3xl mx-auto border-b border-slate-100 pb-12">
                <span className="inline-block text-xs font-mono font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100/50">
                  A Mature Covenant of Responsibility
                </span>
                <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-slate-900 tracking-tight leading-tight">
                  How I Learn Best: Why I Need Responsibility Over My Arabic Learning
                </h1>
                <p className="text-slate-500 text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
                  Mom, I know you want me to succeed. I want the same thing. The only difference is that I want to find the learning system that actually works for my brain.
                </p>
                <div className="flex justify-center gap-4 text-3xs font-mono text-slate-400 pt-2">
                  <span>WRITTEN WITH DEEP RESPECT & MUTUAL UNDERSTANDING</span>
                </div>
              </section>

              {/* Section 1 */}
              <section className="space-y-6" id="doc-section-1">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">1</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    The Most Important Thing First
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    Before anything, I want you to understand: I am not arguing to escape work. I am not saying that Arabic is unimportant, or that I would rather spend my days playing video games with zero structural boundaries. 
                  </p>
                  <p className="font-semibold text-slate-800">
                    I am saying: I want to study Arabic in a way that creates real, deep understanding, not just temporary memorization.
                  </p>
                  <p>
                    Studying and controlling the method are two completely different variables. A coach can set an athlete's goals and training quotas, but the athlete must have the autonomy to adjust their own physical strides and pacing. The goal is static—the path is personalized for optimal output.
                  </p>
                </div>
                
                {/* Comparison block */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="bg-red-50/15 p-5 rounded-2xl border border-red-50 text-xs">
                    <span className="block font-bold text-red-600 uppercase tracking-wider mb-2">❌ I Am NOT Asking For:</span>
                    <ul className="space-y-2 text-slate-500">
                      <li>• Avoiding study material or homework blocks</li>
                      <li>• Pretending Arabic isn't highly critical</li>
                      <li>• Unlimited screen time without rules</li>
                    </ul>
                  </div>
                  <div className="bg-emerald-50/15 p-5 rounded-2xl border border-emerald-50 text-xs">
                    <span className="block font-bold text-emerald-600 uppercase tracking-wider mb-2">✅ What I AM Asking For:</span>
                    <ul className="space-y-2 text-slate-700 font-medium">
                      <li>• Autonomy over my study schedule and hour blocks</li>
                      <li>• Freedom to utilize logical, active pattern techniques</li>
                      <li>• To treat Arabic as a structural operating system</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section className="space-y-6" id="doc-section-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">2</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    How My Brain Actually Learns
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    My brain is fundamentally a <span className="font-bold text-slate-800">builder brain</span>. I learn best when I can actively experiment, understand core logical systems, identify rules, and apply my knowledge directly to build things. I struggle under rote copying or memorizing static facts with no systemic purpose.
                  </p>
                  <p>
                    Think of how I learn other complex skills:
                  </p>
                  <ul className="space-y-3.5 pl-4 text-xs text-slate-650 list-none">
                    <li>
                      💻 <span className="font-bold text-slate-800">When I learn coding:</span> I don't sit down and memorize every single function in a textbook. I build a real project, run into compilation errors, analyze the console log, and fix the bug. My brain stores the structural logic because I solved the puzzle.
                    </li>
                    <li>
                      📦 <span className="font-bold text-slate-800">When I learn Minecraft redstone physics:</span> I don't look at charts of tick delays. I place blocks, test logic gates, troubleshoot power failures, and watch the system automate.
                    </li>
                    <li>
                      🎥 <span className="font-bold text-slate-800">When I edit videos:</span> I learn through hands-on timing tweaks, keyframing, and grading active visual timelines.
                    </li>
                  </ul>
                  <p>
                    This is exactly how I want to approach Arabic. I want to build sentences like blocks of code.
                  </p>
                </div>
                <BrainDiagram />
              </section>

              {/* Section 3 */}
              <section className="space-y-6" id="doc-section-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">3</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    The Difference Between Memorizing and Learning
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    There are two kinds of knowledge. <span className="font-bold text-red-500">Short-term knowledge</span> is when I memorize a rule yesterday to survive a quiz today, only to have it completely decay tomorrow. <span className="font-bold text-emerald-600">Deep knowledge</span> is when I understand the internal mechanics so thoroughly that I can apply the rules in any context.
                  </p>
                  <p>
                    Under passive copying, we create short-term memory. When we see a rule like <span className="italic">"The subject is always marfoo'..."</span> and simply copy it down 10 times, the brain forgets it within days.
                  </p>
                  <p>
                    But when we see a real sentence: <span className="font-serif font-bold text-slate-800">"ذَهَبَ مُحَمَّدٌ إِلَى الْمَدْرَسَةِ"</span>, and we ask: <span className="font-medium text-slate-800">Why is محمدٌ marked with double dammah? What active role does he play here? Can I substitute Muhammad for another noun and compile my own correct sentence?</span>, my brain locks in the logic forever.
                  </p>
                </div>
                <MemoryChart />
                <MethodBuilder />
              </section>

              {/* Section 4 & 5 */}
              <section className="space-y-6" id="doc-section-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">4</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    Ownership and the Physics of Motivation
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    When every detail of my study is controlled, my brain shifts from active learning to mechanical obedience. I become hyper-focused on completing the pages just to be done, rather than mastering the material.
                  </p>
                  <p>
                    Discipline requires ownership. A person forced to jog counts down every second, wanting the trial to end. An athlete who defines their own schedule and tracks their personal splits pushes through the same physical exhaustion—but they do it because they want to get stronger. The physical work is identical, but ownership completely rewrites the brain's internal drive.
                  </p>
                </div>
                <OwnershipSandbox />
              </section>

              {/* Section 6 */}
              <section className="space-y-6" id="doc-section-6">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">5</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    What My Mom Is Right About
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    Mom, please know that I deeply respect your wisdom. You are 100% right about the core necessities:
                  </p>
                  <ul className="space-y-2.5 pl-4 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Arabic is non-negotiable and foundational to our culture and values.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>No language is mastered without strict daily consistency and active schedules.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>I require structured block sessions to prevent procrastination and build steady momentum.</span>
                    </li>
                  </ul>
                  <p>
                    Our ultimate target is identical. The only variable we are re-allocating is the vehicle controls.
                  </p>
                </div>
              </section>

              {/* Section 7 & 8 */}
              <section className="space-y-6" id="doc-section-7">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">6</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    The Two-Week Independence Covenant
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    I propose a balanced partnership. You maintain sovereign control over the goals and progress checks (the deliverables). I take custody of my study methods and block scheduling. 
                  </p>
                  <p>
                    Let's run a strict 14-day experiment. We both sign our agreement, I run my study plan independently, and if my test results fall behind, we immediately revert to your structure. This protects your expectations completely while giving me a chance to prove my maturity.
                  </p>
                </div>
                <ExperimentCharter />
              </section>

              {/* Section 9 */}
              <section className="space-y-6" id="doc-section-9">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-xs">7</span>
                  <h2 className="text-2xl font-bold text-slate-850 font-sans tracking-tight">
                    Why This Matters Far Beyond Arabic
                  </h2>
                </div>
                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    This is about building the supreme skill of adulthood: <span className="font-bold text-slate-800">self-regulation</span>.
                  </p>
                  <p>
                    As I mature and face complex technical challenges, university schedules, and professional software tasks, nobody will be there to micro-manage my study habits. I must build the neural muscle of self-driven discipline right now, while I still have your active checks, guidance, and safety net.
                </p>
                <p>
                  You are not just raising a child who can fill out Arabic worksheets. You are raising an independent, highly disciplined man who can master any complex field on Earth through focused personal responsibility.
                </p>
                </div>
              </section>

              {/* Final block */}
              <section className="text-center space-y-6 pt-12 border-t border-slate-100 max-w-2xl mx-auto" id="doc-closing">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
                  <Heart className="w-5 h-5 fill-rose-100" />
                </div>
                <h3 className="text-3xl font-serif font-extrabold text-slate-850">
                  Mom, I Need Your Trust
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  I know you do this because you love me. I want to make you proud. Please trust me with this responsibility, let me hold the steering wheel, and let's launch our two-week trial today.
                </p>
                <div className="text-xs text-slate-400 font-mono">
                  THANK YOU FOR ALWAYS CARING FOR MY FUTURE. I LOVE YOU.
                </div>
              </section>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-10 mt-16 text-center text-xs text-slate-400 space-y-1.5">
        <p>
          "Independence does not mean less discipline. It means taking ownership of discipline."
        </p>
        <p className="font-mono text-[10px] text-slate-300">
          Crafted with love, logic, and deep respect • Nunito Display Engine v1.0
        </p>
      </footer>

    </div>
  );
}
