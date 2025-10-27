import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Building2, ArrowLeft } from 'lucide-react';
import type { UserRole } from '../../../types/auth';
import { US_STATES, MAJOR_MARKETS } from '../../../utils/states';

interface LocationExperienceProps {
  role: UserRole;
  onComplete: (data: {
    location: string;
    experience: string;
  }) => void;
  onBack: () => void;
}

export function LocationExperience({ role, onComplete, onBack }: LocationExperienceProps) {
  const [formData, setFormData] = useState({
    state: '',
    city: '',
    markets: [''],
    experience: '',
    dealsCompleted: ''
  });

  const [suggestedMarkets, setSuggestedMarkets] = useState<string[]>([]);

  useEffect(() => {
    if (formData.state && MAJOR_MARKETS[formData.state]) {
      setSuggestedMarkets(MAJOR_MARKETS[formData.state]);
    } else {
      setSuggestedMarkets([]);
    }
  }, [formData.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      location: `${formData.city}, ${formData.state}`,
      experience: formData.experience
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
          Back to Role Selection
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-neu space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary-500 mb-3 font-serif">
            Your Location & Experience
          </h2>
          <p className="text-primary-600">
            Tell us where you operate and your real estate experience
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
              Primary Location
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                  required
                >
                  <option value="">Select State</option>
                  {US_STATES.map(state => (
                    <option key={state.code} value={state.code}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <input
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                  required
                />
              </div>
            </div>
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
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, markets: [...prev.markets, ''] }))}
                className="text-accent-500 hover:text-accent-600 text-sm font-medium transition-colors"
              >
                + Add Another Market
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <Clock className="w-4 h-4 inline mr-1 text-accent-500" />
              Years in Real Estate
            </label>
            <select
              value={formData.experience}
              onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            >
              <option value="">Select experience</option>
              <option value="0-2">0-2 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>

          {role === 'investor' && (
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
                Deals Completed (Last 24 Months)
              </label>
              <input
                type="number"
                min="0"
                value={formData.dealsCompleted}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  dealsCompleted: e.target.value 
                }))}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                placeholder="Enter number of deals"
              />
            </div>
          )}
        </div>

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