import React, { useState } from 'react';
import { PostDealForm } from './PostDealForm';
import { DealService } from '../../../services/deals/dealService';
import { useAuth } from '../../../contexts/AuthContext';
import type { DealFormData } from '../../../types/deal';

export function PostDealContainer() {
  const { user, togglePostDeal } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData: DealFormData) => {
    if (!user) {
      setError('You must be signed in to post a deal');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      // Validate form data
      if (!formData.title || !formData.price || !formData.propertyType || !formData.roi) {
        setError('Please fill in all required fields');
        return;
      }

      await DealService.publishDeal(formData);
      togglePostDeal(); // Close form and return to home
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : 'Failed to publish deal. Please try again.';
      
      console.error('Deal submission error:', {
        message: errorMessage,
        originalError: err
      });
      
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <PostDealForm 
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />
    </div>
  );
}