import React, { useState } from 'react';
import { User, Mail, Phone } from 'lucide-react';
import { validateEmail, validatePhone } from '../../../utils/validation';

interface BasicInfoFormData {
  name: string;
  email: string;
  phone: string;
}

interface BasicInfoProps {
  onComplete: (data: BasicInfoFormData) => void;
}

export function BasicInfo({ onComplete }: BasicInfoProps) {
  const [formData, setFormData] = useState<BasicInfoFormData>({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name) newErrors.name = 'Name is required';
    if (!validateEmail(formData.email)) newErrors.email = 'Invalid email address';
    if (!validatePhone(formData.phone)) newErrors.phone = 'Invalid phone number';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onComplete(formData);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-neu">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary-500 mb-2 font-serif">
            Create Your Account
          </h2>
          <p className="text-primary-600">
            Join our community of real estate professionals
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            Full Name
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-primary-400 group-focus-within:text-accent-500" />
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="pl-10 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 py-3"
              placeholder="John Smith"
            />
          </div>
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            Email Address
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-primary-400 group-focus-within:text-accent-500" />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="pl-10 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 py-3"
              placeholder="john@example.com"
            />
          </div>
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            Phone Number
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-primary-400 group-focus-within:text-accent-500" />
            </div>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="pl-10 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 py-3"
              placeholder="(555) 123-4567"
            />
          </div>
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-accent-500 hover:bg-accent-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 transition-all transform hover:scale-105"
        >
          Continue
        </button>
      </form>
    </div>
  );
}