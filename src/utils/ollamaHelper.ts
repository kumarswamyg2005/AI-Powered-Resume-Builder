import { ResumeData } from "../types/resume";

/**
 * Ollama AI Integration
 *
 * Ollama is a free, open-source AI that runs locally on your machine.
 *
 * Setup Instructions:
 * 1. Install Ollama: https://ollama.ai
 * 2. Pull a model: ollama pull llama2 (or mistral, codellama, etc.)
 * 3. Start Ollama: ollama serve (runs on http://localhost:11434)
 *
 * For deployment:
 * - Use Ollama's Docker image
 * - Or deploy models on cloud (AWS, GCP) with API
 * - Fallback to template-based generation if Ollama not available
 */

const OLLAMA_API_URL =
  import.meta.env.VITE_OLLAMA_API_URL || "http://localhost:11434";
const OLLAMA_MODEL = import.meta.env.VITE_OLLAMA_MODEL || "llama2";

/**
 * Check if Ollama is available
 */
async function isOllamaAvailable(): Promise<boolean> {
  try {
    const response = await fetch(`${OLLAMA_API_URL}/api/tags`, {
      method: "GET",
    });
    return response.ok;
  } catch (error) {
    console.log("Ollama not available, using fallback generation");
    return false;
  }
}

/**
 * Call Ollama API for text generation
 */
async function callOllama(
  prompt: string,
  maxTokens: number = 500,
): Promise<string> {
  try {
    const response = await fetch(`${OLLAMA_API_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.7,
          num_predict: maxTokens,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.response || "";
  } catch (error) {
    console.error("Ollama API error:", error);
    throw error;
  }
}

/**
 * Generate AI-powered professional summary using Ollama
 */
export const generateAISummary = async (
  resumeData: ResumeData,
): Promise<string> => {
  const { personalInfo, experience, education, skills, projects } = resumeData;

  // Build context from user's actual data
  const context = buildResumeContext(resumeData);

  const prompt = `You are a professional resume writer. Create a compelling professional summary (2-3 sentences, max 150 words) for this person:

Name: ${personalInfo.fullName || "Professional"}
Location: ${personalInfo.location || "N/A"}

Experience:
${experience.map((exp) => `- ${exp.position} at ${exp.company} (${exp.startDate} - ${exp.current ? "Present" : exp.endDate})`).join("\n") || "No experience listed yet"}

Education:
${education.map((edu) => `- ${edu.degree} in ${edu.field} from ${edu.school}`).join("\n") || "No education listed yet"}

Skills:
${skills.map((skill) => `${skill.category}: ${skill.skills.join(", ")}`).join("\n") || "No skills listed yet"}

Projects:
${projects.map((proj) => `- ${proj.name}: ${proj.description}`).join("\n") || "No projects listed yet"}

Requirements:
1. Highlight key achievements and years of experience (${context.yearsOfExperience}+ years)
2. Mention specific technical skills and domains
3. Show career progression and expertise level (${context.careerLevel})
4. Be concise and impactful (2-3 sentences max)
5. Use action-oriented, professional language
6. Make it ATS-friendly with relevant keywords
7. Don't include generic phrases like "results-oriented" or "team player"

Write ONLY the professional summary, nothing else:`;

  // Try Ollama first
  let summary = "";
  const ollamaAvailable = await isOllamaAvailable();

  if (ollamaAvailable) {
    try {
      const aiSummary = await callOllama(prompt, 200);
      if (aiSummary && aiSummary.length > 50) {
        summary = aiSummary.trim();
      }
    } catch (error) {
      console.error("Ollama generation failed, using fallback:", error);
    }
  }

  // Fallback if no summary generated
  if (!summary) {
    summary = generateIntelligentSummary(context);
  }

  return summary;
};

/**
 * Generate AI-powered bullet points using Ollama
 */
export const generateAIBullets = async (
  position: string,
  company: string,
  resumeData?: ResumeData,
): Promise<string[]> => {
  const skills = resumeData?.skills || [];
  const allSkills = skills
    .flatMap((s) => s.skills)
    .slice(0, 5)
    .join(", ");

  const prompt = `You are a professional resume writer. Generate 4-5 professional resume bullet points for this position:

Position: ${position}
Company: ${company}
Relevant Skills: ${allSkills || "General professional skills"}

Requirements:
1. Start each bullet with strong action verbs (Led, Developed, Implemented, Architected, Managed, Built, etc.)
2. Include quantifiable achievements when possible (percentages, numbers, timeframes like "by 40%", "serving 1M+ users")
3. Show impact and results, not just responsibilities
4. Use industry-standard terminology relevant to ${position}
5. Be specific and concrete (mention technologies, team sizes, metrics)
6. Make them ATS-friendly
7. Each bullet should be 1-2 lines max
8. Don't use generic phrases - be specific to the role

Generate ONLY the bullet points, one per line, starting with a dash (-). No numbering, no introduction:`;

  // Try Ollama first
  const ollamaAvailable = await isOllamaAvailable();

  if (ollamaAvailable) {
    try {
      const response = await callOllama(prompt, 300);
      const bullets = response
        .split("\n")
        .filter((line) => line.trim().match(/^[-•]/))
        .map((line) => line.replace(/^[-•]\s*/, "").trim())
        .filter((line) => line.length > 20)
        .slice(0, 5);

      if (bullets.length >= 3) {
        return bullets;
      }
    } catch (error) {
      console.error("Ollama generation failed, using fallback:", error);
    }
  }

  // Fallback to intelligent template-based generation
  return generateIntelligentBullets(position, allSkills, resumeData);
};

/**
 * Parse a user-entered date string into a Date object.
 * Handles both "YYYY-MM" (ISO) and "Mon YYYY" / "Month YYYY" (text) formats.
 */
function parseFlexibleDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();

  // "YYYY-MM" format — append day and treat as local time to avoid UTC offset issues
  if (/^\d{4}-\d{2}$/.test(trimmed)) {
    const [year, month] = trimmed.split("-").map(Number);
    return new Date(year, month - 1, 1);
  }

  // "Month YYYY" or "Mon YYYY" format (e.g. "June 2020", "Jun 2020")
  const textMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (textMatch) {
    const parsed = new Date(`${textMatch[1]} 1, ${textMatch[2]}`);
    if (!isNaN(parsed.getTime())) return parsed;
  }

  // Fallback: try native parsing
  const fallback = new Date(trimmed);
  return isNaN(fallback.getTime()) ? null : fallback;
}

/**
 * Build resume context for analysis
 */
function buildResumeContext(resumeData: ResumeData) {
  const { experience, education, skills, projects } = resumeData;

  // Calculate years of experience
  let totalYears = 0;
  experience.forEach((exp) => {
    const start = parseFlexibleDate(exp.startDate);
    const end = exp.current ? new Date() : parseFlexibleDate(exp.endDate);
    if (start && end) {
      const years =
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365);
      if (years > 0) totalYears += years;
    }
  });

  const yearsOfExperience = Math.round(totalYears * 10) / 10;

  // Determine career level and student status
  let careerLevel = "Entry Level";
  let isStudent = false;
  let isCurrentStudent = false;

  // Check if user is a student
  if (education.length > 0) {
    const latestEdu = education[0];
    const gradDate = parseFlexibleDate(latestEdu.graduationDate);
    const now = new Date();

    // If graduation is in the future, they're a current student
    if (gradDate && gradDate > now) {
      isStudent = true;
      isCurrentStudent = true;
      careerLevel = "Current Student";
    } else if (
      gradDate &&
      yearsOfExperience === 0 &&
      now.getTime() - gradDate.getTime() < 2 * 365 * 24 * 60 * 60 * 1000
    ) {
      // Recent graduate (within 2 years of graduation, no experience)
      careerLevel = "Recent Graduate";
    }
  }

  // Determine career level for working professionals
  if (!isCurrentStudent && yearsOfExperience > 0) {
    if (yearsOfExperience >= 10) careerLevel = "Executive / Lead";
    else if (yearsOfExperience >= 5) careerLevel = "Senior";
    else if (yearsOfExperience >= 2) careerLevel = "Mid-Level";
    else if (yearsOfExperience > 0) careerLevel = "Junior";
  }

  // Get most recent position
  const recentPosition = experience.length > 0 ? experience[0].position : "";
  const recentCompany = experience.length > 0 ? experience[0].company : "";

  // Get education
  const highestDegree = education.length > 0 ? education[0].degree : "";
  const fieldOfStudy = education.length > 0 ? education[0].field : "";
  const schoolName = education.length > 0 ? education[0].school : "";

  // Get top skills (first 3 categories)
  const topSkills = skills.slice(0, 3);

  return {
    yearsOfExperience,
    careerLevel,
    isStudent,
    isCurrentStudent,
    recentPosition,
    recentCompany,
    highestDegree,
    fieldOfStudy,
    schoolName,
    topSkills,
    hasProjects: projects.length > 0,
    totalExperience: experience.length,
    totalEducation: education.length,
  };
}

/**
 * Generate intelligent summary fallback (template-based)
 */
function generateIntelligentSummary(context: any): string {
  const {
    yearsOfExperience,
    careerLevel,
    isCurrentStudent,
    recentPosition,
    highestDegree,
    fieldOfStudy,
    schoolName,
    topSkills,
    hasProjects,
  } = context;

  let summary = "";

  // Handle current students (no experience yet, still studying)
  if (isCurrentStudent) {
    summary = `${highestDegree} student`;
    if (fieldOfStudy) {
      summary += ` in ${fieldOfStudy}`;
    }
    if (schoolName) {
      summary += ` at ${schoolName}`;
    }
    summary += " with strong academic foundation";

    if (topSkills.length > 0) {
      const skillsList = topSkills.map((s: any) => s.category).join(", ");
      summary += ` and hands-on experience in ${skillsList}`;
    }
    summary += ". ";

    if (hasProjects) {
      summary +=
        "Developed practical projects demonstrating technical skills and problem-solving abilities. ";
    }

    summary +=
      "Eager to apply knowledge and contribute to innovative projects while continuing to learn and grow.";
    return summary;
  }

  // Handle recent graduates (graduated recently, little to no experience)
  if (careerLevel === "Recent Graduate" && yearsOfExperience < 1) {
    summary = `Recent ${highestDegree} graduate`;
    if (fieldOfStudy) {
      summary += ` in ${fieldOfStudy}`;
    }

    if (topSkills.length > 0) {
      const skillsList = topSkills.map((s: any) => s.category).join(" and ");
      summary += ` with strong foundation in ${skillsList}`;
    }
    summary += ". ";

    if (hasProjects) {
      summary +=
        "Completed academic and personal projects showcasing practical application of skills. ";
    }

    summary +=
      "Motivated to launch professional career and contribute to meaningful projects.";
    return summary;
  }

  // Build personalized summary based on actual data for professionals
  if (recentPosition) {
    if (yearsOfExperience >= 5) {
      summary = `Experienced ${recentPosition}`;
      if (yearsOfExperience >= 1) {
        summary += ` with ${yearsOfExperience}+ year${yearsOfExperience !== 1 ? "s" : ""} of professional experience`;
      }
      if (topSkills.length > 0) {
        const skillsList = topSkills.map((s: any) => s.category).join(", ");
        summary += ` specializing in ${skillsList}`;
      }
      summary += `. `;
    } else if (yearsOfExperience >= 2) {
      summary = `${careerLevel} ${recentPosition} with ${yearsOfExperience}+ years of experience`;
      if (topSkills.length > 0) {
        const skillsList = topSkills.map((s: any) => s.category).join(" and ");
        summary += ` in ${skillsList}`;
      }
      summary += `. `;
    } else {
      summary = `${recentPosition}`;
      if (yearsOfExperience >= 1) {
        summary += ` with ${yearsOfExperience}+ year${yearsOfExperience !== 1 ? "s" : ""} of professional experience`;
      }
      if (topSkills.length > 0) {
        const skillsList = topSkills.map((s: any) => s.category).join(", ");
        summary += ` specializing in ${skillsList}`;
      }
      summary += `. `;
    }
  } else if (highestDegree && fieldOfStudy) {
    summary = `Recent ${highestDegree} graduate in ${fieldOfStudy} `;
    if (topSkills.length > 0) {
      const skillsList = topSkills.map((s: any) => s.category).join(" and ");
      summary += `with strong foundation in ${skillsList}. `;
    }
  } else {
    summary = "Motivated professional ";
    if (topSkills.length > 0) {
      const skillsList = topSkills.map((s: any) => s.category).join(" and ");
      summary += `with expertise in ${skillsList}. `;
    }
  }

  // Add accomplishment statement
  if (yearsOfExperience > 3) {
    summary += `Proven track record of delivering high-impact solutions and driving results. `;
  } else if (yearsOfExperience > 0) {
    summary += `Demonstrated ability to learn quickly and contribute to team success. `;
  } else {
    summary += `Eager to apply skills and contribute to innovative projects. `;
  }

  // Add forward-looking statement
  if (careerLevel === "Senior" || careerLevel === "Executive / Lead") {
    summary += `Seeking opportunities to leverage technical leadership and mentor teams.`;
  } else {
    summary += `Seeking opportunities to grow and make meaningful impact.`;
  }

  return summary;
}

/**
 * Generate intelligent bullet points fallback (template-based)
 */
function generateIntelligentBullets(
  position: string,
  skills: string,
  resumeData?: ResumeData,
): string[] {
  const positionLower = position.toLowerCase();
  const _context = resumeData ? buildResumeContext(resumeData) : null;
  void _context; // Used for context-aware generation in future

  // Role-specific bullet templates
  const templates: { [key: string]: string[] } = {
    engineer: [
      `Developed and deployed scalable applications using ${skills || "modern technologies"}, serving thousands of users with 99.9% uptime`,
      `Architected and implemented efficient solutions reducing processing time by 40% and improving system performance`,
      `Collaborated with cross-functional teams to deliver high-quality features in agile development environment`,
      `Implemented automated testing and CI/CD pipelines improving code quality and reducing deployment time by 60%`,
      `Mentored junior developers and conducted code reviews ensuring adherence to best practices`,
    ],
    developer: [
      `Built responsive web applications using ${skills || "modern frameworks"} improving user engagement by 50%`,
      `Optimized application performance reducing load time by 45% through efficient code and caching strategies`,
      `Integrated third-party APIs and services enhancing application functionality and user experience`,
      `Participated in agile ceremonies and collaborated with team members on feature development`,
      `Fixed bugs and implemented enhancements based on user feedback and analytics`,
    ],
    manager: [
      `Led cross-functional team of 8+ members in executing strategic initiatives and delivering projects on time and within budget`,
      `Managed stakeholder relationships and communicated progress through regular updates and presentations`,
      `Implemented process improvements increasing team efficiency by 35% and reducing operational costs`,
      `Developed and mentored team members through coaching, performance reviews, and professional development opportunities`,
      `Drove data-driven decision making using analytics and KPIs to optimize performance and achieve business goals`,
    ],
    designer: [
      `Designed user-centered interfaces for web and mobile applications improving user satisfaction scores by 40%`,
      `Created comprehensive design systems and style guides ensuring consistency across product portfolio`,
      `Conducted user research and usability testing with 100+ participants informing design decisions and iterations`,
      `Collaborated with developers to implement pixel-perfect designs meeting accessibility standards (WCAG 2.1)`,
      `Presented design concepts to stakeholders and incorporated feedback to refine solutions`,
    ],
    analyst: [
      `Analyzed complex datasets of 1M+ records using ${skills || "SQL and Python"} to identify trends and business opportunities`,
      `Built interactive dashboards and reports in Tableau/Power BI enabling data-driven decision making across organization`,
      `Developed predictive models achieving 90%+ accuracy for forecasting and customer behavior analysis`,
      `Collaborated with business stakeholders to define KPIs and translate requirements into actionable insights`,
      `Automated reporting processes reducing manual effort by 70% and improving data accuracy`,
    ],
    marketing: [
      `Developed and executed integrated marketing campaigns generating 200% increase in qualified leads`,
      `Managed marketing budget of $300K+ optimizing spend across channels to achieve 150% ROI`,
      `Created compelling content and messaging for various channels including social media, email, and web`,
      `Analyzed campaign performance using Google Analytics and marketing automation tools to optimize results`,
      `Collaborated with sales team to align marketing initiatives with business objectives and revenue goals`,
    ],
  };

  // Determine which template to use based on position
  let selectedTemplate = templates.engineer; // default
  if (
    positionLower.includes("manager") ||
    positionLower.includes("lead") ||
    positionLower.includes("director")
  ) {
    selectedTemplate = templates.manager;
  } else if (positionLower.includes("design")) {
    selectedTemplate = templates.designer;
  } else if (
    positionLower.includes("analyst") ||
    positionLower.includes("data")
  ) {
    selectedTemplate = templates.analyst;
  } else if (positionLower.includes("marketing")) {
    selectedTemplate = templates.marketing;
  } else if (
    positionLower.includes("developer") ||
    positionLower.includes("software")
  ) {
    selectedTemplate = templates.developer;
  }

  // Return 4-5 bullets
  return selectedTemplate.slice(0, 5);
}

/**
 * Intelligently categorize skills into proper groups
 * E.g., Python, Java -> Programming Languages; Git, Docker -> Tools
 */
export const categorizeSkills = (
  skills: ResumeData["skills"],
): ResumeData["skills"] => {
  // If already well-categorized (multiple categories with few skills each), return as is
  if (skills.length > 3 && skills.every((s) => s.skills.length <= 5)) {
    return skills;
  }

  // Collect all skills from all categories
  const allSkills = skills.flatMap((s) => s.skills);
  if (allSkills.length === 0) return skills;

  // Skill category patterns (based on industry standards)
  const categories = {
    "Programming Languages": [
      "python",
      "java",
      "javascript",
      "typescript",
      "c++",
      "c#",
      "ruby",
      "php",
      "swift",
      "kotlin",
      "go",
      "rust",
      "scala",
      "r",
      "matlab",
      "perl",
      "sql",
      "html",
      "css",
      "dart",
      "objective-c",
      "shell",
      "bash",
      "powershell",
    ],
    "Frameworks & Libraries": [
      "react",
      "angular",
      "vue",
      "nextjs",
      "next.js",
      "express",
      "django",
      "flask",
      "spring",
      "laravel",
      "rails",
      "asp.net",
      "node",
      "nodejs",
      "node.js",
      "jquery",
      "bootstrap",
      "tailwind",
      "material-ui",
      "redux",
      "tensorflow",
      "pytorch",
      "keras",
      "pandas",
      "numpy",
      "scikit-learn",
    ],
    "Tools & Technologies": [
      "git",
      "docker",
      "kubernetes",
      "jenkins",
      "aws",
      "azure",
      "gcp",
      "linux",
      "jira",
      "confluence",
      "github",
      "gitlab",
      "bitbucket",
      "npm",
      "yarn",
      "webpack",
      "vite",
      "babel",
      "eslint",
      "prettier",
      "postman",
      "figma",
      "sketch",
      "adobe xd",
      "invision",
      "terraform",
      "ansible",
      "chef",
      "puppet",
    ],
    Databases: [
      "mysql",
      "postgresql",
      "mongodb",
      "redis",
      "cassandra",
      "oracle",
      "sql server",
      "sqlite",
      "dynamodb",
      "firebase",
      "firestore",
      "elasticsearch",
    ],
    "Design & Creative": [
      "photoshop",
      "illustrator",
      "indesign",
      "after effects",
      "premiere",
      "figma",
      "sketch",
      "adobe xd",
      "canva",
      "blender",
      "3ds max",
      "maya",
      "ui/ux",
      "ui",
      "ux",
      "graphic design",
      "web design",
      "branding",
    ],
    "Marketing & Analytics": [
      "seo",
      "sem",
      "google analytics",
      "facebook ads",
      "google ads",
      "hubspot",
      "mailchimp",
      "salesforce",
      "marketing automation",
      "content marketing",
      "social media",
      "copywriting",
      "a/b testing",
      "conversion optimization",
    ],
    "Soft Skills": [
      "leadership",
      "communication",
      "teamwork",
      "problem solving",
      "critical thinking",
      "time management",
      "project management",
      "agile",
      "scrum",
      "collaboration",
    ],
  };

  // Categorized result
  const categorized: { [key: string]: string[] } = {};

  // Categorize each skill
  allSkills.forEach((skill) => {
    const skillLower = skill.toLowerCase().trim();
    let assigned = false;

    // Try to match with categories
    for (const [category, keywords] of Object.entries(categories)) {
      if (
        keywords.some(
          (keyword) =>
            skillLower.includes(keyword) || keyword.includes(skillLower),
        )
      ) {
        if (!categorized[category]) categorized[category] = [];
        categorized[category].push(skill);
        assigned = true;
        break;
      }
    }

    // If not categorized, put in "Other Skills"
    if (!assigned) {
      if (!categorized["Other Skills"]) categorized["Other Skills"] = [];
      categorized["Other Skills"].push(skill);
    }
  });

  // Convert to resume skill format with unique IDs
  const result: ResumeData["skills"] = Object.entries(categorized).map(
    ([category, skillList], index) => ({
      id: `skill-cat-${index}-${Date.now()}`,
      category,
      skills: [...new Set(skillList)], // Remove duplicates
    }),
  );

  return result.filter((cat) => cat.skills.length > 0);
};

/**
 * AI-Powered Resume Optimization
 * Analyzes the entire resume and generates optimized content for all sections
 */
export const optimizeEntireResume = async (
  resumeData: ResumeData,
  onProgress?: (
    step: string,
    status: "processing" | "completed",
    description?: string,
  ) => void,
): Promise<ResumeData> => {
  const optimizedData = { ...resumeData };

  try {
    // 1. Categorize skills intelligently
    onProgress?.(
      "skills",
      "processing",
      "Organizing skills into proper categories...",
    );
    await new Promise((resolve) => setTimeout(resolve, 800)); // Small delay for UX
    optimizedData.skills = categorizeSkills(resumeData.skills);
    onProgress?.(
      "skills",
      "completed",
      `Organized into ${optimizedData.skills.length} categories`,
    );

    // 2. Generate AI Summary if not already present or needs improvement
    onProgress?.("summary", "processing", "Generating professional summary...");
    if (!resumeData.summary || resumeData.summary.length < 50) {
      optimizedData.summary = await generateAISummary(resumeData);
    }
    onProgress?.("summary", "completed", "Professional summary generated");

    // 3. Optimize each work experience with AI bullets
    if (resumeData.experience.length > 0) {
      onProgress?.(
        "experience",
        "processing",
        `Enhancing ${resumeData.experience.length} work experience(s)...`,
      );
      const optimizedExperience = await Promise.all(
        resumeData.experience.map(async (exp) => {
          // Only optimize if no description or very short
          if (!exp.description || exp.description.length < 3) {
            try {
              const bullets = await generateAIBullets(
                exp.position,
                exp.company,
                resumeData,
              );
              return {
                ...exp,
                description: bullets,
              };
            } catch (error) {
              console.error("Failed to optimize experience:", error);
              return exp;
            }
          }
          return exp;
        }),
      );
      optimizedData.experience = optimizedExperience;
      onProgress?.(
        "experience",
        "completed",
        "Work experience optimized with AI bullets",
      );
    }

    // 4. Final polish
    onProgress?.("final", "processing", "Applying final optimizations...");
    await new Promise((resolve) => setTimeout(resolve, 500));
    onProgress?.("final", "completed", "Resume optimization complete!");

    return optimizedData;
  } catch (error) {
    console.error("Resume optimization failed:", error);
    return resumeData; // Return original if optimization fails
  }
};
