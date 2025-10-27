import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { validatePassword } from '../../utils/validation';

export function SecuritySettings() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validatePassword(formData.newPassword)) {
      setError('Password must be at least 8 characters with numbers and symbols');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      // TODO: Implement password change
      setSuccess('Password updated successfully');
      setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError('Failed to update password');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-neu">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <Lock className="w-5 h-5 text-accent-500" />
        <span className="text-primary-500">Security Settings</span>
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
            Current Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.currentPassword}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                currentPassword: e.target.value
              }))}
              className="w-full p-3 pr-10 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 hover:text-accent-500"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            New Password
          </label>
          <input
            type="password"
            value={formData.newPassword}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              newPassword: e.target.value
            }))}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            Confirm New Password
          </label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              confirmPassword: e.target.value
            }))}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors transform hover:scale-105"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}