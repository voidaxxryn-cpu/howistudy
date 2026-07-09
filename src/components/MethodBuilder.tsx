import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hammer, RotateCcw, HelpCircle, Check, Info, Sparkles, Play } from "lucide-react";

interface WordBlock {
  id: string;
  text: string;
  english: string;
  role: string;
  vowel: string;
  vowelMarker: string;
  color: string;
}

export default function MethodBuilder() {
  const [selectedTopic, setSelectedTopic] = useState<"verbal" | "nominal">("verbal");
  const [builderSlot, setBuilderSlot] = useState<(WordBlock | null)[]>([null, null, null, null]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);

  const verbalBlocks: WordBlock[] = [
    {
      id: "verb",
      text: "ذَهَبَ",
      english: "Went (Verb)",
      role: "Action Verb (Fi'l)",
      vowel: "Fathah (-a)",
      vowelMarker: "َ",
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-900"
    },
    {
      id: "subject",
      text: "مُحَمَّدٌ",
      english: "Muhammad (Subject)",
      role: "Subject (Faa'il) - ALWAYS Marfoo'!",
      vowel: "Tanween Dammah (-un)",
      vowelMarker: "ٌ",
      color: "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-900"
    },
    {
      id: "prep",
      text: "إِلَى",
      english: "To (Preposition)",
      role: "Harf Jarr (Connector)",
      vowel: "Sukun (Silent)",
      vowelMarker: "",
      color: "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-900"
    },
    {
      id: "object",
      text: "الْمَدْرَسَةِ",
      english: "The School (Object)",
      role: "Noun after preposition - ALWAYS Majroor!",
      vowel: "Kasrah (-i)",
      vowelMarker: "ِ",
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-900"
    }
  ];

  // Helper to check solution
  const checkSentence = () => {
    // Correct sequence for verbal sentence: Verb -> Subject -> Prep -> Object
    const currentIds = builderSlot.map(slot => slot?.id);
    const expected = ["verb", "subject", "prep", "object"];
    
    // Check if empty slot exists
    if (builderSlot.some(slot => slot === null)) {
      setErrorMessage("Please fill all 4 slots first!");
      setIsSuccess(false);
      return;
    }

    const isCorrect = currentIds.every((id, idx) => id === expected[idx]);
    if (isCorrect) {
      setIsSuccess(true);
      setErrorMessage(null);
    } else {
      setErrorMessage("Grammar Logic Mismatch! The subject (Faa'il) should follow the verb, and the prepositional object goes at the end.");
      setIsSuccess(false);
    }
  };

  const handlePlaceBlock = (block: WordBlock) => {
    // Find first empty slot
    const emptyIndex = builderSlot.findIndex(slot => slot === null);
    if (emptyIndex !== -1) {
      const newSlots = [...builderSlot];
      newSlots[emptyIndex] = block;
      setBuilderSlot(newSlots);
      setErrorMessage(null);
    }
  };

  const handleRemoveBlock = (index: number) => {
    const newSlots = [...builderSlot];
    newSlots[index] = null;
    setBuilderSlot(newSlots);
    setIsSuccess(false);
    setErrorMessage(null);
  };

  const handleReset = () => {
    setBuilderSlot([null, null, null, null]);
    setIsSuccess(false);
    setErrorMessage(null);
    setShowExplanation(null);
  };

  return (
    <div className="bg-slate-50/60 rounded-3xl border border-slate-100 p-6 lg:p-10 max-w-5xl mx-auto my-12" id="method-builder-card">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side: Argument and Instruction */}
        <div className="lg:w-5/12 space-y-5">
          <span className="bg-amber-100 text-amber-900 text-xs px-3 py-1 rounded-full font-bold">
            Interactive Grammar Sandbox
          </span>
          <h3 className="text-2xl lg:text-3xl font-bold font-sans text-slate-800 tracking-tight leading-tight">
            How My Brain Sees Grammar: As a Logical Puzzle
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Instead of copying down abstract charts of grammatical terms, my brain learns rules instantly when I can handle them like lego components or programming modules.
          </p>
          <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 text-xs">
            <h4 className="font-bold text-slate-700 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-amber-500" /> Let's Observe Al-Jumlah Al-Fi'liyyah:
            </h4>
            <ul className="space-y-2 text-slate-500">
              <li>• A Arabic verbal sentence starts with a <span className="text-blue-600 font-semibold">Verb (Fi'l)</span>.</li>
              <li>• The <span className="text-emerald-600 font-semibold">Subject (Faa'il)</span> follows, which takes a nominative case ending (Marfoo' with double dammah <span className="font-mono">ٌ</span>).</li>
              <li>• Connectors like <span className="text-amber-600 font-semibold">Prepositions</span> come next.</li>
              <li>• The noun following a preposition must be <span className="text-purple-600 font-semibold">Genitive (Majroor)</span> with a kasrah (<span className="font-mono">ِ</span>).</li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 italic">
            Drag/click the blocks on the right in order to assemble a grammatically sound verbal sentence. Let's see how fast my brain "compiles" it!
          </p>
        </div>

        {/* Right Side: Block Assembly Lab */}
        <div className="lg:w-7/12 w-full bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <span className="font-semibold text-sm text-slate-700">Sentence Builder Lab</span>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors bg-slate-50 hover:bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Interactive Playground Slots */}
          <div>
            <span className="block text-2xs uppercase tracking-wider text-slate-400 font-bold mb-2">
              Assembly Line (Drop Target)
            </span>
            <div className="grid grid-cols-4 gap-2 md:gap-3">
              {builderSlot.map((slot, index) => (
                <div
                  key={index}
                  onClick={() => slot && handleRemoveBlock(index)}
                  className={`h-24 md:h-28 rounded-xl border flex flex-col justify-between p-2.5 transition-all text-center relative cursor-pointer group ${
                    slot
                      ? `${slot.color} border-dashed`
                      : "bg-slate-50/80 border-slate-100 hover:bg-slate-100/50 flex items-center justify-center border-2 border-dashed"
                  }`}
                >
                  {slot ? (
                    <>
                      <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-3xs opacity-0 group-hover:opacity-100 transition-opacity">
                        ×
                      </span>
                      <span className="text-3xs uppercase tracking-wider text-slate-400 block">Slot {index + 1}</span>
                      <span className="text-lg md:text-xl font-bold font-serif my-auto block">{slot.text}</span>
                      <span className="text-4xs truncate text-slate-500 block">{slot.english.split(" ")[0]}</span>
                    </>
                  ) : (
                    <span className="text-2xs text-slate-400 font-medium font-mono">[{index + 1}] Empty</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Available Lego Blocks */}
          <div>
            <span className="block text-2xs uppercase tracking-wider text-slate-400 font-bold mb-2">
              Available Blocks (Lego Components)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {verbalBlocks.map((block) => {
                const isPlaced = builderSlot.some(slot => slot?.id === block.id);
                return (
                  <button
                    key={block.id}
                    onClick={() => !isPlaced && handlePlaceBlock(block)}
                    disabled={isPlaced}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      isPlaced
                        ? "bg-slate-50 border-slate-100 text-slate-300 pointer-events-none line-through"
                        : `${block.color} shadow-sm active:scale-95`
                    }`}
                  >
                    <span className="block text-lg font-bold font-serif mb-0.5">{block.text}</span>
                    <span className="block text-3xs text-slate-500 font-medium">{block.english}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Trigger and Error Displays */}
          <div className="pt-2">
            {!isSuccess ? (
              <button
                onClick={checkSentence}
                className="w-full bg-slate-900 text-white hover:bg-slate-800 transition-colors py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Hammer className="w-4 h-4 text-amber-300" /> Compile and Validate Rules
              </button>
            ) : (
              <div className="bg-emerald-50 text-emerald-900 border border-emerald-100 p-4 rounded-xl flex items-start gap-3">
                <div className="bg-emerald-500 text-white rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-1.5">
                    Compilation Succeeded! <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                  </h4>
                  <p className="text-xs text-emerald-800 leading-relaxed mt-1">
                    "ذهبَ محمدٌ إلى المدرسةِ" is perfect! Look how the double dammah nominative ending on "محمدٌ" (Subject) matches the action verb, and the school "المدرسةِ" takes a genitive kasrah due to the preceding preposition. 
                  </p>
                  <p className="text-2xs text-emerald-600 mt-2 font-mono">
                    💡 Retention Estimate: 98% (Learned through interactive assembly)
                  </p>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="mt-3 bg-red-50 text-red-900 border border-red-100 p-3 rounded-xl text-xs flex gap-2">
                <span className="font-bold text-red-600 shrink-0">⚠️ Error:</span>
                <p>{errorMessage}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
