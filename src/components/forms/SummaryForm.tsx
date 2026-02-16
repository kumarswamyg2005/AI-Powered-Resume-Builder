import { useState } from "react";
import { useResumeStore } from "../../store/resumeStore";
import { Sparkles, Wand2, AlertCircle, Info } from "lucide-react";
import { generateAISummary } from "../../utils/aiHelper";
import toast from "react-hot-toast";
import AILoadingAnimation from "../animations/AILoadingAnimation";

const SummaryForm = () => {
  const { resumeData, updateSummary } = useResumeStore();
  const [isGenerating, setIsGenerating] = useState(false);

  // Analyze what's missing (at least name AND one of experience, education, or skills)
  const getMissingInfo = () => {
    const missing: string[] = [];
    if (!resumeData.personalInfo.fullName) missing.push("name");
    // Only require at least one of experience, education, or skills
    if (
      resumeData.experience.length === 0 &&
      resumeData.education.length === 0 &&
      resumeData.skills.length === 0
    ) {
      missing.push("work experience, education, or skills");
    }
    return missing;
  };

  const missingInfo = getMissingInfo();
  const hasEnoughData =
    resumeData.personalInfo.fullName &&
    (resumeData.experience.length > 0 ||
      resumeData.education.length > 0 ||
      resumeData.skills.length > 0);

  // Generate smart placeholder
  const getSmartPlaceholder = () => {
    if (missingInfo.length === 0) {
      return "Your professional summary will appear here. Click 'AI Generate' to create one automatically!";
    }

    const suggestions: string[] = [];

    if (!resumeData.personalInfo.fullName) {
      suggestions.push("📝 Add your name in Personal Info");
    }
    if (
      resumeData.experience.length === 0 &&
      resumeData.education.length === 0 &&
      resumeData.skills.length === 0
    ) {
      suggestions.push(
        "💼 Add work experience, 🎓 education, or 🛠️ skills so AI can generate a summary!",
      );
    }

    return `AI needs more information! Please add:\n\n${suggestions.join("\n")}\n\nThe more details you provide, the better your AI-generated summary will be!`;
  };

  // Generate summary with user data context
  const getUserDataSummary = () => {
    const { personalInfo, experience, education, skills } = resumeData;
    const expYears = experience.length;

    return {
      name: personalInfo.fullName,
      experience: expYears,
      skills: skills.flatMap((s) => s.skills).slice(0, 5),
      education: education[0]?.degree || "",
    };
  };

  const handleAIGenerate = async () => {
    if (!hasEnoughData) {
      toast.error(`Please add missing information: ${missingInfo.join(", ")}`, {
        duration: 4000,
      });
      return;
    }

    setIsGenerating(true);

    try {
      const summary = await generateAISummary(resumeData);
      updateSummary(summary);
      setIsGenerating(false);
      toast.success(
        "AI summary generated based on your experience and skills!",
      );
    } catch (error) {
      setIsGenerating(false);
      toast.error("Failed to generate summary. Please try again.");
      console.error("AI Generation Error:", error);
    }
  };

  return (
    <>
      {/* AI Loading Animation */}
      <AILoadingAnimation
        isVisible={isGenerating}
        userData={getUserDataSummary()}
      />

      <div className="space-y-6">
        {/* Student Tip */}
        <div className="glass-effect rounded-lg p-4 bg-blue-500/10 border border-blue-500/20">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400" />
            💡 For Students
          </h4>
          <p className="text-sm text-white/70">
            No work experience yet? No problem! Fill in your{" "}
            <strong>education</strong>, <strong>skills</strong>, and{" "}
            <strong>projects</strong> first. The AI will create a summary
            highlighting your academic achievements and potential.
          </p>
        </div>

        {/* Missing Info Warning */}
        {missingInfo.length > 0 && (
          <div className="glass-effect rounded-lg p-4 bg-yellow-500/10 border border-yellow-500/30">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-semibold text-yellow-400 mb-1">
                  AI Needs More Information
                </h4>
                <p className="text-sm text-white/70 mb-3">
                  Add your name and at least one of work experience, education,
                  or skills for the best AI-generated summary.
                </p>
                <ul className="space-y-1 text-sm">
                  {!resumeData.personalInfo.fullName && (
                    <li className="flex items-center gap-2 text-white/60">
                      <span className="text-yellow-400">•</span>
                      <span>
                        <strong>Personal Info:</strong> Your name and contact
                        details
                      </span>
                    </li>
                  )}
                  {resumeData.experience.length === 0 &&
                    resumeData.education.length === 0 &&
                    resumeData.skills.length === 0 && (
                      <li className="flex items-center gap-2 text-white/60">
                        <span className="text-yellow-400">•</span>
                        <span>
                          <strong>Experience / Education / Skills:</strong> Add
                          at least one so AI can generate a summary
                        </span>
                      </li>
                    )}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <p className="text-white/70">
            Write a brief professional summary (2-3 sentences) highlighting your
            key qualifications
          </p>
          <button
            onClick={handleAIGenerate}
            disabled={isGenerating || !hasEnoughData}
            className={`btn-secondary py-2 px-4 flex items-center gap-2 ${
              !hasEnoughData ? "opacity-50 cursor-not-allowed" : ""
            }`}
            title={
              !hasEnoughData
                ? "Add more information first"
                : "Generate AI summary"
            }
          >
            {isGenerating ? (
              <>
                <Wand2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI Generate
              </>
            )}
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            Professional Summary
            {missingInfo.length > 0 && (
              <Info className="w-4 h-4 text-yellow-400" />
            )}
          </label>
          <textarea
            value={resumeData.summary}
            onChange={(e) => updateSummary(e.target.value)}
            placeholder={
              missingInfo.length > 0
                ? getSmartPlaceholder()
                : "Experienced software engineer with 5+ years in full-stack development..."
            }
            rows={6}
            className="input-field resize-none"
          />
          <div className="mt-2 text-sm text-white/50">
            {resumeData.summary.length} / 500 characters
          </div>
        </div>

        <div className="glass-effect rounded-lg p-4 bg-blue-500/10 border border-blue-500/20">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            AI-Powered Summary
          </h4>
          <ul className="space-y-1 text-sm text-white/70">
            <li>• AI analyzes YOUR actual experience, education, and skills</li>
            <li>
              • Generates personalized, professional summary based on your data
            </li>
            <li>• Uses industry-standard language and ATS-friendly keywords</li>
            <li>• Fill in more sections for better AI results</li>
          </ul>
        </div>

        <div className="glass-effect rounded-lg p-4 bg-green-500/10 border border-green-500/20">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-green-400" />
            Tips for a great summary:
          </h4>
          <ul className="space-y-1 text-sm text-white/70">
            <li>• Highlight your years of experience</li>
            <li>• Mention your key skills and expertise</li>
            <li>• Include notable achievements or certifications</li>
            <li>• Keep it concise and impactful</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default SummaryForm;
