import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { validateEmail, validatePhone } from '../../utils/validation';

export function ContactSettings() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    email: user?.email || '',
    phone: user?.phone || ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!validatePhone(formData.phone)) {
      setError('Please enter a valid phone number');
      return;
    }

    try {
      // TODO: Implement contact info update
      setSuccess('Contact information updated successfully');
    } catch (err) {
      setError('Failed to update contact information');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-neu">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <Mail className="w-5 h-5 text-accent-500" />
        <span className="text-primary-500">Contact Information</span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
        )}
        {success && (
          <div className="text-green-600 text-sm bg-green-50 p-3 rounded-lg">{success}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            <Mail className="w-4 h-4 inline mr-1 text-accent-500" />
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                email: e.target.value
              }))}
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            <Phone className="w-4 h-4 inline mr-1 text-accent-500" />
            Phone Number
          </label>
          <div className="relative">
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                phone: e.target.value
              }))}
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors transform hover:scale-105"
        >
          Update Contact Info
        </button>
      </form>
    </div>
  );
}