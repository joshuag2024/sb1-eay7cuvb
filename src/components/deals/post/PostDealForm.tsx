import React, { useState } from 'react';
import { Building2, DollarSign, MapPin, TrendingUp, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { ImageUpload } from './ImageUpload';
import type { DealFormData } from '../../../types/deal';

interface PostDealFormProps {
  onSubmit: (data: DealFormData) => Promise<void>;
  isSubmitting: boolean;
  error?: string;
}

export function PostDealForm({ onSubmit, isSubmitting, error }: PostDealFormProps) {
  const { togglePostDeal } = useAuth();
  const [formData, setFormData] = useState<DealFormData>({
    title: '',
    description: '',
    price: '',
    propertyType: '',
    location: {
      address: '',
      city: '',
      state: '',
      zip: ''
    },
    roi: '',
    images: [],
    tags: []
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-neu">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-primary-500 font-serif">Post a New Deal</h2>
        <button
          onClick={togglePostDeal}
          className="flex items-center text-primary-400 hover:text-accent-500"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            placeholder="E.g., Off-Market Duplex in Prime Location"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary-600 mb-1">
              <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
              Price
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              placeholder="Enter price"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-600 mb-1">
              <TrendingUp className="w-4 h-4 inline mr-1 text-accent-500" />
              Expected ROI (%)
            </label>
            <input
              type="number"
              value={formData.roi}
              onChange={(e) => setFormData({ ...formData, roi: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              placeholder="Enter expected ROI"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
            Property Type
          </label>
          <select
            value={formData.propertyType}
            onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            required
          >
            <option value="">Select type</option>
            <option value="single-family">Single Family</option>
            <option value="multi-family">Multi Family</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">
            <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
            Location
          </label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Address"
              value={formData.location.address}
              onChange={(e) => setFormData({
                ...formData,
                location: { ...formData.location, address: e.target.value }
              })}
              className="col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
            <input
              type="text"
              placeholder="City"
              value={formData.location.city}
              onChange={(e) => setFormData({
                ...formData,
                location: { ...formData.location, city: e.target.value }
              })}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
            <input
              type="text"
              placeholder="State"
              value={formData.location.state}
              onChange={(e) => setFormData({
                ...formData,
                location: { ...formData.location, state: e.target.value }
              })}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            rows={4}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-1">Property Images</label>
          <ImageUpload
            images={formData.images}
            onChange={(images) => setFormData({ ...formData, images })}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105 disabled:bg-gray-400 disabled:transform-none disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Publishing...' : 'Publish Deal'}
        </button>
      </form>
    </div>
  );
}