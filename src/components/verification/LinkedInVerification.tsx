import React, { useState } from 'react';
import { Linkedin, CheckCircle, XCircle } from 'lucide-react';

interface LinkedInVerificationProps {
  onVerificationComplete: (success: boolean) => void;
}

export function LinkedInVerification({ onVerificationComplete }: LinkedInVerificationProps) {
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'success' | 'failed'>('pending');

  const handleVerification = async () => {
    try {
      // TODO: Implement actual LinkedIn OAuth
      // For MVP, we'll simulate successful verification
      setVerificationStatus('success');
      onVerificationComplete(true);
    } catch (error) {
      setVerificationStatus('failed');
      onVerificationComplete(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Linkedin className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold">LinkedIn Verification</h3>
        </div>
        {verificationStatus === 'success' ? (
          <CheckCircle className="w-6 h-6 text-green-500" />
        ) : verificationStatus === 'failed' ? (
          <XCircle className="w-6 h-6 text-red-500" />
        ) : null}
      </div>

      <p className="text-gray-600 mb-4">
        Verify your professional identity with LinkedIn to build trust with potential matches.
      </p>

      {verificationStatus === 'pending' && (
        <button
          onClick={handleVerification}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Connect with LinkedIn
        </button>
      )}

      {verificationStatus === 'failed' && (
        <div className="text-red-600 text-sm mt-2">
          Verification failed. Please try again.
        </div>
      )}
    </div>
  );
}