'use client';

import { useFormStore } from '@/store/formStore';
import StepIndicator from './StepIndicator';
import Step1PersonalInfo from './Step1PersonalInfo';
import Step2Address from './Step2Address';
import Step3Account from './Step3Account';
import Step4Confirmation from './Step4Confirmation';

export default function MultiStepForm() {
  const currentStep = useFormStore((s) => s.currentStep);
  const setStep = useFormStore((s) => s.setStep);
  const isSubmitted = useFormStore((s) => s.isSubmitted);
  const resetForm = useFormStore((s) => s.resetForm);

  const handleNext = () => {
    setStep(currentStep + 1);
  };

  const handleBack = () => {
    setStep(currentStep - 1);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h2>
        <p className="text-gray-600 mb-6">Your account has been created. Check the console for details.</p>
        <button
          onClick={resetForm}
          className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition cursor-pointer"
        >
          Register Another
        </button>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step1PersonalInfo onNext={handleNext} />;
      case 1:
        return <Step2Address onNext={handleNext} onBack={handleBack} />;
      case 2:
        return <Step3Account onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Step4Confirmation onBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
        <p className="text-gray-500 text-sm mt-1">
          Step {currentStep + 1} of 4
        </p>
      </div>

      <StepIndicator />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        {renderStep()}
      </div>
    </div>
  );
}
