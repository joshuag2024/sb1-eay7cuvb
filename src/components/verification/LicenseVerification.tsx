import React, { useState } from 'react';
import { FileCheck, AlertCircle } from 'lucide-react';

interface LicenseVerificationProps {
  type: 'MLS' | 'NMLS';
  onVerificationComplete: (success: boolean, licenseNumber: string) => void;
}

export function LicenseVerification({ type, onVerificationComplete }: LicenseVerificationProps) {
  const [licenseNumber, setLicenseNumber] = useState('');
  const [error, setError] = useState('');

  const validateLicense = async () => {
    // Basic validation for MVP
    if (licenseNumber.length < 6) {
      setError('License number must be at least 6 characters');
      return;
    }

    try {
      // TODO: Implement actual license verification API
      // For MVP, we'll accept any valid format
      onVerificationComplete(true, licenseNumber);
    } catch (error) {
      setError('Unable to verify license. Please try again.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        <FileCheck className="w-6 h-6 text-blue-600 mr-2" />
        <h3 className="text-lg font-semibold">{type} License Verification</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {type} License Number
          </label>
          <input
            type="text"
            value={licenseNumber}
            onChange={(e) => {
              setLicenseNumber(e.target.value);
              setError('');
            }}
            className="w-full p-2 border rounded-lg focus:outline-none focus:border-blue-500"
            placeholder={`Enter your ${type} number`}
          />
        </div>

        {error && (
          <div className="flex items-center text-red-600 text-sm">
            <AlertCircle className="w-4 h-4 mr-1" />
            {error}
          </div>
        )}

        <button
          onClick={validateLicense}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Verify License
        </button>
      </div>
    </div>
  );
}