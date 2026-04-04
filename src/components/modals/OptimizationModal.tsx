import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, Wand2 } from "lucide-react";
import { useState, useEffect } from "react";

interface OptimizationStep {
  id: string;
  label: string;
  status: "pending" | "processing" | "completed";
  description?: string;
}

interface OptimizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  steps: OptimizationStep[];
  isRunning?: boolean;
}

const OptimizationModal = ({
  isOpen,
  onClose,
  steps,
  isRunning = false,
}: OptimizationModalProps) => {
  const [currentSteps, setCurrentSteps] = useState(steps);

  useEffect(() => {
    setCurrentSteps(steps);
  }, [steps]);

  const completedCount = currentSteps.filter(
    (s) => s.status === "completed",
  ).length;
  const progress = (completedCount / currentSteps.length) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop — not dismissable while running */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={isRunning ? undefined : onClose}
            className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 ${isRunning ? "cursor-not-allowed" : "cursor-pointer"}`}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-3xl p-8 max-w-2xl w-full border-2 border-white/20 shadow-2xl relative overflow-hidden"
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-purple-500/10 animate-pulse" />

              {/* Close Button — hidden while running */}
              {!isRunning && (
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              {/* Content */}
              <div className="relative">
                {/* Header */}
                <div className="text-center mb-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="inline-block mb-4"
                  >
                    <Wand2 className="w-16 h-16 text-purple-400" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    AI is Optimizing Your Resume
                  </h2>
                  <p className="text-white/70">
                    Analyzing and enhancing your content...
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70">Progress</span>
                    <span className="text-white font-semibold">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Steps List */}
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {currentSteps.map((step, index) => (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                        step.status === "completed"
                          ? "bg-green-500/10 border border-green-500/20"
                          : step.status === "processing"
                            ? "bg-purple-500/10 border border-purple-500/20"
                            : "bg-white/5 border border-white/10"
                      }`}
                    >
                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1">
                        {step.status === "completed" ? (
                          <CheckCircle2 className="w-6 h-6 text-green-400" />
                        ) : step.status === "processing" ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <Sparkles className="w-6 h-6 text-purple-400" />
                          </motion.div>
                        ) : (
                          <div className="w-6 h-6 rounded-full border-2 border-white/30" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white mb-1">
                          {step.label}
                        </h3>
                        {step.description && (
                          <p className="text-sm text-white/60">
                            {step.description}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                {progress === 100 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-center space-y-3"
                  >
                    <p className="text-green-400 flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Optimization Complete!
                    </p>
                    <button
                      onClick={onClose}
                      className="btn-primary px-8 py-3 text-lg"
                    >
                      View Optimized Resume
                    </button>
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

export default OptimizationModal;
