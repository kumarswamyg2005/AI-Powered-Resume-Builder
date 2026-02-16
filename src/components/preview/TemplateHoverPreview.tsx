import { motion } from "framer-motion";
import { useState } from "react";
import { getDummyResumeByTemplate } from "../../data/dummyResumes";
import DummyTemplatePreview from "./DummyTemplatePreview";

interface TemplateHoverPreviewProps {
  templateId: string;
  children: React.ReactNode;
}

const TemplateHoverPreview = ({
  templateId,
  children,
}: TemplateHoverPreviewProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Show preview on hover or keyboard focus
  const showPreview = isHovered || isFocused;

  const dummyData = getDummyResumeByTemplate(templateId);

  return (
    <div
      className="relative h-full group focus-within:z-40"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{ outline: "none" }}
    >
      {/* Card content with scale/blur on hover */}
      <motion.div
        animate={
          showPreview
            ? { scale: 0.96, filter: "blur(2px) brightness(0.85)" }
            : { scale: 1, filter: "none" }
        }
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full h-full"
        style={{ zIndex: showPreview ? 10 : 1 }}
      >
        {children}
      </motion.div>

      {/* Pop-out Preview Overlay */}
      {showPreview && dummyData && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: -70, scale: 1.1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 24,
            opacity: { duration: 0.15 },
          }}
          className="absolute left-1/2 z-50 pointer-events-none"
          style={{
            top: "-35%",
            transform: "translateX(-50%)",
            width: "400px",
            maxWidth: "95vw",
            filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.35))",
          }}
        >
          <div
            className="rounded-3xl overflow-hidden border-4 border-white/30 backdrop-blur-xl relative"
            style={{
              pointerEvents: "auto",
              background:
                "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)",
            }}
          >
            {/* Modern Header with Gradient */}
            <div className="bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600 px-5 py-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/80 animate-pulse"></div>
                  <p className="text-sm font-bold text-white tracking-wide">
                    LIVE PREVIEW
                  </p>
                </div>
                <div className="text-xs font-medium text-white/90 bg-white/20 px-2 py-1 rounded-full">
                  Sample Data
                </div>
              </div>
            </div>

            {/* Resume Preview Content */}
            <div className="bg-white w-full h-[420px] overflow-auto shadow-inner">
              <DummyTemplatePreview data={dummyData} templateId={templateId} />
            </div>

            {/* Modern Footer with Gradient */}
            <div className="bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600 px-5 py-2.5 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <p className="text-xs font-semibold text-white">
                  Click "Preview" for full details
                </p>
              </div>
            </div>

            {/* Decorative Arrow Pointer */}
            <div className="w-full flex justify-center -mb-2.5">
              <div className="w-6 h-3 bg-gradient-to-b from-purple-600 to-transparent rounded-b-full" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TemplateHoverPreview;
