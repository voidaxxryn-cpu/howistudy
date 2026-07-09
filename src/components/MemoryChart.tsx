import React, { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Award, TrendingUp, Info } from "lucide-react";

export default function MemoryChart() {
  const [retentionMode, setRetentionMode] = useState<"compare" | "memorize" | "builder">("compare");
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // Data represents memory retention percentages over 14 days
  const data = [
    { day: 0, memorize: 100, builder: 100, memorizeDesc: "Cramming day: 100% stored", builderDesc: "Pattern unlocked: 100% understood" },
    { day: 1, memorize: 85, builder: 96, memorizeDesc: "Rules begin to blur", builderDesc: "Built dynamic sentence helper" },
    { day: 2, memorize: 65, builder: 94, memorizeDesc: "Vowels forgotten without revision", builderDesc: "Reviewed by active testing" },
    { day: 4, memorize: 40, builder: 90, memorizeDesc: "Grammar feels like random letters", builderDesc: "Built visual vocabulary map" },
    { day: 7, memorize: 20, builder: 88, memorizeDesc: "Almost complete memory decay", builderDesc: "Used grammar in speech challenge" },
    { day: 10, memorize: 12, builder: 87, memorizeDesc: "Only isolated words remain", builderDesc: "Self-assessed with 95% score" },
    { day: 14, memorize: 5, builder: 85, memorizeDesc: "Must study entire material from zero", builderDesc: "Long-term ownership established" },
  ];

  // Helper to convert data points into SVG coordinates
  // Width: 600, Height: 300. Padding: Left 50, Right 20, Top 30, Bottom 40.
  const chartWidth = 600;
  const chartHeight = 300;
  const paddingLeft = 60;
  const paddingRight = 40;
  const paddingTop = 40;
  const paddingBottom = 50;

  const getX = (day: number) => {
    return paddingLeft + (day / 14) * (chartWidth - paddingLeft - paddingRight);
  };

  const getY = (percentage: number) => {
    return chartHeight - paddingBottom - (percentage / 100) * (chartHeight - paddingTop - paddingBottom);
  };

  // Build SVG Paths
  const memorizePoints = data.map((d) => `${getX(d.day)},${getY(d.memorize)}`).join(" ");
  const builderPoints = data.map((d) => `${getX(d.day)},${getY(d.builder)}`).join(" ");

  const hoveredDataPoint = hoveredDay !== null ? data.find(d => d.day === hoveredDay) : null;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 lg:p-10 max-w-5xl mx-auto my-12" id="memory-chart-card">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 text-xs px-3 py-1 rounded-full font-bold border border-rose-100 mb-3">
          <BookOpen className="w-3.5 h-3.5" /> Forgetting Curve Analysis
        </span>
        <h3 className="text-2xl lg:text-3xl font-bold font-sans text-slate-800 tracking-tight">
          The Science of Retention: Memorizing vs. Learning
        </h3>
        <p className="text-slate-500 mt-2 text-sm lg:text-base">
          Why do I study for hours and still feel like I'm starting from scratch? Science shows that forcing memory without ownership causes rapid neural decay.
        </p>
      </div>

      {/* Mode Select Tabs */}
      <div className="flex justify-center gap-2 mb-8">
        <button
          onClick={() => setRetentionMode("compare")}
          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            retentionMode === "compare"
              ? "bg-slate-900 border-slate-900 text-white shadow-xs"
              : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
          }`}
        >
          Compare Side-by-Side
        </button>
        <button
          onClick={() => setRetentionMode("memorize")}
          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            retentionMode === "memorize"
              ? "bg-red-500 border-red-500 text-white shadow-xs"
              : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
          }`}
        >
          Rote Memorization Only
        </button>
        <button
          onClick={() => setRetentionMode("builder")}
          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            retentionMode === "builder"
              ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
              : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
          }`}
        >
          Active Builder Brain Only
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* SVG Chart Container */}
        <div className="lg:col-span-8 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 relative overflow-hidden">
          <div className="w-full overflow-x-auto">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full min-w-[500px] h-auto font-sans">
              {/* Grid Lines */}
              {[0, 25, 50, 75, 100].map((level) => (
                <g key={level}>
                  <line
                    x1={paddingLeft}
                    y1={getY(level)}
                    x2={chartWidth - paddingRight}
                    y2={getY(level)}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingLeft - 10}
                    y={getY(level) + 4}
                    textAnchor="end"
                    className="fill-slate-400 font-mono text-[10px]"
                  >
                    {level}%
                  </text>
                </g>
              ))}

              {/* Day Labels */}
              {data.map((d) => (
                <g key={d.day}>
                  <line
                    x1={getX(d.day)}
                    y1={paddingTop}
                    x2={getX(d.day)}
                    y2={chartHeight - paddingBottom}
                    stroke="#f1f5f9"
                    strokeWidth="1"
                  />
                  <text
                    x={getX(d.day)}
                    y={chartHeight - paddingBottom + 18}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[10px]"
                  >
                    Day {d.day}
                  </text>
                </g>
              ))}

              {/* Rote Memorization curve */}
              {(retentionMode === "compare" || retentionMode === "memorize") && (
                <polyline
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  points={memorizePoints}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300"
                />
              )}

              {/* Builder Method curve */}
              {(retentionMode === "compare" || retentionMode === "builder") && (
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  points={builderPoints}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300"
                />
              )}

              {/* Data points */}
              {data.map((d) => (
                <g key={d.day} className="cursor-pointer" onMouseEnter={() => setHoveredDay(d.day)} onMouseLeave={() => setHoveredDay(null)}>
                  {/* Invisible touch target */}
                  <circle cx={getX(d.day)} cy={getY(50)} r="20" fill="transparent" />

                  {/* Memorize circle */}
                  {(retentionMode === "compare" || retentionMode === "memorize") && (
                    <circle
                      cx={getX(d.day)}
                      cy={getY(d.memorize)}
                      r={hoveredDay === d.day ? "6" : "4"}
                      fill="#ef4444"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  )}

                  {/* Builder circle */}
                  {(retentionMode === "compare" || retentionMode === "builder") && (
                    <circle
                      cx={getX(d.day)}
                      cy={getY(d.builder)}
                      r={hoveredDay === d.day ? "6" : "4"}
                      fill="#10b981"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  )}
                </g>
              ))}

              {/* Axis Line */}
              <line
                x1={paddingLeft}
                y1={chartHeight - paddingBottom}
                x2={chartWidth - paddingRight}
                y2={chartHeight - paddingBottom}
                stroke="#94a3b8"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div className="text-center text-3xs font-mono text-slate-400 mt-2">
            💡 Hover over coordinates to inspect milestones.
          </div>
        </div>

        {/* Legend / Live Stats display */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-3">
              <TrendingUp className="w-4 h-4 text-amber-500" /> Live Data Monitor
            </h4>

            {hoveredDataPoint ? (
              <div className="space-y-4 font-sans text-xs">
                <div>
                  <span className="font-mono text-2xs text-slate-400 block uppercase font-bold">Inspection Point</span>
                  <span className="font-bold text-slate-800 text-sm">Day {hoveredDataPoint.day} of Study Cycle</span>
                </div>

                {(retentionMode === "compare" || retentionMode === "memorize") && (
                  <div className="bg-red-50/55 p-3 rounded-xl border border-red-100/50">
                    <span className="text-red-600 font-bold block text-2xs">MEMORIZING (CONTROLLED): {hoveredDataPoint.memorize}%</span>
                    <span className="text-slate-500 text-3xs italic block mt-0.5">"{hoveredDataPoint.memorizeDesc}"</span>
                  </div>
                )}

                {(retentionMode === "compare" || retentionMode === "builder") && (
                  <div className="bg-green-50/55 p-3 rounded-xl border border-green-100/50">
                    <span className="text-green-600 font-bold block text-2xs">BUILDER STUDY (AUTONOMY): {hoveredDataPoint.builder}%</span>
                    <span className="text-slate-600 text-3xs italic block mt-0.5">"{hoveredDataPoint.builderDesc}"</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-slate-400 text-xs py-8 text-center space-y-2">
                <Info className="w-5 h-5 text-slate-300 mx-auto" />
                <p>Hover over any Day column on the chart to read specific memory state summaries.</p>
              </div>
            )}
          </div>

          <div className="bg-amber-50/45 rounded-2xl p-5 border border-amber-100/30 text-xs space-y-2">
            <h4 className="font-bold text-amber-900">Why this divergence exists:</h4>
            <p className="text-slate-600 leading-relaxed">
              When I memorize passively, knowledge is transient. When I design the lessons, seek out grammatical patterns myself, and solve problems, my brain treats Arabic like code. It gets committed to deep long-term storage instead of fading in 48 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
