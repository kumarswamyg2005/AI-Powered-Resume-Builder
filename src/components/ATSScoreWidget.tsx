import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import { ResumeData } from "../types/resume";
import { scoreResume, getScoreColor, getScoreLabel } from "../utils/atsScorer";

interface ATSScoreWidgetProps {
  resumeData: ResumeData;
}

const ATSScoreWidget = ({ resumeData }: ATSScoreWidgetProps) => {
  const [expanded, setExpanded] = useState(false);
  const { total, sections } = scoreResume(resumeData);
  const colorClass = getScoreColor(total);
  const label = getScoreLabel(total);

  // Arc SVG params
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (total / 100) * circumference;

  const strokeColor =
    total >= 80
      ? "#4ade80"
      : total >= 60
        ? "#facc15"
        : total >= 40
          ? "#fb923c"
          : "#f87171";

  return (
    <div className="glass-effect rounded-xl border border-white/10 overflow-hidden">
      {/* Header row — always visible */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <span className="font-semibold text-white">ATS Resume Score</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Mini ring */}
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 88 88">
              <circle
                cx="44" cy="44" r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="8"
              />
              <circle
                cx="44" cy="44" r={radius}
                fill="none"
                stroke={strokeColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: "stroke-dashoffset 0.6s ease" }}
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${colorClass}`}>
              {total}
            </span>
          </div>

          <span className={`text-sm font-semibold ${colorClass}`}>{label}</span>

          {expanded
            ? <ChevronUp className="w-4 h-4 text-white/40" />
            : <ChevronDown className="w-4 h-4 text-white/40" />}
        </div>
      </button>

      {/* Expandable breakdown */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-3 border-t border-white/10 pt-4">
              {sections.map((section) => (
                <div key={section.label}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-sm">
                      {section.passed
                        ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        : <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />}
                      <span className="text-white/80">{section.label}</span>
                    </div>
                    <span className="text-xs text-white/50 tabular-nums">
                      {section.score}/{section.max}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(section.score / section.max) * 100}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: section.passed ? "#4ade80" : "#f87171" }}
                    />
                  </div>

                  {/* Feedback */}
                  {!section.passed && (
                    <p className="text-xs text-yellow-400/80 mt-1">{section.feedback}</p>
                  )}
                </div>
              ))}

              {/* Total */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-sm text-white/60">Total ATS Score</span>
                <span className={`text-lg font-bold ${colorClass}`}>{total}/100</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ATSScoreWidget;
