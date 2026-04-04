import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, CheckCircle2, XCircle, AlertCircle, Sparkles, ClipboardPaste } from "lucide-react";
import { ResumeData } from "../../types/resume";

interface JobDescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
}

interface MatchResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  titleMatch: string | null;
}

/** Extract meaningful keywords from a blob of text */
function extractKeywords(text: string): string[] {
  const stopWords = new Set([
    "the","a","an","and","or","but","in","on","at","to","for","of","with","by",
    "is","are","was","were","be","been","being","have","has","had","do","does",
    "did","will","would","could","should","may","might","must","shall","can",
    "not","no","nor","so","yet","both","either","neither","this","that","these",
    "those","we","you","i","it","he","she","they","our","your","their","its",
    "who","which","what","when","where","how","why","all","any","each","every",
    "more","most","other","some","such","than","then","too","very","just","also",
    "about","above","after","before","between","during","into","through","under",
    "while","as","if","because","although","though","since","until","unless",
    "however","therefore","moreover","furthermore","additionally","responsibilities",
    "role","position","candidate","experience","years","ability","strong","good",
    "excellent","required","preferred","plus","bonus","based","help","work","team",
    "looking","seeking","join","company","organization","environment","culture",
  ]);

  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9#+.\-/ ]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 2 && !stopWords.has(w))
    )
  );
}

/** Get all keywords from a resume */
function getResumeKeywords(data: ResumeData): Set<string> {
  const text = [
    data.summary,
    data.personalInfo.fullName,
    ...data.experience.flatMap((e) => [e.position, e.company, ...e.description]),
    ...data.education.flatMap((e) => [e.degree, e.field, e.school]),
    ...data.skills.flatMap((s) => [s.category, ...s.skills]),
    ...data.projects.flatMap((p) => [p.name, p.description, ...p.technologies]),
  ]
    .join(" ")
    .toLowerCase();
  return new Set(extractKeywords(text));
}

function analyzeMatch(jd: string, resumeData: ResumeData): MatchResult {
  const jdKeywords = extractKeywords(jd);
  const resumeKeywords = getResumeKeywords(resumeData);

  const matched: string[] = [];
  const missing: string[] = [];

  // Prioritise tech/skill-looking keywords (contains digits, dots, or is common tech)
  const techPattern =
    /^(react|vue|angular|node|python|java|typescript|javascript|sql|aws|docker|kubernetes|git|css|html|linux|agile|scrum|rest|api|ci\/cd|devops|figma|sketch|redux|graphql|mongodb|postgresql|machine\s?learning|deep\s?learning|tensorflow|pytorch|scala|golang|rust|swift|kotlin|php|ruby|c\+\+|c#|\.net|spring|django|flask|express|next\.js|tailwind|bootstrap|jenkins|terraform|ansible|azure|gcp|firebase|redis|elasticsearch|kafka|spark|hadoop|tableau|power\s?bi|excel|jira|confluence)$/;

  for (const kw of jdKeywords) {
    const inResume = resumeKeywords.has(kw) ||
      Array.from(resumeKeywords).some((rk) => rk.includes(kw) || kw.includes(rk));
    if (inResume) {
      matched.push(kw);
    } else if (kw.length > 3 && (techPattern.test(kw) || kw.length > 5)) {
      missing.push(kw);
    }
  }

  // Score: percentage of JD keywords found in resume
  const relevantTotal = matched.length + missing.length;
  const score = relevantTotal > 0 ? Math.round((matched.length / relevantTotal) * 100) : 0;

  // Detect job title
  const titleMatch = jd.match(
    /(?:looking for|hiring|seeking|role of|position of|title[:\s]+)\s*([A-Z][a-zA-Z\s]{3,40})/,
  );
  const inferredTitle = titleMatch ? titleMatch[1].trim() : null;

  // Generate suggestions
  const suggestions: string[] = [];
  if (missing.length > 0) {
    suggestions.push(
      `Add these missing keywords to your resume: ${missing.slice(0, 8).join(", ")}.`,
    );
  }
  if (score < 50) {
    suggestions.push(
      "Your resume keyword match is below 50%. Tailor your summary and bullet points to mirror the job description language.",
    );
  }
  if (score >= 70) {
    suggestions.push(
      "Great keyword coverage! Make sure context matches — don't just list keywords, show impact.",
    );
  }
  if (resumeData.summary.length < 100) {
    suggestions.push(
      "Expand your professional summary to include relevant terms from the job description.",
    );
  }
  if (resumeData.experience.length > 0) {
    const avgBullets =
      resumeData.experience.reduce((sum, e) => sum + e.description.filter((d) => d.trim()).length, 0) /
      resumeData.experience.length;
    if (avgBullets < 3) {
      suggestions.push("Add more bullet points per role — aim for 3–5 achievements each.");
    }
  }

  return {
    score,
    matchedKeywords: matched.slice(0, 20),
    missingKeywords: missing.slice(0, 15),
    suggestions,
    titleMatch: inferredTitle,
  };
}

const JobDescriptionModal = ({ isOpen, onClose, resumeData }: JobDescriptionModalProps) => {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = useCallback(() => {
    if (!jd.trim()) return;
    setAnalyzing(true);
    // Small delay for UX feel
    setTimeout(() => {
      setResult(analyzeMatch(jd, resumeData));
      setAnalyzing(false);
    }, 600);
  }, [jd, resumeData]);

  const handleClose = () => {
    onClose();
    setResult(null);
    setJd("");
  };

  const scoreColor =
    result
      ? result.score >= 70
        ? "text-green-400"
        : result.score >= 50
          ? "text-yellow-400"
          : "text-red-400"
      : "";

  const scoreLabel =
    result
      ? result.score >= 70
        ? "Strong Match"
        : result.score >= 50
          ? "Moderate Match"
          : "Weak Match"
      : "";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10">
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-accent" />
                  <div>
                    <h2 className="text-lg font-bold text-white">Job Description Analyzer</h2>
                    <p className="text-xs text-white/50">See how well your resume matches the role</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Paste JD */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2 flex items-center gap-2">
                    <ClipboardPaste className="w-4 h-4" />
                    Paste the Job Description
                  </label>
                  <textarea
                    value={jd}
                    onChange={(e) => setJd(e.target.value)}
                    rows={6}
                    placeholder="Paste the full job description here..."
                    className="input-field resize-none"
                  />
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={!jd.trim() || analyzing}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {analyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Analyze Match
                    </>
                  )}
                </button>

                {/* Results */}
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    {/* Score card */}
                    <div className="glass-effect rounded-xl p-5 bg-white/5 border border-white/10 flex items-center gap-6">
                      <div className="text-center">
                        <div className={`text-5xl font-bold tabular-nums ${scoreColor}`}>
                          {result.score}%
                        </div>
                        <div className={`text-sm font-semibold mt-1 ${scoreColor}`}>{scoreLabel}</div>
                      </div>
                      <div className="flex-1">
                        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.score}%` }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{
                              background:
                                result.score >= 70
                                  ? "linear-gradient(90deg,#4ade80,#22d3ee)"
                                  : result.score >= 50
                                    ? "linear-gradient(90deg,#facc15,#fb923c)"
                                    : "linear-gradient(90deg,#f87171,#fb923c)",
                            }}
                          />
                        </div>
                        {result.titleMatch && (
                          <p className="text-xs text-white/50 mt-2">
                            Detected role: <span className="text-white/80 font-medium">{result.titleMatch}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Matched keywords */}
                    {result.matchedKeywords.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          Keywords Found in Your Resume ({result.matchedKeywords.length})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {result.matchedKeywords.map((kw) => (
                            <span
                              key={kw}
                              className="px-2 py-1 rounded-md text-xs font-medium bg-green-500/15 text-green-300 border border-green-500/20"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Missing keywords */}
                    {result.missingKeywords.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-2 flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-red-400" />
                          Missing Keywords ({result.missingKeywords.length})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {result.missingKeywords.map((kw) => (
                            <span
                              key={kw}
                              className="px-2 py-1 rounded-md text-xs font-medium bg-red-500/15 text-red-300 border border-red-500/20"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggestions */}
                    {result.suggestions.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-2 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-yellow-400" />
                          Tailoring Suggestions
                        </h4>
                        <ul className="space-y-2">
                          {result.suggestions.map((s, i) => (
                            <li
                              key={i}
                              className="text-sm text-white/70 bg-yellow-500/5 border border-yellow-500/15 rounded-lg px-4 py-2"
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default JobDescriptionModal;
