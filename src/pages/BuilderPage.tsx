import { useState } from "react";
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
import { exportToPDF } from "../utils/pdfExport";
import { optimizeEntireResume } from "../utils/aiHelper";
import toast from "react-hot-toast";

const BuilderPage = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const { resumeData, selectedTemplate, setSelectedTemplate, setResumeData } =
    useResumeStore();
  const [showPreview, setShowPreview] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("personal");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showOptimizationModal, setShowOptimizationModal] = useState(false);
  const [optimizationSteps, setOptimizationSteps] = useState<
    Array<{
      id: string;
      label: string;
      status: "pending" | "processing" | "completed";
      description?: string;
    }>
  >([]);

  const template = getTemplateById(templateId || "chronological");

  // Set selected template when templateId changes
  if (templateId && templateId !== selectedTemplate) {
    setSelectedTemplate(templateId as any);
  }

  const sections = [
    { id: "personal", label: "Personal Info", component: PersonalInfoForm },
    { id: "experience", label: "Experience", component: ExperienceForm },
    { id: "education", label: "Education", component: EducationForm },
    { id: "skills", label: "Skills", component: SkillsForm },
    { id: "projects", label: "Projects", component: ProjectsForm },
    { id: "summary", label: "Summary", component: SummaryForm },
  ];

  const handleExport = async () => {
    try {
      toast.loading("Generating PDF...");
      await exportToPDF(resumeData, selectedTemplate);
      toast.success("Resume downloaded successfully!");
    } catch (error) {
      toast.error("Failed to export resume");
      console.error(error);
    }
  };

  const handleAIOptimize = async () => {
    // Check if basic info is filled - allow either experience OR education (for students)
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

    // Initialize optimization steps
    const initialSteps = [
      { id: "skills", label: "Organizing Skills", status: "pending" as const },
      {
        id: "summary",
        label: "Generating Summary",
        status: "pending" as const,
      },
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

      // Show preview panel if hidden
      if (!showPreview) {
        setShowPreview(true);
      }
    } catch (error) {
      setShowOptimizationModal(false);
      toast.error("Failed to optimize resume. Please try again.");
      console.error(error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const ActiveComponent = sections.find(
    (s) => s.id === activeSection,
  )?.component;

  return (
    <div className="min-h-screen">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-white/10">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/templates")}
                className="btn-secondary py-2 px-4 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <div className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-purple-400" />
                <span className="font-semibold">{template?.name}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="btn-secondary py-2 px-4 flex items-center gap-2"
              >
                {showPreview ? (
                  <>
                    <PanelRightClose className="w-4 h-4" />
                    <span className="hidden sm:inline">Hide Preview</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Show Preview</span>
                  </>
                )}
              </button>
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
                    Fill in your details (education, skills, projects, or work
                    experience), then let AI analyze and generate optimized
                    content for your entire resume. Works for students and
                    professionals!
                  </p>
                  <ul className="text-xs text-white/60 space-y-1 mb-3">
                    <li>
                      ✓ Intelligently categorizes skills (Languages, Tools,
                      Frameworks, etc.)
                    </li>
                    <li>
                      ✓ AI-generated summary tailored to students or
                      professionals
                    </li>
                    <li>
                      ✓ Optimized bullet points highlighting achievements &
                      potential
                    </li>
                    <li>
                      ✓ ATS-friendly keywords and industry-standard language
                    </li>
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
            <div className="flex justify-between mt-6">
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

        {/* Right Panel - Preview with Smooth Animation */}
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
              {/* Preview Header - Sticky */}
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
                {/* Scroll indicator shadow */}
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-transparent to-gray-200/30 pointer-events-none"></div>
              </div>

              {/* Scrollable Preview Content - MAIN SCROLL AREA */}
              <div
                className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50 relative"
                style={{
                  WebkitOverflowScrolling: "touch",
                  overscrollBehavior: "contain",
                  cursor: "default",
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

      {/* Optimization Modal */}
      <OptimizationModal
        isOpen={showOptimizationModal}
        onClose={() => setShowOptimizationModal(false)}
        steps={optimizationSteps}
      />
    </div>
  );
};

export default BuilderPage;
