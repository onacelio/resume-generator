import { create } from "zustand";

interface ResumeData {
  name: string;
  position: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  github: string;
  portfolio: string;
  description: string;
}

interface ResumeStore {
  data: ResumeData;
  setData: (newData: Partial<ResumeData>) => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  data: {
    name: "",
    position: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    portfolio: "",
    description: "",
  },
  setData: (newData) =>
    set((state) => ({
      data: { ...state.data, ...newData },
    })),
}));