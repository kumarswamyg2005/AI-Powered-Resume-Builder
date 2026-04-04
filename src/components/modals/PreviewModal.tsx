import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ResumeData, ResumeType } from "../../types/resume";
import ResumePreview from "../preview/ResumePreview";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  templateId: ResumeType;
}

const PreviewModal = ({
  isOpen,
  onClose,
  resumeData,
  templateId,
}: PreviewModalProps) => {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);

  const handleUseTemplate = () => {
    navigate(`/builder/${templateId}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full max-w-7xl flex flex-col bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
              {/* Modern Header with Gradient */}
              <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border-b border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">
                      Resume Preview
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5">
                      {resumeData.personalInfo.fullName} •{" "}
                      {templateId.charAt(0).toUpperCase() + templateId.slice(1)}{" "}
                      Template
                    </p>
                  </div>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
                    <button
                      onClick={() => setZoom(Math.max(50, zoom - 10))}
                      className="p-2 hover:bg-white/10 rounded-md transition-colors"
                      title="Zoom out"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-sm px-3 text-white/70">{zoom}%</span>
                    <button
                      onClick={() => setZoom(Math.min(150, zoom + 10))}
                      className="p-2 hover:bg-white/10 rounded-md transition-colors"
                      title="Zoom in"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setZoom(100)}
                      className="p-2 hover:bg-white/10 rounded-md transition-colors ml-1"
                      title="Reset zoom"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                    aria-label="Close preview"
                  >
                    <X className="w-5 h-5 group-hover:text-red-400" />
                  </button>
                </div>
              </div>

              {/* Scrollable Preview Content */}
              <div
                className="flex-1 overflow-auto bg-gradient-to-b from-slate-800/30 to-slate-900/30"
                style={{ scrollbarGutter: "stable" }}
              >
                {/* The outer div grows to match the scaled size so scrollbars appear correctly */}
                <div
                  className="flex items-start justify-center p-8"
                  style={{ minHeight: `${zoom}%` }}
                >
                  <div
                    style={{
                      transform: `scale(${zoom / 100})`,
                      transformOrigin: "top center",
                      transition: "transform 0.2s ease-out",
                      // Reserve space proportional to zoom so the scroll area expands
                      marginBottom: `${zoom - 100}%`,
                    }}
                    className="bg-white rounded-xl shadow-2xl"
                  >
                    <ResumePreview data={resumeData} templateId={templateId} />
                  </div>
                </div>
              </div>

              {/* Modern Footer */}
              <div className="px-6 py-4 bg-gradient-to-r from-slate-900/50 via-purple-900/20 to-slate-900/50 border-t border-white/10 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-white/60">
                    💡{" "}
                    <span className="text-white/80">
                      This is a sample resume.
                    </span>{" "}
                    Click "Use This Template" to start creating your own.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg font-medium transition-all duration-200 border border-white/10"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleUseTemplate}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Use This Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PreviewModal;
