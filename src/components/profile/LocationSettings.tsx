import React, { useState, useEffect } from 'react';
import { MapPin, Building2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { US_STATES, MAJOR_MARKETS } from '../../utils/states';

export function LocationSettings() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    state: '',
    markets: ['']
  });
  const [suggestedMarkets, setSuggestedMarkets] = useState<string[]>([]);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (formData.state && MAJOR_MARKETS[formData.state]) {
      setSuggestedMarkets(MAJOR_MARKETS[formData.state]);
    } else {
      setSuggestedMarkets([]);
    }
  }, [formData.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // TODO: Implement location update
      setSuccess('Location preferences updated successfully');
    } catch (err) {
      console.error('Failed to update location:', err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-neu">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-accent-500" />
        <span className="text-primary-500">Location Preferences</span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {success && (
          <div className="text-green-600 text-sm bg-green-50 p-3 rounded-lg">{success}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
            Primary State
          </label>
          <select
            value={formData.state}
            onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          >
            <option value="">Select a state</option>
            {US_STATES.map(state => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
            Target Markets
          </label>
          
          {suggestedMarkets.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-primary-600 mb-2">Popular markets in {
                US_STATES.find(state => state.code === formData.state)?.name
              }:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedMarkets.map(market => (
                  <button
                    key={market}
                    type="button"
                    onClick={() => {
                      if (!formData.markets.includes(market)) {
                        setFormData(prev => ({
                          ...prev,
                          markets: [...prev.markets.filter(m => m.trim() !== ''), market]
                        }));
                      }
                    }}
                    className="px-3 py-1 bg-accent-50 text-accent-600 rounded-full text-sm hover:bg-accent-100 transition-colors"
                  >
                    + {market}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            {formData.markets.map((market, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={market}
                  onChange={(e) => {
                    const newMarkets = [...formData.markets];
                    newMarkets[index] = e.target.value;
                    setFormData(prev => ({ ...prev, markets: newMarkets }));
                  }}
                  placeholder="e.g., Dallas-Fort Worth"
                  className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const newMarkets = formData.markets.filter((_, i) => i !== index);
                      setFormData(prev => ({ ...prev, markets: newMarkets }));
                    }}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, markets: [...prev.markets, ''] }))}
            className="mt-2 text-accent-500 hover:text-accent-600 text-sm font-medium transition-colors"
          >
            + Add Another Market
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-accent-500 text-white py-2 rounded-lg hover:bg-accent-600 transition-colors transform hover:scale-105"
        >
          Update Location Preferences
        </button>
      </form>
    </div>
  );
}