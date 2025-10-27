import React, { useState } from 'react';
import { Shield, Linkedin, Award, FileCheck, AlertCircle, ArrowLeft } from 'lucide-react';
import type { UserRole } from '../../../types/auth';

interface VerificationProps {
  role: UserRole;
  onComplete: (data: {
    linkedInVerified: boolean;
    licenseNumber?: string;
    documentsVerified?: boolean;
  }) => void;
  onBack: () => void;
}

export function Verification({ role, onComplete, onBack }: VerificationProps) {
  const [verificationState, setVerificationState] = useState({
    linkedInVerified: false,
    licenseNumber: '',
    documentsVerified: false,
    showSkip: false
  });

  const [rewards, setRewards] = useState({
    profileBadge: false,
    visibilityBoost: false,
    trustScore: 0
  });

  const handleLinkedInVerify = async () => {
    // Mock LinkedIn verification
    setVerificationState(prev => ({ ...prev, linkedInVerified: true }));
    setRewards(prev => ({
      ...prev,
      profileBadge: true,
      trustScore: prev.trustScore + 30,
      visibilityBoost: true
    }));
  };

  const handleLicenseVerify = async () => {
    if (!verificationState.licenseNumber) return;
    
    // Mock license verification
    setVerificationState(prev => ({ ...prev, documentsVerified: true }));
    setRewards(prev => ({
      ...prev,
      trustScore: prev.trustScore + 50
    }));
  };

  const handleComplete = () => {
    onComplete({
      linkedInVerified: verificationState.linkedInVerified,
      licenseNumber: verificationState.licenseNumber,
      documentsVerified: verificationState.documentsVerified
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-primary-400 hover:text-accent-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-neu space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary-500 mb-4 font-serif">
            Verify Your Profile
          </h2>
          <p className="text-primary-600">
            Build trust and increase your visibility to potential matches
          </p>
        </div>

        {/* Rewards Panel */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Verification Rewards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg ${rewards.profileBadge ? 'bg-white shadow-md' : 'bg-gray-100'}`}>
              <Shield className={`w-8 h-8 mb-2 ${rewards.profileBadge ? 'text-blue-600' : 'text-gray-400'}`} />
              <h4 className="font-medium">Verified Badge</h4>
              <p className="text-sm text-gray-600">Stand out with a verified profile badge</p>
            </div>
            <div className={`p-4 rounded-lg ${rewards.visibilityBoost ? 'bg-white shadow-md' : 'bg-gray-100'}`}>
              <Award className={`w-8 h-8 mb-2 ${rewards.visibilityBoost ? 'text-blue-600' : 'text-gray-400'}`} />
              <h4 className="font-medium">Visibility Boost</h4>
              <p className="text-sm text-gray-600">Get more visibility in search results</p>
            </div>
            <div className={`p-4 rounded-lg ${rewards.trustScore > 0 ? 'bg-white shadow-md' : 'bg-gray-100'}`}>
              <FileCheck className={`w-8 h-8 mb-2 ${rewards.trustScore > 0 ? 'text-blue-600' : 'text-gray-400'}`} />
              <h4 className="font-medium">Trust Score: {rewards.trustScore}</h4>
              <p className="text-sm text-gray-600">Earn points for each verification</p>
            </div>
          </div>
        </div>

        {/* Verification Options */}
        <div className="space-y-6">
          {/* LinkedIn Verification */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Linkedin className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold">LinkedIn Verification</h3>
                  <p className="text-sm text-gray-600">Connect your professional profile</p>
                </div>
              </div>
              {!verificationState.linkedInVerified ? (
                <button
                  onClick={handleLinkedInVerify}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Connect
                </button>
              ) : (
                <span className="text-green-600 flex items-center gap-1">
                  <FileCheck className="w-5 h-5" />
                  Verified
                </span>
              )}
            </div>
          </div>

          {/* License Verification for Brokers/Lenders */}
          {(role === 'broker' || role === 'lender') && (
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <div>
                    <h3 className="font-semibold">
                      {role === 'broker' ? 'MLS License' : 'NMLS License'}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Verify your professional license
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter license number"
                    value={verificationState.licenseNumber}
                    onChange={(e) => setVerificationState(prev => ({
                      ...prev,
                      licenseNumber: e.target.value
                    }))}
                    className="flex-1 p-2 border rounded-lg"
                  />
                  <button
                    onClick={handleLicenseVerify}
                    disabled={!verificationState.licenseNumber}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300"
                  >
                    Verify
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Optional Document Upload */}
          {(role === 'investor' || role === 'wholesaler') && (
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <FileCheck className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold">Identity Verification</h3>
                  <p className="text-sm text-gray-600">Upload optional verification documents</p>
                </div>
              </div>
              <input
                type="file"
                className="w-full p-2 border rounded-lg"
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </div>
          )}
        </div>

        {/* Skip Option */}
        <div className="flex justify-between items-center pt-4">
          {!verificationState.showSkip ? (
            <button
              onClick={() => setVerificationState(prev => ({ ...prev, showSkip: true }))}
              className="text-gray-500 hover:text-gray-700"
            >
              Skip verification
            </button>
          ) : (
            <div className="flex items-center gap-2 text-amber-600">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">
                Skipping verification may limit your visibility
              </span>
            </div>
          )}
          
          <button
            onClick={handleComplete}
            className="bg-accent-500 text-white px-6 py-2 rounded-lg hover:bg-accent-600 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}