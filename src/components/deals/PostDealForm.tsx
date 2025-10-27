import React, { useState } from 'react';
import { Building2, DollarSign, MapPin, TrendingUp, Image, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import type { Deal } from '../../types/deal';

interface PostDealFormData {
  title: string;
  description: string;
  price: string;
  propertyType: string;
  location: {
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  roi: string;
  images: File[];
  tags: string[];
}

export function PostDealForm() {
  const [formData, setFormData] = useState<PostDealFormData>({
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

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    onDrop: acceptedFiles => {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...acceptedFiles]
      }));
    }
  });

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log('Form data:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-2 border rounded-lg"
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
            className="w-full p-2 border rounded-lg"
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
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Image className="w-4 h-4 inline mr-1" />
          Property Images
        </label>
        <div
          {...getRootProps()}
          className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-blue-500"
        >
          <input {...getInputProps()} />
          <p>Drag & drop images here, or click to select files</p>
        </div>
        
        {formData.images.length > 0 && (
          <div className="mt-4 grid grid-cols-4 gap-4">
            {formData.images.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
      >
        Preview Deal
      </button>
    </form>
  );
}