'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  username: string;
  password: string;
  confirmPassword: string;
}

interface FormStore {
  currentStep: number;
  formData: FormData;
  isSubmitted: boolean;
  setStep: (step: number) => void;
  updateFormData: (data: Partial<FormData>) => void;
  resetForm: () => void;
  setSubmitted: (val: boolean) => void;
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  zipCode: '',
  country: '',
  username: '',
  password: '',
  confirmPassword: '',
};

export const useFormStore = create<FormStore>()(
  persist(
    (set) => ({
      currentStep: 0,
      formData: initialFormData,
      isSubmitted: false,
      setStep: (step) => set({ currentStep: step }),
      updateFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data },
        })),
      resetForm: () =>
        set({ formData: initialFormData, currentStep: 0, isSubmitted: false }),
      setSubmitted: (val) => set({ isSubmitted: val }),
    }),
    {
      name: 'multi-step-form-storage',
    }
  )
);
