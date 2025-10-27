import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ProfilePhotoService } from '../services/profile/profilePhotoService';

export function useProfilePhoto() {
  const { user } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadPhoto = async (file: File) => {
    if (!user?.id) return;

    try {
      setIsUploading(true);
      setError(null);
      
      const photoUrl = await ProfilePhotoService.uploadProfilePhoto(user.id, file);
      return photoUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload photo');
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  const deletePhoto = async (filename: string) => {
    if (!user?.id) return;

    try {
      setError(null);
      await ProfilePhotoService.deleteProfilePhoto(user.id, filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete photo');
      throw err;
    }
  };

  return {
    uploadPhoto,
    deletePhoto,
    isUploading,
    error
  };
}