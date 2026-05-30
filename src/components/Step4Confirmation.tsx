'use client';

import { useFormStore } from '@/store/formStore';

interface Props {
  onBack: () => void;
}

export default function Step4Confirmation({ onBack }: Props) {
  const formData = useFormStore((s) => s.formData);
  const setSubmitted = useFormStore((s) => s.setSubmitted);
  const resetForm = useFormStore((s) => s.resetForm);

  const sections = [
    {
      title: 'Personal Information',
      fields: [
        { label: 'Full Name', value: formData.fullName },
        { label: 'Email', value: formData.email },
        { label: 'Phone', value: formData.phone || '—' },
      ],
    },
    {
      title: 'Address Details',
      fields: [
        { label: 'Street', value: formData.street },
        { label: 'City', value: formData.city },
        { label: 'Zip Code', value: formData.zipCode },
        { label: 'Country', value: formData.country },
      ],
    },
    {
      title: 'Account Credentials',
      fields: [
        { label: 'Username', value: formData.username },
        { label: 'Password', value: '•'.repeat(formData.password.length) },
      ],
    },
  ];

  const handleSubmit = () => {
    console.log('Registration submitted:', formData);
    setSubmitted(true);
  };

  const handleReset = () => {
    resetForm();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6 text-gray-800">
        Confirm Your Information
      </h2>

      <div className="space-y-6">
        {sections.map((section) => (
          <div
            key={section.title}
            className="bg-gray-50 rounded-lg p-4 border border-gray-200"
          >
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              {section.title}
            </h3>
            <dl className="space-y-2">
              {section.fields.map((field) => (
                <div key={field.label} className="flex justify-between">
                  <dt className="text-sm text-gray-600">{field.label}</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition cursor-pointer"
        >
          Edit
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition cursor-pointer"
          >
            Submit Registration
          </button>
        </div>
      </div>
    </div>
  );
}
