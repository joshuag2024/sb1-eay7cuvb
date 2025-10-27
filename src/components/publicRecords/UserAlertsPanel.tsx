import React, { useState } from 'react';
import { X, Plus, Bell, Edit, Trash2, ToggleLeft as Toggle } from 'lucide-react';
import { useUserAlerts } from '../../hooks/usePublicRecords';
import { CreateAlertForm } from './CreateAlertForm';
import type { UserAlert } from '../../types/publicRecords';

interface UserAlertsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export function UserAlertsPanel({ isOpen, onClose, userId }: UserAlertsPanelProps) {
  const { alerts, loading, error, createAlert, updateAlert, deleteAlert } = useUserAlerts(userId);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAlert, setEditingAlert] = useState<UserAlert | null>(null);

  const handleCreateAlert = async (alertData: Omit<UserAlert, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      await createAlert(alertData);
      setShowCreateForm(false);
    } catch (error) {
      console.error('Failed to create alert:', error);
    }
  };

  const handleToggleAlert = async (alert: UserAlert) => {
    try {
      await updateAlert(alert.id, { isActive: !alert.isActive });
    } catch (error) {
      console.error('Failed to toggle alert:', error);
    }
  };

  const handleDeleteAlert = async (alertId: string) => {
    if (confirm('Are you sure you want to delete this alert?')) {
      try {
        await deleteAlert(alertId);
      } catch (error) {
        console.error('Failed to delete alert:', error);
      }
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
              Alert Settings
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
            {showCreateForm || editingAlert ? (
              <div className="p-4">
                <CreateAlertForm
                  initialData={editingAlert || undefined}
                  onSubmit={editingAlert ? 
                    (data) => updateAlert(editingAlert.id, data).then(() => setEditingAlert(null)) :
                    handleCreateAlert
                  }
                  onCancel={() => {
                    setShowCreateForm(false);
                    setEditingAlert(null);
                  }}
                />
              </div>
            ) : (
              <>
                {/* Create Alert Button */}
                <div className="p-4 border-b border-neutral-100">
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="w-full flex items-center justify-center gap-2 bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Create New Alert
                  </button>
                </div>

                {/* Alerts List */}
                <div className="p-4">
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent mx-auto" />
                    </div>
                  ) : error ? (
                    <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                      {error}
                    </div>
                  ) : alerts.length === 0 ? (
                    <div className="text-center py-8">
                      <Bell className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                      <h3 className="font-medium text-primary-600 mb-2">No Alerts Yet</h3>
                      <p className="text-sm text-primary-400">
                        Create your first alert to get notified about new public records.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {alerts.map(alert => (
                        <div
                          key={alert.id}
                          className="bg-neutral-50 rounded-lg p-4 border border-neutral-200"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-medium text-primary-600">{alert.name}</h3>
                              <p className="text-sm text-primary-400">
                                {alert.counties.join(', ')} Counties
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleToggleAlert(alert)}
                                className={`p-1 rounded transition-colors ${
                                  alert.isActive 
                                    ? 'text-green-600 hover:bg-green-50' 
                                    : 'text-gray-400 hover:bg-gray-50'
                                }`}
                                title={alert.isActive ? 'Disable alert' : 'Enable alert'}
                              >
                                <Toggle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setEditingAlert(alert)}
                                className="p-1 text-primary-400 hover:text-accent-500 hover:bg-accent-50 rounded transition-colors"
                                title="Edit alert"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteAlert(alert.id)}
                                className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                title="Delete alert"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Alert Details */}
                          <div className="space-y-2 text-sm">
                            {alert.documentTypes && alert.documentTypes.length > 0 && (
                              <div>
                                <span className="text-primary-400">Types:</span>
                                <span className="ml-2 text-primary-600">
                                  {alert.documentTypes.join(', ')}
                                </span>
                              </div>
                            )}
                            
                            {(alert.minLoanAmount || alert.maxLoanAmount) && (
                              <div>
                                <span className="text-primary-400">Amount:</span>
                                <span className="ml-2 text-primary-600">
                                  ${alert.minLoanAmount?.toLocaleString() || '0'} - 
                                  ${alert.maxLoanAmount?.toLocaleString() || '∞'}
                                </span>
                              </div>
                            )}

                            {alert.minRiskScore && (
                              <div>
                                <span className="text-primary-400">Min Risk Score:</span>
                                <span className="ml-2 text-primary-600">{alert.minRiskScore}</span>
                              </div>
                            )}
                          </div>

                          {/* Status Indicator */}
                          <div className="mt-3 pt-3 border-t border-neutral-200">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              alert.isActive 
                                ? 'bg-green-50 text-green-600' 
                                : 'bg-gray-50 text-gray-600'
                            }`}>
                              {alert.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}