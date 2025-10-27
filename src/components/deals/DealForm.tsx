import React, { useState } from 'react';
import { Building2, DollarSign, MapPin, TrendingUp } from 'lucide-react';

interface DealFormProps {
  onSubmit: (dealData: any) => void;
}

export function DealForm({ onSubmit }: DealFormProps) {
  const [formData, setFormData] = useState({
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
    images: [] as File[]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <DollarSign className="w-4 h-4 inline mr-1" />
            Price
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <TrendingUp className="w-4 h-4 inline mr-1" />
            Expected ROI (%)
          </label>
          <input
            type="number"
            value={formData.roi}
            onChange={(e) => setFormData({ ...formData, roi: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Building2 className="w-4 h-4 inline mr-1" />
          Property Type
        </label>
        <select
          value={formData.propertyType}
          onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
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
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <MapPin className="w-4 h-4 inline mr-1" />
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
            className="col-span-2 p-2 border rounded-lg"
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
            className="p-2 border rounded-lg"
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
            className="p-2 border rounded-lg"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
          rows={4}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Images
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => {
            const files = Array.from(e.target.files || []);
            setFormData({ ...formData, images: files });
          }}
          className="w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Post Deal
      </button>
    </form>
  );
}