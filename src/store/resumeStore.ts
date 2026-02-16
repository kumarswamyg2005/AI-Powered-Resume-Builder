import { create } from "zustand";
import { ResumeData, ResumeType } from "../types/resume";

interface ResumeStore {
  resumeData: ResumeData;
  selectedTemplate: ResumeType;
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

export const useResumeStore = create<ResumeStore>((set) => ({
  resumeData: initialState,
  selectedTemplate: "chronological",

  setResumeData: (data) =>
    set((state) => ({
      resumeData: { ...state.resumeData, ...data },
    })),

  setSelectedTemplate: (template) => set({ selectedTemplate: template }),

  updatePersonalInfo: (info) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        personalInfo: { ...state.resumeData.personalInfo, ...info },
      },
    })),

  updateSummary: (summary) =>
    set((state) => ({
      resumeData: { ...state.resumeData, summary },
    })),

  addExperience: (experience) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: [...state.resumeData.experience, experience],
      },
    })),

  updateExperience: (id, experience) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.map((exp) =>
          exp.id === id ? { ...exp, ...experience } : exp,
        ),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
      },
    })),

  addEducation: (education) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: [...state.resumeData.education, education],
      },
    })),

  updateEducation: (id, education) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.map((edu) =>
          edu.id === id ? { ...edu, ...education } : edu,
        ),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id),
      },
    })),

  addSkill: (skill) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: [...state.resumeData.skills, skill],
      },
    })),

  updateSkill: (id, skill) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.map((s) =>
          s.id === id ? { ...s, ...skill } : s,
        ),
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.filter((s) => s.id !== id),
      },
    })),

  addProject: (project) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: [...state.resumeData.projects, project],
      },
    })),

  updateProject: (id, project) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.map((p) =>
          p.id === id ? { ...p, ...project } : p,
        ),
      },
    })),

  removeProject: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.filter((p) => p.id !== id),
      },
    })),

  resetResume: () =>
    set({
      resumeData: initialState,
      selectedTemplate: "chronological",
    }),
}));
