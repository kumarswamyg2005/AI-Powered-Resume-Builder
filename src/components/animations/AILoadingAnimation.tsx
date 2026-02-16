import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";

interface AILoadingAnimationProps {
  isVisible: boolean;
  userData: {
    name?: string;
    experience?: number;
    skills?: string[];
    education?: string;
  };
}

const AILoadingAnimation = ({
  isVisible,
  userData,
}: AILoadingAnimationProps) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setStage(0);
      const timer1 = setTimeout(() => setStage(1), 500);
      const timer2 = setTimeout(() => setStage(2), 1500);
      const timer3 = setTimeout(() => setStage(3), 2500);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-2xl w-full mx-4">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-16 h-16 text-purple-400" />
              </motion.div>
              <h3 className="text-2xl font-bold gradient-text mb-2">
                AI is Analyzing Your Data
              </h3>
              <p className="text-white/70">Creating personalized content...</p>
            </div>

            {/* Data Flow Animation */}
            <div className="space-y-6">
              {/* Stage 1: Collecting Data */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{
                  opacity: stage >= 0 ? 1 : 0,
                  x: stage >= 0 ? 0 : -50,
                }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center">
                  <motion.div
                    animate={stage >= 1 ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    📊
                  </motion.div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-blue-400">
                    Collecting Your Information
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    {userData.name && `Name: ${userData.name}`}
                    {userData.experience !== undefined &&
                      ` • ${userData.experience} years experience`}
                    {userData.skills &&
                      userData.skills.length > 0 &&
                      ` • ${userData.skills.length} skills`}
                  </div>
                </div>
                {stage >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    ✓
                  </motion.div>
                )}
              </motion.div>

              {/* Arrow */}
              {stage >= 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-center"
                >
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6 text-purple-400 rotate-90" />
                  </motion.div>
                </motion.div>
              )}

              {/* Stage 2: AI Processing */}
              {stage >= 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center">
                    <motion.div
                      animate={
                        stage >= 2
                          ? { scale: [1, 1.2, 1] }
                          : { rotate: [0, 360] }
                      }
                      transition={
                        stage >= 2
                          ? { duration: 0.5 }
                          : { duration: 2, repeat: Infinity, ease: "linear" }
                      }
                    >
                      <Zap className="w-6 h-6 text-purple-400" />
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-purple-400">
                      AI Processing
                    </div>
                    <div className="text-xs text-white/60 mt-1">
                      Analyzing career level, skills, and experience...
                    </div>
                  </div>
                  {stage >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Arrow */}
              {stage >= 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-center"
                >
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6 text-green-400 rotate-90" />
                  </motion.div>
                </motion.div>
              )}

              {/* Stage 3: Generating Content */}
              {stage >= 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                    <motion.div
                      animate={stage >= 3 ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      ✨
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-green-400">
                      {stage >= 3
                        ? "Content Generated!"
                        : "Generating Professional Content"}
                    </div>
                    <div className="text-xs text-white/60 mt-1">
                      {stage >= 3
                        ? "Your personalized content is ready!"
                        : "Creating role-specific, ATS-friendly content..."}
                    </div>
                  </div>
                  {stage >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{
                    width:
                      stage === 0
                        ? "33%"
                        : stage === 1
                          ? "66%"
                          : stage === 2
                            ? "90%"
                            : "100%",
                  }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AILoadingAnimation;
