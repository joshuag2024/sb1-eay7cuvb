import React, { useState } from 'react';
import { Building2, DollarSign, ArrowLeft } from 'lucide-react';
import type { UserRole } from '../../../types/auth';
import { US_STATES } from '../../../utils/states';

interface RoleQuestionsProps {
  role: UserRole;
  onComplete: (data: any) => void;
  onBack: () => void;
}

export function RoleQuestions({ role, onComplete, onBack }: RoleQuestionsProps) {
  const [formData, setFormData] = useState(() => getInitialState(role));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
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

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-neu space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary-500 mb-3 font-serif">
            {getFormTitle(role)}
          </h2>
          <p className="text-primary-600">
            Help us understand your preferences and requirements
          </p>
        </div>

        {role === 'investor' && <InvestorQuestions formData={formData} setFormData={setFormData} />}
        {role === 'lender' && <LenderQuestions formData={formData} setFormData={setFormData} />}
        {role === 'broker' && <BrokerQuestions formData={formData} setFormData={setFormData} />}
        {role === 'wholesaler' && <WholesalerQuestions formData={formData} setFormData={setFormData} />}

        <button
          type="submit"
          className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105 font-medium"
        >
          Continue
        </button>
      </form>
    </div>
  );
}

function InvestorQuestions({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          What states do you invest in?
        </label>
        <select
          multiple
          value={formData.states}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, option => option.value);
            setFormData({ ...formData, states: selected });
          }}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        >
          {US_STATES.map(state => (
            <option key={state.code} value={state.code}>{state.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Are you a first-time investor?
        </label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="yes"
              checked={formData.isFirstTime === true}
              onChange={() => setFormData({ ...formData, isFirstTime: true })}
              className="mr-2"
            />
            Yes
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="no"
              checked={formData.isFirstTime === false}
              onChange={() => setFormData({ ...formData, isFirstTime: false })}
              className="mr-2"
            />
            No
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Preferred deal size range: ${formData.dealSize.min.toLocaleString()} - ${formData.dealSize.max.toLocaleString()}
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.dealSize.min}
            onChange={(e) => setFormData({
              ...formData,
              dealSize: { ...formData.dealSize, min: parseInt(e.target.value) }
            })}
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.dealSize.max}
            onChange={(e) => setFormData({
              ...formData,
              dealSize: { ...formData.dealSize, max: parseInt(e.target.value) }
            })}
            className="w-full"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Desired ROI percentage range: {formData.roiRange.min}% - {formData.roiRange.max}%
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="100"
            value={formData.roiRange.min}
            onChange={(e) => setFormData({
              ...formData,
              roiRange: { ...formData.roiRange, min: parseInt(e.target.value) }
            })}
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="100"
            value={formData.roiRange.max}
            onChange={(e) => setFormData({
              ...formData,
              roiRange: { ...formData.roiRange, max: parseInt(e.target.value) }
            })}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}

function LenderQuestions({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          What loan types do you offer?
        </label>
        <div className="space-y-2">
          {['DSCR', 'Fix and Flip', 'Rehab', 'Bridge', 'Construction'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.loanTypes.includes(type)}
                onChange={(e) => {
                  const newTypes = e.target.checked
                    ? [...formData.loanTypes, type]
                    : formData.loanTypes.filter((t: string) => t !== type);
                  setFormData({ ...formData, loanTypes: newTypes });
                }}
                className="mr-2"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          What states do you service?
        </label>
        <select
          multiple
          value={formData.states}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, option => option.value);
            setFormData({ ...formData, states: selected });
          }}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        >
          {US_STATES.map(state => (
            <option key={state.code} value={state.code}>{state.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Typical loan size range: ${formData.loanSize.min.toLocaleString()} - ${formData.loanSize.max.toLocaleString()}
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.loanSize.min}
            onChange={(e) => setFormData({
              ...formData,
              loanSize: { ...formData.loanSize, min: parseInt(e.target.value) }
            })}
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.loanSize.max}
            onChange={(e) => setFormData({
              ...formData,
              loanSize: { ...formData.loanSize, max: parseInt(e.target.value) }
            })}
            className="w-full"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Average closing time for loans
        </label>
        <select
          value={formData.closingTime}
          onChange={(e) => setFormData({ ...formData, closingTime: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        >
          <option value="">Select closing time</option>
          <option value="7">7 days or less</option>
          <option value="14">14 days</option>
          <option value="30">30 days</option>
          <option value="45">45+ days</option>
        </select>
      </div>
    </div>
  );
}

function BrokerQuestions({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          What client types do you represent?
        </label>
        <select
          value={formData.clientType}
          onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        >
          <option value="">Select client type</option>
          <option value="investors">Investors</option>
          <option value="lenders">Lenders</option>
          <option value="both">Both</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Preferred property types
        </label>
        <div className="space-y-2">
          {['Single Family', 'Multi Family', 'Commercial', 'Land', 'Industrial'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.propertyTypes.includes(type)}
                onChange={(e) => {
                  const newTypes = e.target.checked
                    ? [...formData.propertyTypes, type]
                    : formData.propertyTypes.filter((t: string) => t !== type);
                  setFormData({ ...formData, propertyTypes: newTypes });
                }}
                className="mr-2"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Do you specialize in off-market or turnkey properties?
        </label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="off-market"
              checked={formData.specialization === 'off-market'}
              onChange={() => setFormData({ ...formData, specialization: 'off-market' })}
              className="mr-2"
            />
            Off-market
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="turnkey"
              checked={formData.specialization === 'turnkey'}
              onChange={() => setFormData({ ...formData, specialization: 'turnkey' })}
              className="mr-2"
            />
            Turnkey
          </label>
        </div>
      </div>
    </div>
  );
}

function WholesalerQuestions({ formData, setFormData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          What property types do you specialize in?
        </label>
        <div className="space-y-2">
          {['Single Family', 'Multi Family', 'Commercial', 'Land'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.propertyTypes.includes(type)}
                onChange={(e) => {
                  const newTypes = e.target.checked
                    ? [...formData.propertyTypes, type]
                    : formData.propertyTypes.filter((t: string) => t !== type);
                  setFormData({ ...formData, propertyTypes: newTypes });
                }}
                className="mr-2"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Typical deal price range: ${formData.dealSize.min.toLocaleString()} - ${formData.dealSize.max.toLocaleString()}
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.dealSize.min}
            onChange={(e) => setFormData({
              ...formData,
              dealSize: { ...formData.dealSize, min: parseInt(e.target.value) }
            })}
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="10000000"
            step="100000"
            value={formData.dealSize.max}
            onChange={(e) => setFormData({
              ...formData,
              dealSize: { ...formData.dealSize, max: parseInt(e.target.value) }
            })}
            className="w-full"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Preferred states for sourcing deals
        </label>
        <select
          multiple
          value={formData.states}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, option => option.value);
            setFormData({ ...formData, states: selected });
          }}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        >
          {US_STATES.map(state => (
            <option key={state.code} value={state.code}>{state.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function getFormTitle(role: UserRole): string {
  switch (role) {
    case 'investor':
      return 'Investment Preferences';
    case 'lender':
      return 'Lending Criteria';
    case 'broker':
      return 'Brokerage Details';
    case 'wholesaler':
      return 'Wholesaling Preferences';
    default:
      return 'Role Preferences';
  }
}

function getInitialState(role: UserRole) {
  const baseState = {
    states: [],
  };

  switch (role) {
    case 'investor':
      return {
        ...baseState,
        isFirstTime: null,
        dealSize: { min: 100000, max: 1000000 },
        roiRange: { min: 8, max: 20 }
      };
    case 'lender':
      return {
        ...baseState,
        loanTypes: [],
        loanSize: { min: 100000, max: 1000000 },
        closingTime: ''
      };
    case 'broker':
      return {
        ...baseState,
        clientType: '',
        propertyTypes: [],
        specialization: ''
      };
    case 'wholesaler':
      return {
        ...baseState,
        propertyTypes: [],
        dealSize: { min: 100000, max: 1000000 }
      };
    default:
      return baseState;
  }
}