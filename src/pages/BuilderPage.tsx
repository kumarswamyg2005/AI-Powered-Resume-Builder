import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Eye,
  Sparkles,
  FileText,
  PanelRightClose,
  PanelRightOpen,
  Wand2,
  Search,
  Upload,
  Save,
  CheckCircle2,
} from "lucide-react";
import { useResumeStore } from "../store/resumeStore";
import { getTemplateById } from "../data/templates";
import PersonalInfoForm from "../components/forms/PersonalInfoForm";
import SummaryForm from "../components/forms/SummaryForm";
import ExperienceForm from "../components/forms/ExperienceForm";
import EducationForm from "../components/forms/EducationForm";
import SkillsForm from "../components/forms/SkillsForm";
import ProjectsForm from "../components/forms/ProjectsForm";
import ResumePreview from "../components/preview/ResumePreview";
import OptimizationModal from "../components/modals/OptimizationModal";
import JobDescriptionModal from "../components/modals/JobDescriptionModal";
import ATSScoreWidget from "../components/ATSScoreWidget";
import { exportToPDF, downloadJSON } from "../utils/pdfExport";
import { optimizeEntireResume } from "../utils/aiHelper";
import { ResumeData } from "../types/resume";
import toast from "react-hot-toast";

const BuilderPage = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const {
    resumeData,
    selectedTemplate,
    setSelectedTemplate,
    setResumeData,
    importResumeData,
    lastSaved,
  } = useResumeStore();
  const [showPreview, setShowPreview] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("personal");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showOptimizationModal, setShowOptimizationModal] = useState(false);
  const [showJobDescModal, setShowJobDescModal] = useState(false);
  const [optimizationSteps, setOptimizationSteps] = useState<
    Array<{
      id: string;
      label: string;
      status: "pending" | "processing" | "completed";
      description?: string;
    }>
  >([]);
  const importInputRef = useRef<HTMLInputElement>(null);

  const template = getTemplateById(templateId || "chronological");

  // Set selected template when templateId changes
  useEffect(() => {
    if (templateId && templateId !== selectedTemplate) {
      setSelectedTemplate(templateId as any);
    }
  }, [templateId]);

  const sections = [
    { id: "personal", label: "Personal Info", component: PersonalInfoForm },
    { id: "experience", label: "Experience", component: ExperienceForm },
    { id: "education", label: "Education", component: EducationForm },
    { id: "skills", label: "Skills", component: SkillsForm },
    { id: "projects", label: "Projects", component: ProjectsForm },
    { id: "summary", label: "Summary", component: SummaryForm },
  ];

  const handleExport = async () => {
    const loadingToast = toast.loading("Generating PDF...");
    try {
      await exportToPDF(resumeData);
      toast.dismiss(loadingToast);
      toast.success("Resume downloaded successfully!");
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Failed to export resume");
      console.error(error);
    }
  };

  const handleDownloadJSON = () => {
    downloadJSON(resumeData);
    toast.success("Resume data exported as JSON!");
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as ResumeData;
        // Basic shape validation
        if (!parsed.personalInfo || !Array.isArray(parsed.experience)) {
          throw new Error("Invalid resume JSON format");
        }
        importResumeData(parsed);
        toast.success("Resume imported successfully!");
      } catch {
        toast.error("Invalid JSON file. Please export from this app first.");
      }
    };
    reader.readAsText(file);
    // Reset input so the same file can be re-imported if needed
    e.target.value = "";
  };

  const handleAIOptimize = async () => {
    const hasExperience = resumeData.experience.length > 0;
    const hasEducation = resumeData.education.length > 0;

    if (!resumeData.personalInfo.fullName) {
      toast.error("Please fill in your name first!");
      return;
    }

    if (!hasExperience && !hasEducation) {
      toast.error(
        "Please fill in at least your education (for students) or work experience!",
      );
      return;
    }

    const initialSteps = [
      { id: "skills", label: "Organizing Skills", status: "pending" as const },
      { id: "summary", label: "Generating Summary", status: "pending" as const },
    ];

    if (hasExperience) {
      initialSteps.push({
        id: "experience",
        label: "Enhancing Work Experience",
        status: "pending" as const,
      });
    }

    initialSteps.push({
      id: "final",
      label: "Final Polish",
      status: "pending" as const,
    });

    setOptimizationSteps(initialSteps);
    setShowOptimizationModal(true);
    setIsOptimizing(true);

    try {
      const optimizedData = await optimizeEntireResume(
        resumeData,
        (stepId, status, description) => {
          setOptimizationSteps((prev) =>
            prev.map((step) =>
              step.id === stepId ? { ...step, status, description } : step,
            ),
          );
        },
      );

      setResumeData(optimizedData);

      if (!showPreview) setShowPreview(true);
    } catch (error) {
      setShowOptimizationModal(false);
      toast.error("Failed to optimize resume. Please try again.");
      console.error(error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const ActiveComponent = sections.find((s) => s.id === activeSection)?.component;

  // Auto-save indicator: show "Saved" briefly after lastSaved changes
  const [showSaved, setShowSaved] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!lastSaved) return;
    setShowSaved(true);
    if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    savedTimerRef.current = setTimeout(() => setShowSaved(false), 2000);
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    };
  }, [lastSaved]);

  return (
    <div className="min-h-screen">
      {/* Hidden file input for JSON import */}
      <input
        ref={importInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportJSON}
        className="hidden"
      />

      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-white/10">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/templates")}
                className="btn-secondary py-2 px-4 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <span className="font-semibold hidden sm:inline">{template?.name}</span>
              </div>

              {/* Auto-save indicator */}
              <AnimatePresence>
                {showSaved && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="hidden sm:flex items-center gap-1 text-xs text-accent font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Saved
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2">
              {/* Job Description Analyzer */}
              <button
                onClick={() => setShowJobDescModal(true)}
                className="btn-secondary py-2 px-3 flex items-center gap-2"
                title="Analyze Job Description"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:inline text-sm">JD Analyzer</span>
              </button>

              {/* Import JSON */}
              <button
                onClick={() => importInputRef.current?.click()}
                className="btn-secondary py-2 px-3 flex items-center gap-2"
                title="Import resume from JSON"
              >
                <Upload className="w-4 h-4" />
                <span className="hidden md:inline text-sm">Import</span>
              </button>

              {/* Download JSON */}
              <button
                onClick={handleDownloadJSON}
                className="btn-secondary py-2 px-3 flex items-center gap-2"
                title="Download resume data as JSON"
              >
                <Save className="w-4 h-4" />
                <span className="hidden md:inline text-sm">JSON</span>
              </button>

              {/* Toggle preview */}
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="btn-secondary py-2 px-3 flex items-center gap-2"
              >
                {showPreview ? (
                  <>
                    <PanelRightClose className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm">Hide Preview</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm">Show Preview</span>
                  </>
                )}
              </button>

              {/* Export PDF */}
              <button
                onClick={handleExport}
                className="btn-primary py-2 px-4 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 flex h-[calc(100vh-5rem)] relative">
        {/* Left Panel - Forms */}
        <div
          className={`overflow-y-auto p-4 sm:p-6 lg:p-8 transition-all duration-500 ease-in-out
                     ${showPreview ? "w-full lg:w-1/2" : "w-full"}`}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl mx-auto"
          >
            {/* Section Navigation */}
            <div className="glass-effect rounded-xl p-4 mb-6 sticky top-0 z-10">
              <div className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300
                               ${
                                 activeSection === section.id
                                   ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                   : "bg-white/5 hover:bg-white/10"
                               }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ATS Score Widget */}
            <div className="mb-6">
              <ATSScoreWidget resumeData={resumeData} />
            </div>

            {/* AI Optimize Resume Banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-xl p-6 mb-6 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 border border-purple-500/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Wand2 className="w-5 h-5 text-purple-400" />
                    <h3 className="text-lg font-bold text-white">
                      AI-Powered Resume Generator
                    </h3>
                  </div>
                  <p className="text-sm text-white/70 mb-3">
                    Fill in your details then let AI analyze and generate
                    optimized content for your entire resume. Works for
                    students and professionals!
                  </p>
                  <ul className="text-xs text-white/60 space-y-1 mb-3">
                    <li>✓ Intelligently categorizes skills</li>
                    <li>✓ AI-generated summary tailored to your level</li>
                    <li>✓ Optimized bullet points with achievements</li>
                    <li>✓ ATS-friendly keywords and industry language</li>
                  </ul>
                </div>
                <button
                  onClick={handleAIOptimize}
                  disabled={isOptimizing}
                  className="btn-primary px-6 py-3 flex items-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                >
                  {isOptimizing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Optimizing...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" />
                      Generate Best Resume
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Active Form */}
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-effect rounded-xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h2 className="text-2xl font-bold">
                  {sections.find((s) => s.id === activeSection)?.label}
                </h2>
              </div>

              {ActiveComponent && <ActiveComponent />}
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6 mb-8">
              <button
                onClick={() => {
                  const currentIndex = sections.findIndex(
                    (s) => s.id === activeSection,
                  );
                  if (currentIndex > 0) {
                    setActiveSection(sections[currentIndex - 1].id);
                  }
                }}
                disabled={activeSection === "personal"}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => {
                  const currentIndex = sections.findIndex(
                    (s) => s.id === activeSection,
                  );
                  if (currentIndex < sections.length - 1) {
                    setActiveSection(sections[currentIndex + 1].id);
                  }
                }}
                disabled={activeSection === "summary"}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {activeSection === "projects" ? "Complete Summary" : "Next"}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Panel - Preview */}
        <AnimatePresence mode="wait">
          {showPreview && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                opacity: { duration: 0.2 },
              }}
              className="hidden lg:flex flex-col w-1/2 border-l border-white/10 bg-slate-100 fixed right-0 top-20 bottom-0 overflow-hidden"
              style={{ height: "calc(100vh - 5rem)" }}
            >
              {/* Preview Header */}
              <div className="flex-shrink-0 px-6 py-3 border-b border-gray-200 bg-white shadow-sm z-10 sticky top-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 pointer-events-none select-none">
                    <Eye className="w-5 h-5 text-purple-600" />
                    <h3 className="text-base font-semibold text-gray-800">
                      Live Preview
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors z-20"
                    title="Hide Preview"
                  >
                    <PanelRightClose className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-transparent to-gray-200/30 pointer-events-none" />
              </div>

              {/* Scrollable Preview Content */}
              <div
                className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50 relative"
                style={{
                  WebkitOverflowScrolling: "touch",
                  overscrollBehavior: "contain",
                }}
              >
                <div className="p-8 min-h-full">
                  <div className="max-w-4xl mx-auto">
                    <ResumePreview />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <OptimizationModal
        isOpen={showOptimizationModal}
        onClose={() => setShowOptimizationModal(false)}
        steps={optimizationSteps}
        isRunning={isOptimizing}
      />

      <JobDescriptionModal
        isOpen={showJobDescModal}
        onClose={() => setShowJobDescModal(false)}
        resumeData={resumeData}
      />
    </div>
  );
};

export default BuilderPage;
