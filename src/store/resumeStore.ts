import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ResumeData, ResumeType } from "../types/resume";

interface ResumeStore {
  resumeData: ResumeData;
  selectedTemplate: ResumeType;
  lastSaved: number | null;
  setResumeData: (data: Partial<ResumeData>) => void;
  setSelectedTemplate: (template: ResumeType) => void;
  updatePersonalInfo: (info: Partial<ResumeData["personalInfo"]>) => void;
  updateSummary: (summary: string) => void;
  addExperience: (experience: ResumeData["experience"][0]) => void;
  updateExperience: (
    id: string,
    experience: Partial<ResumeData["experience"][0]>,
  ) => void;
  removeExperience: (id: string) => void;
  addEducation: (education: ResumeData["education"][0]) => void;
  updateEducation: (
    id: string,
    education: Partial<ResumeData["education"][0]>,
  ) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: ResumeData["skills"][0]) => void;
  updateSkill: (id: string, skill: Partial<ResumeData["skills"][0]>) => void;
  removeSkill: (id: string) => void;
  addProject: (project: ResumeData["projects"][0]) => void;
  updateProject: (
    id: string,
    project: Partial<ResumeData["projects"][0]>,
  ) => void;
  removeProject: (id: string) => void;
  resetResume: () => void;
  importResumeData: (data: ResumeData) => void;
}

const initialState: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resumeData: initialState,
      selectedTemplate: "chronological",
      lastSaved: null,

      setResumeData: (data) =>
        set((state) => ({
          resumeData: { ...state.resumeData, ...data },
          lastSaved: Date.now(),
        })),

      setSelectedTemplate: (template) =>
        set({ selectedTemplate: template, lastSaved: Date.now() }),

      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
          lastSaved: Date.now(),
        })),

      updateSummary: (summary) =>
        set((state) => ({
          resumeData: { ...state.resumeData, summary },
          lastSaved: Date.now(),
        })),

      addExperience: (experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [...state.resumeData.experience, experience],
          },
          lastSaved: Date.now(),
        })),

      updateExperience: (id, experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp,
            ),
          },
          lastSaved: Date.now(),
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter(
              (exp) => exp.id !== id,
            ),
          },
          lastSaved: Date.now(),
        })),

      addEducation: (education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [...state.resumeData.education, education],
          },
          lastSaved: Date.now(),
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu,
            ),
          },
          lastSaved: Date.now(),
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter(
              (edu) => edu.id !== id,
            ),
          },
          lastSaved: Date.now(),
        })),

      addSkill: (skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [...state.resumeData.skills, skill],
          },
          lastSaved: Date.now(),
        })),

      updateSkill: (id, skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((s) =>
              s.id === id ? { ...s, ...skill } : s,
            ),
          },
          lastSaved: Date.now(),
        })),

      removeSkill: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((s) => s.id !== id),
          },
          lastSaved: Date.now(),
        })),

      addProject: (project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [...state.resumeData.projects, project],
          },
          lastSaved: Date.now(),
        })),

      updateProject: (id, project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((p) =>
              p.id === id ? { ...p, ...project } : p,
            ),
          },
          lastSaved: Date.now(),
        })),

      removeProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((p) => p.id !== id),
          },
          lastSaved: Date.now(),
        })),

      resetResume: () =>
        set({
          resumeData: initialState,
          selectedTemplate: "chronological",
          lastSaved: null,
        }),

      importResumeData: (data: ResumeData) =>
        set({
          resumeData: data,
          lastSaved: Date.now(),
        }),
    }),
    {
      name: "ai-resume-builder-data",
      version: 1,
    },
  ),
);
