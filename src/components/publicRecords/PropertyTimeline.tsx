import React from 'react';
import { Calendar, FileText, DollarSign, User, Building2 } from 'lucide-react';
import { format } from 'date-fns';
import { usePropertyTimeline } from '../../hooks/usePublicRecords';
import { formatCurrency } from '../../utils/formatters';
import type { DocumentType } from '../../types/publicRecords';

interface PropertyTimelineProps {
  propertyId: string;
}

const DOCUMENT_TYPE_CONFIG: Record<DocumentType, {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
}> = {
  deed: { label: 'Deed', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
  mortgage: { label: 'Mortgage', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
  foreclosure: { label: 'Foreclosure', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
  pre_foreclosure: { label: 'Pre-Foreclosure', color: 'text-orange-600', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' },
  nod: { label: 'Notice of Default', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
  reo: { label: 'REO', color: 'text-purple-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' },
  tax_lien: { label: 'Tax Lien', color: 'text-yellow-600', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' },
  trust_transfer: { label: 'Trust Transfer', color: 'text-indigo-600', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-200' },
  assignment: { label: 'Assignment', color: 'text-gray-600', bgColor: 'bg-gray-50', borderColor: 'border-gray-200' },
  release: { label: 'Release', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
  heloc: { label: 'HELOC', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
  refinance: { label: 'Refinance', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
  lis_pendens: { label: 'Lis Pendens', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' }
};

export function PropertyTimeline({ propertyId }: PropertyTimelineProps) {
  const { timeline, loading, error } = usePropertyTimeline(propertyId);

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent mx-auto" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
        {error}
      </div>
    );
  }

  if (timeline.length === 0) {
    return (
      <div className="text-center py-8">
        <FileText className="w-12 h-12 text-primary-400 mx-auto mb-4" />
        <h3 className="font-medium text-primary-600 mb-2">No Records Found</h3>
        <p className="text-sm text-primary-400">
          No public records available for this property.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-primary-500 mb-4">Property Timeline</h3>
      
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-neutral-200" />
        
        {timeline.map((record, index) => {
          const config = DOCUMENT_TYPE_CONFIG[record.documentType];
          const isHighRisk = record.riskScore && record.riskScore > 70;
          const isHighOpportunity = record.opportunityScore && record.opportunityScore > 70;
          
          return (
            <div key={record.id} className="relative flex items-start gap-4 pb-6">
              {/* Timeline Dot */}
              <div className={`
                relative z-10 w-12 h-12 rounded-full border-4 ${config.borderColor} ${config.bgColor}
                flex items-center justify-center
                ${isHighRisk ? 'ring-2 ring-red-300' : ''}
                ${isHighOpportunity ? 'ring-2 ring-green-300' : ''}
              `}>
                <FileText className={`w-5 h-5 ${config.color}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className={`bg-white rounded-lg border ${config.borderColor} p-4`}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className={`font-semibold ${config.color}`}>
                        {config.label}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-primary-400 mt-1">
                        <Calendar className="w-4 h-4" />
                        {format(record.recordingDate, 'MMM dd, yyyy')}
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex items-center gap-2">
                      {isHighRisk && (
                        <span className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-full font-medium">
                          High Risk
                        </span>
                      )}
                      {isHighOpportunity && (
                        <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full font-medium">
                          Opportunity
                        </span>
                      )}
                      {record.isDistressed && (
                        <span className="px-2 py-1 bg-orange-50 text-orange-600 text-xs rounded-full font-medium">
                          Distressed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  {(record.saleAmount || record.loanAmount) && (
                    <div className="flex items-center gap-2 text-lg font-semibold text-accent-500 mb-3">
                      <DollarSign className="w-5 h-5" />
                      {formatCurrency(record.saleAmount || record.loanAmount || 0)}
                    </div>
                  )}

                  {/* Parties */}
                  <div className="space-y-2">
                    {record.grantorName && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-primary-400" />
                        <span className="text-primary-400">From:</span>
                        <span className="text-primary-600 font-medium">{record.grantorName}</span>
                      </div>
                    )}
                    
                    {record.granteeName && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-primary-400" />
                        <span className="text-primary-400">To:</span>
                        <span className="text-primary-600 font-medium">{record.granteeName}</span>
                      </div>
                    )}

                    {record.lenderName && (
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-primary-400" />
                        <span className="text-primary-400">Lender:</span>
                        <span className="text-primary-600 font-medium">{record.lenderName}</span>
                      </div>
                    )}
                  </div>

                  {/* Loan Details */}
                  {(record.interestRate || record.loanTermMonths) && (
                    <div className="mt-3 pt-3 border-t border-neutral-100">
                      <div className="flex items-center gap-4 text-sm text-primary-600">
                        {record.interestRate && (
                          <span>Rate: {record.interestRate}%</span>
                        )}
                        {record.loanTermMonths && (
                          <span>Term: {Math.round(record.loanTermMonths / 12)} years</span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Scores */}
                  {(record.riskScore || record.opportunityScore) && (
                    <div className="mt-3 pt-3 border-t border-neutral-100">
                      <div className="flex items-center gap-4">
                        {record.riskScore && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-primary-400">Risk:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              record.riskScore > 70 ? 'bg-red-50 text-red-600' :
                              record.riskScore > 40 ? 'bg-yellow-50 text-yellow-600' :
                              'bg-green-50 text-green-600'
                            }`}>
                              {record.riskScore}/100
                            </span>
                          </div>
                        )}
                        
                        {record.opportunityScore && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-primary-400">Opportunity:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              record.opportunityScore > 70 ? 'bg-green-50 text-green-600' :
                              record.opportunityScore > 40 ? 'bg-yellow-50 text-yellow-600' :
                              'bg-red-50 text-red-600'
                            }`}>
                              {record.opportunityScore}/100
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}