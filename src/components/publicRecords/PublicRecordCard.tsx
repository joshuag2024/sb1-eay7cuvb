import React, { useState } from 'react';
import { 
  FileText, 
  MapPin, 
  DollarSign, 
  Calendar, 
  User, 
  Building2,
  Heart,
  Share2,
  MessageSquare,
  ExternalLink,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { PublicRecord, DocumentType } from '../../types/publicRecords';
import { formatCurrency } from '../../utils/formatters';

interface PublicRecordCardProps {
  record: PublicRecord;
  onSave?: (recordId: string) => void;
  onContact?: (recordId: string) => void;
  onShare?: (recordId: string) => void;
}

const DOCUMENT_TYPE_CONFIG: Record<DocumentType, {
  label: string;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
}> = {
  deed: {
    label: 'Deed',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    icon: <FileText className="w-4 h-4" />
  },
  mortgage: {
    label: 'Mortgage',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    icon: <Building2 className="w-4 h-4" />
  },
  foreclosure: {
    label: 'Foreclosure',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  pre_foreclosure: {
    label: 'Pre-Foreclosure',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  nod: {
    label: 'Notice of Default',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  reo: {
    label: 'REO',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    icon: <Building2 className="w-4 h-4" />
  },
  tax_lien: {
    label: 'Tax Lien',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    icon: <DollarSign className="w-4 h-4" />
  },
  trust_transfer: {
    label: 'Trust Transfer',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    icon: <FileText className="w-4 h-4" />
  },
  assignment: {
    label: 'Assignment',
    color: 'text-gray-600',
    bgColor: 'bg-gray-50',
    icon: <FileText className="w-4 h-4" />
  },
  release: {
    label: 'Release',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    icon: <FileText className="w-4 h-4" />
  },
  heloc: {
    label: 'HELOC',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    icon: <DollarSign className="w-4 h-4" />
  },
  refinance: {
    label: 'Refinance',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    icon: <TrendingUp className="w-4 h-4" />
  },
  lis_pendens: {
    label: 'Lis Pendens',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    icon: <AlertTriangle className="w-4 h-4" />
  }
};

export function PublicRecordCard({ record, onSave, onContact, onShare }: PublicRecordCardProps) {
  const [saved, setSaved] = useState(false);
  const config = DOCUMENT_TYPE_CONFIG[record.documentType];
  const property = record.property;

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(record.id);
  };

  const getDisplayAmount = () => {
    if (record.saleAmount) return record.saleAmount;
    if (record.loanAmount) return record.loanAmount;
    return null;
  };

  const displayAmount = getDisplayAmount();

  return (
    <div className="bg-white rounded-xl shadow-neu hover:shadow-lg transition-all border border-neutral-100/50 hover:border-accent-100">
      {/* Header */}
      <div className="p-6 border-b border-neutral-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${config.bgColor}`}>
              <div className={config.color}>
                {config.icon}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-primary-600">{config.label}</h3>
              <div className="flex items-center gap-2 text-sm text-primary-400">
                <Calendar className="w-4 h-4" />
                {formatDistanceToNow(record.recordingDate, { addSuffix: true })}
              </div>
            </div>
          </div>

          {/* Risk/Opportunity Indicators */}
          <div className="flex items-center gap-2">
            {record.isDistressed && (
              <span className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-full font-medium">
                Distressed
              </span>
            )}
            {record.opportunityScore && record.opportunityScore > 70 && (
              <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full font-medium">
                High Opportunity
              </span>
            )}
          </div>
        </div>

        {/* Property Address */}
        {property && (
          <div className="flex items-center gap-2 text-primary-600 mb-3">
            <MapPin className="w-4 h-4 text-accent-500" />
            <span className="font-medium">
              {property.address}, {property.city}, {property.state} {property.zipCode}
            </span>
          </div>
        )}

        {/* Amount */}
        {displayAmount && (
          <div className="flex items-center gap-2 text-lg font-semibold text-accent-500 mb-3">
            <DollarSign className="w-5 h-5" />
            {formatCurrency(displayAmount)}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-6 space-y-4">
        {/* Parties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {record.grantorName && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary-400" />
              <div>
                <div className="text-xs text-primary-400">From</div>
                <div className="text-sm font-medium text-primary-600">{record.grantorName}</div>
              </div>
            </div>
          )}
          
          {record.granteeName && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary-400" />
              <div>
                <div className="text-xs text-primary-400">To</div>
                <div className="text-sm font-medium text-primary-600">{record.granteeName}</div>
              </div>
            </div>
          )}
        </div>

        {/* Lender Information */}
        {record.lenderName && (
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary-400" />
            <div>
              <div className="text-xs text-primary-400">Lender</div>
              <div className="text-sm font-medium text-primary-600">{record.lenderName}</div>
            </div>
          </div>
        )}

        {/* Loan Details */}
        {(record.interestRate || record.loanTermMonths) && (
          <div className="flex items-center gap-4 text-sm text-primary-600">
            {record.interestRate && (
              <span>Rate: {record.interestRate}%</span>
            )}
            {record.loanTermMonths && (
              <span>Term: {Math.round(record.loanTermMonths / 12)} years</span>
            )}
          </div>
        )}

        {/* Property Details */}
        {property && (
          <div className="bg-neutral-50 p-4 rounded-lg">
            <h4 className="font-medium text-primary-600 mb-2">Property Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {property.bedrooms && (
                <div>
                  <span className="text-primary-400">Bedrooms:</span>
                  <span className="ml-2 text-primary-600">{property.bedrooms}</span>
                </div>
              )}
              {property.bathrooms && (
                <div>
                  <span className="text-primary-400">Bathrooms:</span>
                  <span className="ml-2 text-primary-600">{property.bathrooms}</span>
                </div>
              )}
              {property.squareFeet && (
                <div>
                  <span className="text-primary-400">Sq Ft:</span>
                  <span className="ml-2 text-primary-600">{property.squareFeet.toLocaleString()}</span>
                </div>
              )}
              {property.yearBuilt && (
                <div>
                  <span className="text-primary-400">Built:</span>
                  <span className="ml-2 text-primary-600">{property.yearBuilt}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Scores */}
        {(record.riskScore || record.opportunityScore) && (
          <div className="flex items-center gap-4">
            {record.riskScore && (
              <div className="flex items-center gap-2">
                <div className="text-xs text-primary-400">Risk Score</div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  record.riskScore > 70 ? 'bg-red-50 text-red-600' :
                  record.riskScore > 40 ? 'bg-yellow-50 text-yellow-600' :
                  'bg-green-50 text-green-600'
                }`}>
                  {record.riskScore}/100
                </div>
              </div>
            )}
            
            {record.opportunityScore && (
              <div className="flex items-center gap-2">
                <div className="text-xs text-primary-400">Opportunity</div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  record.opportunityScore > 70 ? 'bg-green-50 text-green-600' :
                  record.opportunityScore > 40 ? 'bg-yellow-50 text-yellow-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {record.opportunityScore}/100
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-neutral-100 bg-neutral-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 text-sm transition-colors ${
                saved ? 'text-accent-500' : 'text-primary-400 hover:text-accent-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              Save Deal
            </button>
            
            <button
              onClick={() => onShare?.(record.id)}
              className="flex items-center gap-2 text-sm text-primary-400 hover:text-accent-500 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
            
            <button
              onClick={() => onContact?.(record.id)}
              className="flex items-center gap-2 text-sm text-primary-400 hover:text-accent-500 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Contact
            </button>
          </div>

          {record.documentUrl && (
            <button
              onClick={() => window.open(record.documentUrl, '_blank')}
              className="flex items-center gap-2 text-sm text-primary-400 hover:text-accent-500 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Document
            </button>
          )}
        </div>
      </div>
    </div>
  );
}