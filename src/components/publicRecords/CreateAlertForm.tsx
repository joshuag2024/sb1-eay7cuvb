import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import type { UserAlert, DocumentType, PropertyType } from '../../types/publicRecords';

interface CreateAlertFormProps {
  initialData?: UserAlert;
  onSubmit: (data: Omit<UserAlert, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onCancel: () => void;
}

const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'foreclosure', label: 'Foreclosure' },
  { value: 'pre_foreclosure', label: 'Pre-Foreclosure' },
  { value: 'nod', label: 'Notice of Default' },
  { value: 'reo', label: 'REO' },
  { value: 'tax_lien', label: 'Tax Lien' },
  { value: 'deed', label: 'Deed' },
  { value: 'mortgage', label: 'Mortgage' },
  { value: 'heloc', label: 'HELOC' },
  { value: 'refinance', label: 'Refinance' }
];

const TEXAS_COUNTIES = [
  'Harris', 'Dallas', 'Tarrant', 'Bexar', 'Travis', 'Collin', 'Denton',
  'Fort Bend', 'Hidalgo', 'El Paso', 'Montgomery', 'Williamson', 'Galveston'
];

export function CreateAlertForm({ initialData, onSubmit, onCancel }: CreateAlertFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    counties: initialData?.counties || [],
    documentTypes: initialData?.documentTypes || [],
    minLoanAmount: initialData?.minLoanAmount || undefined,
    maxLoanAmount: initialData?.maxLoanAmount || undefined,
    minRiskScore: initialData?.minRiskScore || undefined,
    keywords: initialData?.keywords?.join(', ') || '',
    isActive: initialData?.isActive ?? true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Alert name is required');
      return;
    }

    if (formData.counties.length === 0) {
      setError('At least one county must be selected');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      await onSubmit({
        name: formData.name.trim(),
        counties: formData.counties,
        documentTypes: formData.documentTypes.length > 0 ? formData.documentTypes : undefined,
        minLoanAmount: formData.minLoanAmount,
        maxLoanAmount: formData.maxLoanAmount,
        minRiskScore: formData.minRiskScore,
        keywords: formData.keywords ? formData.keywords.split(',').map(k => k.trim()).filter(Boolean) : undefined,
        isActive: formData.isActive
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save alert');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-primary-500">
          {initialData ? 'Edit Alert' : 'Create New Alert'}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="p-2 hover:bg-neutral-50 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-primary-600" />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Alert Name */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Alert Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="e.g., Houston Foreclosures"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          required
        />
      </div>

      {/* Counties */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Counties *
        </label>
        <select
          multiple
          value={formData.counties}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, option => option.value);
            setFormData(prev => ({ ...prev, counties: selected }));
          }}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          size={6}
          required
        >
          {TEXAS_COUNTIES.map(county => (
            <option key={county} value={county}>{county} County</option>
          ))}
        </select>
        <p className="text-xs text-primary-400 mt-1">
          Hold Ctrl/Cmd to select multiple counties
        </p>
      </div>

      {/* Document Types */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Document Types (optional)
        </label>
        <div className="space-y-2 max-h-32 overflow-y-auto border rounded-lg p-3">
          {DOCUMENT_TYPES.map(type => (
            <label key={type.value} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.documentTypes.includes(type.value)}
                onChange={(e) => {
                  const updated = e.target.checked
                    ? [...formData.documentTypes, type.value]
                    : formData.documentTypes.filter(t => t !== type.value);
                  setFormData(prev => ({ ...prev, documentTypes: updated }));
                }}
                className="mr-2 text-accent-500 focus:ring-accent-500"
              />
              <span className="text-sm text-primary-600">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amount Range */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Loan/Sale Amount Range (optional)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min Amount"
            value={formData.minLoanAmount || ''}
            onChange={(e) => setFormData(prev => ({ 
              ...prev, 
              minLoanAmount: e.target.value ? Number(e.target.value) : undefined 
            }))}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          />
          <input
            type="number"
            placeholder="Max Amount"
            value={formData.maxLoanAmount || ''}
            onChange={(e) => setFormData(prev => ({ 
              ...prev, 
              maxLoanAmount: e.target.value ? Number(e.target.value) : undefined 
            }))}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          />
        </div>
      </div>

      {/* Risk Score */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Minimum Risk Score: {formData.minRiskScore || 0}
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={formData.minRiskScore || 0}
          onChange={(e) => setFormData(prev => ({ 
            ...prev, 
            minRiskScore: Number(e.target.value) 
          }))}
          className="w-full accent-accent-500"
        />
      </div>

      {/* Keywords */}
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          Keywords (optional)
        </label>
        <input
          type="text"
          value={formData.keywords}
          onChange={(e) => setFormData(prev => ({ ...prev, keywords: e.target.value }))}
          placeholder="e.g., Bank of America, Wells Fargo"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
        />
        <p className="text-xs text-primary-400 mt-1">
          Separate multiple keywords with commas
        </p>
      </div>

      {/* Active Toggle */}
      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
            className="mr-2 text-accent-500 focus:ring-accent-500"
          />
          <span className="text-sm text-primary-600">Alert is active</span>
        </label>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 flex items-center justify-center gap-2 bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors disabled:bg-gray-400"
        >
          <Save className="w-4 h-4" />
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Alert' : 'Create Alert')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-neutral-200 text-primary-600 rounded-lg hover:bg-neutral-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}