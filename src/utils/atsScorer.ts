import { ResumeData } from "../types/resume";

export interface ATSScoreBreakdown {
  total: number;
  sections: {
    label: string;
    score: number;
    max: number;
    feedback: string;
    passed: boolean;
  }[];
}

export function scoreResume(data: ResumeData): ATSScoreBreakdown {
  const sections: ATSScoreBreakdown["sections"] = [];

  // ── Personal Info (20 pts) ──────────────────────────────────────────────────
  const pi = data.personalInfo;
  const piFields = [pi.fullName, pi.email, pi.phone, pi.location];
  const piFilled = piFields.filter(Boolean).length;
  const piOptional = [pi.linkedin, pi.github, pi.portfolio].filter(Boolean).length;
  const piScore = Math.round((piFilled / 4) * 15) + Math.min(piOptional * 2, 5);
  sections.push({
    label: "Contact Information",
    score: piScore,
    max: 20,
    passed: piScore >= 15,
    feedback:
      piScore >= 15
        ? "Contact info looks complete."
        : `Add: ${[!pi.fullName && "name", !pi.email && "email", !pi.phone && "phone", !pi.location && "location"].filter(Boolean).join(", ")}.`,
  });

  // ── Summary (15 pts) ───────────────────────────────────────────────────────
  const summaryLen = data.summary.trim().length;
  const summaryWords = data.summary.trim().split(/\s+/).filter(Boolean).length;
  let summaryScore = 0;
  if (summaryLen > 0) summaryScore += 5;
  if (summaryWords >= 30) summaryScore += 5;
  if (summaryWords >= 50) summaryScore += 5;
  sections.push({
    label: "Professional Summary",
    score: summaryScore,
    max: 15,
    passed: summaryScore >= 10,
    feedback:
      summaryScore >= 10
        ? "Summary is well-written."
        : summaryLen === 0
          ? "Add a professional summary."
          : `Summary is too short (${summaryWords} words). Aim for 50+ words.`,
  });

  // ── Work Experience (25 pts) ───────────────────────────────────────────────
  const expCount = data.experience.length;
  const expWithBullets = data.experience.filter(
    (e) => e.description.filter((d) => d.trim().length > 10).length >= 2,
  ).length;
  const expWithDates = data.experience.filter((e) => e.startDate).length;
  let expScore = 0;
  if (expCount >= 1) expScore += 8;
  if (expCount >= 2) expScore += 5;
  expScore += Math.min(expWithBullets * 4, 8);
  expScore += expWithDates > 0 ? 4 : 0;
  expScore = Math.min(expScore, 25);
  sections.push({
    label: "Work Experience",
    score: expScore,
    max: 25,
    passed: expScore >= 15,
    feedback:
      expCount === 0
        ? "Add work experience entries."
        : expWithBullets < expCount
          ? "Add 2+ bullet points per role with quantifiable achievements."
          : "Work experience is well-detailed.",
  });

  // ── Education (15 pts) ────────────────────────────────────────────────────
  const eduCount = data.education.length;
  const eduWithDetails = data.education.filter(
    (e) => e.degree && e.school && e.field,
  ).length;
  let eduScore = 0;
  if (eduCount >= 1) eduScore += 8;
  eduScore += Math.min(eduWithDetails * 5, 7);
  eduScore = Math.min(eduScore, 15);
  sections.push({
    label: "Education",
    score: eduScore,
    max: 15,
    passed: eduScore >= 8,
    feedback:
      eduCount === 0
        ? "Add at least one education entry."
        : eduWithDetails < eduCount
          ? "Fill in degree, field, and school for all entries."
          : "Education is complete.",
  });

  // ── Skills (15 pts) ───────────────────────────────────────────────────────
  const allSkills = data.skills.flatMap((s) => s.skills).filter(Boolean);
  const skillCategories = data.skills.filter((s) => s.skills.length > 0).length;
  let skillScore = 0;
  if (allSkills.length >= 5) skillScore += 5;
  if (allSkills.length >= 10) skillScore += 5;
  if (skillCategories >= 2) skillScore += 5;
  sections.push({
    label: "Skills",
    score: skillScore,
    max: 15,
    passed: skillScore >= 10,
    feedback:
      allSkills.length === 0
        ? "Add your skills."
        : allSkills.length < 10
          ? `Add more skills (currently ${allSkills.length}). Aim for 10+.`
          : skillCategories < 2
            ? "Organize skills into multiple categories."
            : "Skills section looks strong.",
  });

  // ── Projects (10 pts) ─────────────────────────────────────────────────────
  const projCount = data.projects.length;
  const projWithTech = data.projects.filter(
    (p) => p.technologies && p.technologies.length > 0,
  ).length;
  let projScore = 0;
  if (projCount >= 1) projScore += 5;
  if (projCount >= 2) projScore += 3;
  if (projWithTech >= 1) projScore += 2;
  projScore = Math.min(projScore, 10);
  sections.push({
    label: "Projects",
    score: projScore,
    max: 10,
    passed: projScore >= 5,
    feedback:
      projCount === 0
        ? "Add projects to showcase your work."
        : projWithTech < projCount
          ? "List technologies used in each project."
          : "Projects section looks good.",
  });

  const total = sections.reduce((sum, s) => sum + s.score, 0);
  return { total, sections };
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-400";
  if (score >= 60) return "text-yellow-400";
  if (score >= 40) return "text-orange-400";
  return "text-red-400";
}

export function getScoreLabel(score: number): string {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Fair";
  if (score >= 30) return "Needs Work";
  return "Incomplete";
}
