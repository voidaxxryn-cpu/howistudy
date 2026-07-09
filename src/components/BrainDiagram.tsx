import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code, Box, Film, Sparkles, Brain, Cpu, Blocks, Search, RefreshCw, Layers } from "lucide-react";

interface BrainFeature {
  id: string;
  title: string;
  icon: React.ReactNode;
  concept: string;
  traditional: string;
  builder: string;
  illustration: string;
  demoTitle: string;
  demoHtml: React.ReactNode;
}

export default function BrainDiagram() {
  const [selectedFeature, setSelectedFeature] = useState<string>("coding");

  const features: BrainFeature[] = [
    {
      id: "coding",
      title: "Coding & Software",
      icon: <Code className="w-5 h-5 text-amber-600" />,
      concept: "How I learned complex programming",
      traditional: "Cramming synthax rules and functions from an open textbook, writing notes over and over.",
      builder: "Building an actual app, getting compilation errors, finding the bug, fixing it. Understanding the logic forever.",
      illustration: "Error 404 -> Code Fixed -> System Mastered",
      demoTitle: "Interactive Code Analogy",
      demoHtml: (
        <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 shadow-inner">
          <div className="flex items-center gap-2 text-slate-500 mb-2 border-b border-slate-800 pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            <span className="text-2xs ml-2 text-slate-400">builder_brain.ts</span>
          </div>
          <p className="text-slate-500">// ❌ TRADITIONAL: Memorize string</p>
          <p className="text-slate-400"><span className="text-red-400">const</span> rule = <span className="text-green-300">"Subject is marfoo'"</span>;</p>
          <p className="text-slate-500 mt-2">// ✅ BUILDER METHOD: Connect parts together</p>
          <p className="text-slate-300">
            <span className="text-blue-400">function</span> <span className="text-yellow-300">buildSentence</span>(subject, verb) &#123;
          </p>
          <p className="text-slate-300 pl-4">
            <span className="text-purple-400">return</span> `$` &#123;verb&#125; `$` &#123;subject + <span className="text-amber-300">"ٌ"</span>&#125;; <span className="text-slate-500">// active ending!</span>
          </p>
          <p className="text-slate-300">&#125;</p>
          <div className="mt-3 bg-slate-800/80 p-2 rounded text-amber-300 border border-amber-900/30 text-2xs">
            💡 Result: My brain stores the active function, not just a static text sentence.
          </div>
        </div>
      ),
    },
    {
      id: "minecraft",
      title: "Minecraft Mechanics",
      icon: <Box className="w-5 h-5 text-amber-600" />,
      concept: "How I master game redstone physics",
      traditional: "Reading wiki pages with raw delay ticks and signal strength formulas.",
      builder: "Placing redstone repeaters, testing limits, seeing signals fail, designing an logic gate by trial-and-error.",
      illustration: "Logic gate testing -> Delay solved -> Automation built",
      demoTitle: "Signal Autonomy Lab",
      demoHtml: (
        <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100 shadow-sm text-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-slate-800">Logic Gate Sandbox</span>
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">Autonomy</span>
          </div>
          <p className="text-xs text-slate-600 mb-3">How my brain processes a system error:</p>
          <div className="grid grid-cols-3 gap-2 text-center text-2xs">
            <div className="bg-red-50 p-2 rounded border border-red-100">
              <span className="block font-bold text-red-600">INPUT FAIL</span>
              <span className="text-slate-500">Repeater signal drops out</span>
            </div>
            <div className="bg-amber-100 p-2 rounded border border-amber-200">
              <span className="block font-bold text-amber-800">INVESTIGATE</span>
              <span className="text-slate-600">Test delay offsets</span>
            </div>
            <div className="bg-green-100 p-2 rounded border border-green-200">
              <span className="block font-bold text-green-700">UNDERSTAND</span>
              <span className="text-slate-600">Perfect logic loops</span>
            </div>
          </div>
          <p className="text-2xs text-slate-500 mt-2 text-center italic">"Because I solved the signal loss myself, I can rebuild this gate from memory 5 years from now."</p>
        </div>
      ),
    },
    {
      id: "creative",
      title: "Video & Design",
      icon: <Film className="w-5 h-5 text-amber-600" />,
      concept: "How I learn cinematography & editing",
      traditional: "Studying standard focal lengths and manual aspect-ratio scaling formulas.",
      builder: "Importing clips, testing keyframes, adjusting timing graphs, matching color grades until it feels cinematic.",
      illustration: "Color curves -> Frame rhythm -> Story connects",
      demoTitle: "The Creative Loop",
      demoHtml: (
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <span className="block font-semibold text-slate-800 text-sm mb-2">Creative Layering</span>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-slate-200 flex items-center justify-center text-2xs font-mono">3</span>
              <div className="h-2 bg-amber-200 rounded w-full"></div>
              <span className="text-2xs text-slate-500 font-mono">Sound fx</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-slate-200 flex items-center justify-center text-2xs font-mono">2</span>
              <div className="h-2 bg-amber-400 rounded w-full"></div>
              <span className="text-2xs text-slate-500 font-mono">Visual grade</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-slate-200 flex items-center justify-center text-2xs font-mono">1</span>
              <div className="h-2 bg-slate-800 rounded w-full"></div>
              <span className="text-2xs text-slate-500 font-mono">Raw timeline</span>
            </div>
          </div>
          <p className="text-2xs text-slate-500 mt-3">By manipulating active visual tracks, I learn structural pacing far deeper than reading about camera theory.</p>
        </div>
      ),
    }
  ];

  const currentFeature = features.find((f) => f.id === selectedFeature) || features[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-6 lg:p-10 max-w-5xl mx-auto my-12" id="brain-diagram-card">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 text-xs px-3 py-1 rounded-full font-semibold border border-amber-100 mb-3">
          <Brain className="w-3.5 h-3.5" /> Core Cognitive Style
        </span>
        <h3 className="text-2xl lg:text-3xl font-bold font-sans text-slate-800 tracking-tight">
          Case Studies of My Brain's Learning Method
        </h3>
        <p className="text-slate-500 mt-2 text-sm lg:text-base">
          My brain does not thrive under rote instruction sheets. In coding, engineering, and digital art, my brain learns through a specific 4-step architecture:
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0">
          {features.map((feature) => (
            <button
              key={feature.id}
              id={`brain-feature-btn-${feature.id}`}
              onClick={() => setSelectedFeature(feature.id)}
              className={`flex-1 lg:flex-initial text-left px-4 py-3.5 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                selectedFeature === feature.id
                  ? "bg-amber-50/55 border-amber-300 text-amber-900 font-semibold shadow-xs"
                  : "bg-slate-50/40 hover:bg-slate-50 border-slate-100 text-slate-600"
              }`}
            >
              <div className={`p-1.5 rounded-lg ${selectedFeature === feature.id ? "bg-white" : "bg-slate-100"}`}>
                {feature.icon}
              </div>
              <span className="text-sm whitespace-nowrap lg:whitespace-normal">{feature.title}</span>
            </button>
          ))}
        </div>

        {/* Comparison Dashboard */}
        <div className="lg:col-span-8 bg-slate-50/50 rounded-2xl border border-slate-100 p-6 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFeature}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-100/50 font-bold">
                  {currentFeature.concept.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Traditional Side */}
                <div className="bg-white rounded-xl p-4 border border-red-50 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
                  <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Traditional Memorization
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {currentFeature.traditional}
                  </p>
                  <div className="mt-4 text-3xs font-mono text-red-400">
                    Retention Cycle: 7-14 Days (Forget Curve)
                  </div>
                </div>

                {/* Builder Side */}
                <div className="bg-white rounded-xl p-4 border border-green-50 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                  <h4 className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active Builder Brain
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                    {currentFeature.builder}
                  </p>
                  <div className="mt-4 text-3xs font-mono text-green-500 font-bold">
                    Retention Cycle: Indefinite (Deep Ownership)
                  </div>
                </div>
              </div>

              {/* Live Analog Preview */}
              <div className="border-t border-slate-100 pt-5 mt-4">
                <h4 className="text-xs font-bold text-slate-500 tracking-wider mb-2.5">
                  {currentFeature.demoTitle}
                </h4>
                {currentFeature.demoHtml}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Unified Process Flow */}
          <div className="mt-6 border-t border-slate-100 pt-4 grid grid-cols-4 gap-2 text-center text-3xs font-mono text-slate-400">
            <div className="flex flex-col items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">1</span>
              <span>Deconstruct</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">2</span>
              <span>Analyze Logic</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">3</span>
              <span>Build Project</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold">4</span>
              <span className="text-amber-800 font-bold">Mastery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
