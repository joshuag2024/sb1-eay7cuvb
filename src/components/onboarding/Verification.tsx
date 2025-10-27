import React, { useState } from 'react';
import { Linkedin, CheckCircle } from 'lucide-react';
import type { UserRole } from '../../types/auth';

interface VerificationProps {
  role: UserRole;
  onComplete: (data: { linkedInVerified: boolean; licenseNumber?: string }) => void;
}

export function Verification({ role, onComplete }: VerificationProps) {
  const [licenseNumber, setLicenseNumber] = useState('');
  const [linkedInVerified, setLinkedInVerified] = useState(false);

  const handleLinkedInVerify = () => {
    // Mock LinkedIn verification
    setLinkedInVerified(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      linkedInVerified,
      ...(role === 'broker' || role === 'lender' ? { licenseNumber } : {}),
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-8 text-center">Verify Your Account</h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-blue-600 mr-2" />
              <span className="font-medium">LinkedIn Verification</span>
            </div>
            {linkedInVerified ? (
              <CheckCircle className="w-6 h-6 text-green-500" />
            ) : (
              <button
                type="button"
                onClick={handleLinkedInVerify}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Verify with LinkedIn
              </button>
            )}
          </div>
        </div>

        {(role === 'broker' || role === 'lender') && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {role === 'broker' ? 'MLS Number' : 'NMLS Number'}
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Enter your license number"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              required
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!linkedInVerified}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          Complete Verification
        </button>
      </form>
    </div>
  );
}