import React from 'react';
import { X, Bell, Check, Trash2, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useRecordAlerts } from '../../hooks/usePublicRecords';
import { formatCurrency } from '../../utils/formatters';
import type { RecordAlert } from '../../types/publicRecords';

interface RecordAlertsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export function RecordAlertsPanel({ isOpen, onClose, userId }: RecordAlertsPanelProps) {
  const { alerts, loading, error, unreadCount, markAsRead, dismiss } = useRecordAlerts(userId);

  const handleMarkAsRead = async (alert: RecordAlert) => {
    if (alert.status === 'pending' || alert.status === 'sent') {
      await markAsRead(alert.id);
    }
  };

  const handleDismiss = async (alertId: string) => {
    await dismiss(alertId);
  };

  const getAlertIcon = (documentType: string) => {
    switch (documentType) {
      case 'foreclosure':
      case 'pre_foreclosure':
      case 'nod':
        return '🔴';
      case 'tax_lien':
        return '🟡';
      case 'reo':
        return '🟣';
      case 'deed':
        return '🔵';
      case 'mortgage':
      case 'refinance':
        return '🟢';
      default:
        return '📄';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-lg z-50 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-neutral-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-primary-500 flex items-center gap-2">
              <Bell className="w-5 h-5 text-accent-500" />
              Notifications
              {unreadCount > 0 && (
                <span className="bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-50 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-primary-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent mx-auto" />
              </div>
            ) : error ? (
              <div className="p-4">
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              </div>
            ) : alerts.length === 0 ? (
              <div className="text-center py-8 px-4">
                <Bell className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                <h3 className="font-medium text-primary-600 mb-2">No Notifications</h3>
                <p className="text-sm text-primary-400">
                  You'll see notifications here when new public records match your alerts.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {alerts.map(alert => {
                  const record = alert.publicRecord;
                  const property = record?.property;
                  const isUnread = alert.status === 'pending' || alert.status === 'sent';

                  return (
                    <div
                      key={alert.id}
                      className={`p-4 hover:bg-neutral-50 transition-colors ${
                        isUnread ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => handleMarkAsRead(alert)}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className="text-2xl">
                          {record && getAlertIcon(record.documentType)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className={`text-sm font-medium ${
                                isUnread ? 'text-primary-600' : 'text-primary-500'
                              }`}>
                                New {record?.documentType.replace('_', ' ')} Record
                              </h4>
                              
                              {property && (
                                <p className="text-sm text-primary-600 mt-1">
                                  {property.address}, {property.city}, {property.state}
                                </p>
                              )}

                              {record && (record.saleAmount || record.loanAmount) && (
                                <p className="text-sm font-medium text-accent-500 mt-1">
                                  {formatCurrency(record.saleAmount || record.loanAmount || 0)}
                                </p>
                              )}

                              <p className="text-xs text-primary-400 mt-2">
                                {formatDistanceToNow(alert.createdAt, { addSuffix: true })}
                              </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1 ml-2">
                              {isUnread && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMarkAsRead(alert);
                                  }}
                                  className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                                  title="Mark as read"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDismiss(alert.id);
                                }}
                                className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                title="Dismiss"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>

                              {record?.documentUrl && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(record.documentUrl, '_blank');
                                  }}
                                  className="p-1 text-primary-400 hover:text-accent-500 hover:bg-accent-50 rounded transition-colors"
                                  title="View document"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Additional Details */}
                          {record && (
                            <div className="mt-2 text-xs text-primary-400">
                              {record.grantorName && (
                                <div>From: {record.grantorName}</div>
                              )}
                              {record.granteeName && (
                                <div>To: {record.granteeName}</div>
                              )}
                              {record.lenderName && (
                                <div>Lender: {record.lenderName}</div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}