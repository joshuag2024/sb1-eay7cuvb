import React, { useState } from 'react';
import type { OnboardingData, UserRole } from '../../types/auth';

interface OnboardingQuestionsProps {
  role: UserRole;
  onComplete: (data: Partial<OnboardingData>) => void;
}

export function OnboardingQuestions({ role, onComplete }: OnboardingQuestionsProps) {
  const [formData, setFormData] = useState<Partial<OnboardingData>>({
    role,
    propertyTypes: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-8 text-center">Tell Us About Yourself</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience
          </label>
          <select
            className="w-full p-3 border border-gray-300 rounded-lg"
            value={formData.experience || ''}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            required
          >
            <option value="">Select experience</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5-10">5-10 years</option>
            <option value="10+">10+ years</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="City, State"
            value={formData.location || ''}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Types
          </label>
          <div className="space-y-2">
            {['Single Family', 'Multi Family', 'Commercial', 'Land'].map((type) => (
              <label key={type} className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={formData.propertyTypes?.includes(type)}
                  onChange={(e) => {
                    const types = e.target.checked
                      ? [...(formData.propertyTypes || []), type]
                      : formData.propertyTypes?.filter((t) => t !== type);
                    setFormData({ ...formData, propertyTypes: types });
                  }}
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue
        </button>
      </form>
    </div>
  );
}