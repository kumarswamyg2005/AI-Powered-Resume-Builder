import { ResumeTemplate } from "../types/resume";

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: "chronological",
    name: "Chronological Resume",
    description:
      "The most popular format that emphasizes work history in reverse chronological order.",
    bestFor: [
      "Professionals with consistent work history",
      "Career advancement in the same field",
      "Demonstrating career progression",
      "Traditional industries",
    ],
    features: [
      "Work experience listed first",
      "Reverse chronological order",
      "Easy to scan for recruiters",
      "ATS-friendly",
      "Shows career growth",
    ],
    preview: "/previews/chronological.png",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "functional",
    name: "Functional Resume",
    description:
      "Skills-based format that downplays work history and emphasizes capabilities.",
    bestFor: [
      "Career changers",
      "People with employment gaps",
      "Recent graduates",
      "Freelancers and contractors",
    ],
    features: [
      "Skills highlighted prominently",
      "De-emphasizes work timeline",
      "Groups achievements by skill",
      "Perfect for career transitions",
      "Focuses on transferable skills",
    ],
    preview: "/previews/functional.png",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "combination",
    name: "Combination Resume",
    description:
      "Hybrid format that balances skills and work experience equally.",
    bestFor: [
      "Mid to senior-level professionals",
      "Technical roles (IT, Engineering)",
      "Healthcare professionals",
      "Skilled trades",
    ],
    features: [
      "Skills and experience balanced",
      "Comprehensive overview",
      "Highlights technical abilities",
      "Shows practical application",
      "Flexible structure",
    ],
    preview: "/previews/combination.png",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "targeted",
    name: "Targeted Resume",
    description:
      "Customized resume tailored specifically for a particular job or company.",
    bestFor: [
      "Specific job applications",
      "Competitive positions",
      "Executive roles",
      "Specialized industries",
    ],
    features: [
      "Customized for specific role",
      "Keywords optimized",
      "Highly relevant content",
      "Maximum impact",
      "Best interview chances",
    ],
    preview: "/previews/targeted.png",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "latex",
    name: "LaTeX Resume",
    description:
      "Professional academic-style resume with clean typesetting and elegant design.",
    bestFor: [
      "Academic positions",
      "Research roles",
      "Technical professionals",
      "Scientists and engineers",
    ],
    features: [
      "Professional typography",
      "Clean, elegant design",
      "Publication-ready quality",
      "Highly customizable",
      "Mathematical notation support",
    ],
    preview: "/previews/latex.png",
    color: "from-indigo-500 to-purple-500",
  },
];

export const getTemplateById = (id: string): ResumeTemplate | undefined => {
  return resumeTemplates.find((template) => template.id === id);
};
