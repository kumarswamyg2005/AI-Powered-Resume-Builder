import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Zap,
  FileText,
  Download,
  Brain,
  Palette,
  CheckCircle2,
  ArrowRight,
  Star,
  Users,
  Globe,
  Shield,
  Eye,
} from "lucide-react";
import { resumeTemplates } from "../data/templates";
import PreviewModal from "../components/modals/PreviewModal";
import { getDummyResumeByTemplate } from "../data/dummyResumes";
import { ResumeType } from "../types/resume";

const HomePage = () => {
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

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Content",
      description:
        "Let AI help you write compelling resume content that stands out",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: "Beautiful Templates",
      description:
        "5 professional templates designed for different career stages",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Real-time Preview",
      description: "See your changes instantly with live preview",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Download,
      title: "Export to PDF",
      description: "Download your resume as a high-quality PDF",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: CheckCircle2,
      title: "ATS-Friendly",
      description: "Optimized to pass Applicant Tracking Systems",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data stays in your browser, completely private",
      color: "from-pink-500 to-rose-500",
    },
  ];

  const stats = [
    { icon: Users, value: "10K+", label: "Resumes Created" },
    { icon: Star, value: "4.9/5", label: "User Rating" },
    { icon: Globe, value: "50+", label: "Countries" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <Sparkles className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold gradient-text">
                AI Resume Builder
              </span>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate("/templates")}
              className="btn-primary"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Create Your
                <span className="block gradient-text">Perfect Resume</span>
                <span className="block">with AI</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto"
            >
              Build professional, ATS-friendly resumes in minutes with the power
              of AI. Choose from 5 stunning templates and land your dream job.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => navigate("/templates")}
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                Start Building <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                View Templates
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
            >
              {stats.map((stat, index) => (
                <div key={index} className="glass-effect rounded-xl p-6">
                  <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-white/60">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Why Choose Us?</h2>
            <p className="text-xl text-white/70">
              Everything you need to create a standout resume
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-xl p-8 card-hover"
              >
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-r ${feature.color} 
                               flex items-center justify-center mb-6`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Resume Templates</h2>
            <p className="text-xl text-white/70">
              Choose the perfect template for your career stage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumeTemplates.slice(0, 3).map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-xl overflow-hidden card-hover"
              >
                <div
                  className={`h-48 bg-gradient-to-br ${template.color} 
                               flex items-center justify-center cursor-pointer`}
                  onClick={() => navigate(`/builder/${template.id}`)}
                >
                  <FileText className="w-24 h-24 text-white/30" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
                  <p className="text-white/70 mb-4">{template.description}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePreview(template.id)}
                      className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 border border-white/10"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                    <button
                      onClick={() => navigate(`/builder/${template.id}`)}
                      className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      Use <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Preview Modal */}
          {previewTemplate && previewData && (
            <PreviewModal
              isOpen={!!previewTemplate}
              onClose={closePreview}
              resumeData={previewData}
              templateId={previewTemplate}
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate("/templates")}
              className="btn-primary text-lg px-8 py-4"
            >
              View All Templates
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect rounded-2xl p-12 text-center glow"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build Your
              <span className="block gradient-text">Dream Resume?</span>
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join thousands of job seekers who have landed their dream jobs
              with our AI-powered resume builder.
            </p>
            <button
              onClick={() => navigate("/templates")}
              className="btn-primary text-lg px-12 py-4 flex items-center gap-2 mx-auto"
            >
              Start Building Now <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>&copy; 2026 AI Resume Builder. All rights reserved.</p>
          <p className="mt-2">Built with ❤️ using React, TypeScript, and AI</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
