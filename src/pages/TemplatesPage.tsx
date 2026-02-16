import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, CheckCircle2, Sparkles, Eye } from "lucide-react";
import { resumeTemplates } from "../data/templates";
import PreviewModal from "../components/modals/PreviewModal";
import { getDummyResumeByTemplate } from "../data/dummyResumes";
import { ResumeType } from "../types/resume";

const TemplatesPage = () => {
  const navigate = useNavigate();
  const [previewTemplate, setPreviewTemplate] = useState<ResumeType | null>(
    null,
  );
  const [previewData, setPreviewData] = useState<any>(null);

  const handlePreview = (templateId: ResumeType) => {
    const dummyData = getDummyResumeByTemplate(templateId);
    setPreviewData(dummyData);
    setPreviewTemplate(templateId);
  };

  const closePreview = () => {
    setPreviewTemplate(null);
    setPreviewData(null);
  };

  return (
    <>
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate("/")}
              className="btn-secondary mb-6 flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" /> Back to Home
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="section-title">Choose Your Template</h1>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Select the resume format that best suits your career stage and
                goals. Each template is carefully designed to be ATS-friendly
                and visually appealing.
              </p>
            </motion.div>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {resumeTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl overflow-hidden card-hover"
                onClick={(e) => {
                  // fallback: if click is not on a button, open preview
                  if ((e.target as HTMLElement).tagName !== "BUTTON") {
                    handlePreview(template.id);
                  }
                }}
              >
                {/* Template Preview (hover shows sample popup) */}
                <div
                  className={`h-64 flex items-center justify-center relative overflow-hidden`}
                >
                  {/* Use a simplified preview box to allow hover pop-out without blocking CTAs */}
                  <div
                    className={`h-64 w-full bg-gradient-to-br ${template.color} flex items-center justify-center relative overflow-hidden rounded-t-xl`}
                  >
                    <FileText className="w-32 h-32 text-white/20 absolute" />
                    <div className="relative z-10 text-center text-white">
                      <div className="text-6xl font-bold mb-2">
                        {template.name.split(" ")[0]}
                      </div>
                      <div className="text-xl opacity-80">Resume</div>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h2 className="text-3xl font-bold mb-3">{template.name}</h2>
                  <p className="text-white/70 text-lg mb-6">
                    {template.description}
                  </p>

                  {/* Best For */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      Best For:
                    </h3>
                    <ul className="space-y-2">
                      {template.bestFor.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-white/70"
                        >
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-yellow-400" />
                      Features:
                    </h3>
                    <ul className="space-y-2">
                      {template.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-white/70"
                        >
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3 z-10 relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePreview(template.id);
                      }}
                      className={`flex-1 py-4 rounded-lg font-semibold
                                 bg-white/10 backdrop-blur-md border border-white/20
                                 hover:bg-white/20 transition-all duration-300
                                 flex items-center justify-center gap-2`}
                      style={{
                        zIndex: 20,
                        position: "relative",
                        pointerEvents: "auto",
                      }}
                    >
                      <Eye className="w-5 h-5" />
                      Preview
                    </button>
                    <button
                      onClick={() => navigate(`/builder/${template.id}`)}
                      className={`flex-1 py-4 rounded-lg font-semibold text-white
                                 bg-gradient-to-r ${template.color}
                                 hover:shadow-lg hover:scale-105 transition-all duration-300
                                 flex items-center justify-center gap-2`}
                    >
                      Use Template
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-effect rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">
              Not sure which to choose?
            </h3>
            <p className="text-white/70 text-lg mb-6 max-w-2xl mx-auto">
              Don't worry! You can switch templates at any time while building
              your resume. Start with the Chronological format - it's the most
              popular and works for most situations.
            </p>
            <button
              onClick={() => navigate("/builder/chronological")}
              className="btn-primary text-lg px-8 py-4"
            >
              Start with Chronological
            </button>
          </motion.div>
        </div>
      </div>

      {/* Preview Modal - must be outside main content */}
      {previewTemplate && previewData && (
        <PreviewModal
          isOpen={!!previewTemplate}
          onClose={closePreview}
          resumeData={previewData}
          templateId={previewTemplate}
        />
      )}
    </>
  );
};

export default TemplatesPage;
