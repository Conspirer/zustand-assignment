'use client';

import { useForm } from 'react-hook-form';
import { useFormStore } from '@/store/formStore';

type AddressData = {
  street: string;
  city: string;
  zipCode: string;
  country: string;
};

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Address({ onNext, onBack }: Props) {
  const formData = useFormStore((s) => s.formData);
  const updateFormData = useFormStore((s) => s.updateFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressData>({
    defaultValues: {
      street: formData.street,
      city: formData.city,
      zipCode: formData.zipCode,
      country: formData.country,
    },
  });

  const onSubmit = (data: AddressData) => {
    updateFormData(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="text-xl font-semibold mb-6 text-gray-800">
        Address Details
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Street Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('street', { required: 'Street address is required' })}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
              errors.street ? 'border-red-400 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="123 Main Street"
          />
          {errors.street && (
            <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('city', { required: 'City is required' })}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
              errors.city ? 'border-red-400 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="New York"
          />
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Zip Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('zipCode', {
              required: 'Zip code is required',
              pattern: {
                value: /^\d{5}(-\d{4})?$/,
                message: 'Enter a valid zip code (e.g. 12345 or 12345-6789)',
              },
            })}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
              errors.zipCode ? 'border-red-400 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="10001"
          />
          {errors.zipCode && (
            <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country <span className="text-red-500">*</span>
          </label>
          <select
            {...register('country', { required: 'Please select a country' })}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition bg-white ${
              errors.country ? 'border-red-400 bg-red-50' : 'border-gray-300'
            }`}
          >
            <option value="">-- Select Country --</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
            <option value="AU">Australia</option>
            <option value="IN">India</option>
            <option value="JP">Japan</option>
            <option value="BR">Brazil</option>
            <option value="NG">Nigeria</option>
          </select>
          {errors.country && (
            <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition cursor-pointer"
        >
          Back
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition cursor-pointer"
        >
          Next Step
        </button>
      </div>
    </form>
  );
}
