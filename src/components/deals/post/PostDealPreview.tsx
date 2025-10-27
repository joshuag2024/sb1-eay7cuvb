import React, { useState } from 'react';
import { ArrowLeft, Eye, Loader } from 'lucide-react';
import type { DealFormData } from '../../../types/deal';
import { DealCard } from '../card/DealCard';
import { DealService } from '../../../services/deals/dealService';
import { useAuth } from '../../../contexts/AuthContext';

interface PostDealPreviewProps {
  data: DealFormData;
  onEdit: () => void;
  onPublish: () => void;
}

export function PostDealPreview({ data, onEdit, onPublish }: PostDealPreviewProps) {
  const { toggleDeals } = useAuth();
  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState('');

  // Convert form data to deal format for preview
  const previewDeal = {
    id: 'preview',
    userId: 'current-user',
    title: data.title,
    description: data.description,
    price: parseFloat(data.price),
    location: data.location,
    propertyType: data.propertyType,
    roi: parseFloat(data.roi),
    images: data.images.map(file => URL.createObjectURL(file)),
    status: 'active' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    metrics: {
      views: 0,
      likes: 0,
      shares: 0
    },
    engagement: {
      likes: [],
      comments: [],
      shares: []
    }
  };

  const handlePublish = async () => {
    try {
      setIsPublishing(true);
      setError('');
      
      await DealService.publishDeal(data);
      onPublish();
      
      // Show success message and redirect to deals feed
      toggleDeals();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish deal');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary-500 mb-2 font-serif">Preview Your Deal</h2>
        <p className="text-primary-600">Review how your deal will appear to other investors</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-neu">
        <button
          onClick={onEdit}
          className="flex items-center text-primary-600 hover:text-accent-500 transition-colors"
          disabled={isPublishing}
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Edit Deal
        </button>
        <button
          onClick={handlePublish}
          disabled={isPublishing}
          className="flex items-center gap-2 bg-accent-500 text-white px-6 py-3 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105 shadow-lg disabled:bg-neutral-400 disabled:transform-none disabled:cursor-not-allowed"
        >
          {isPublishing ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Publishing...
            </>
          ) : (
            <>
              <Eye className="w-5 h-5" />
              Publish Deal
            </>
          )}
        </button>
      </div>

      <div className="max-w-md mx-auto">
        <DealCard deal={previewDeal} />
      </div>
    </div>
  );
}