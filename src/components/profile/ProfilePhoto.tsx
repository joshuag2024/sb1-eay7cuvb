import React, { useRef, useState } from 'react';
import { Camera, Loader } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { processImage } from '../../utils/images';

interface ProfilePhotoProps {
  currentPhotoUrl?: string;
  name: string;
}

export function ProfilePhoto({ currentPhotoUrl, name }: ProfilePhotoProps) {
  const { user, updateProfile } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(currentPhotoUrl || '');

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setError(null);

      // Process and optimize the image
      const processedImage = await processImage(file);
      
      // Update preview immediately
      setPreviewUrl(processedImage);
      
      // Update user profile
      await updateProfile({ avatar: processedImage });

    } catch (err) {
      console.error('Failed to process photo:', err);
      setError(err instanceof Error ? err.message : 'Failed to process photo');
      setPreviewUrl(currentPhotoUrl || '');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="text-center">
      <div className="relative inline-block">
        <div className="w-32 h-32 rounded-full overflow-hidden bg-primary-50 mb-4">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary-50 text-accent-500 text-2xl font-bold">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-0 right-0 p-2 bg-accent-500 text-white rounded-full hover:bg-accent-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
          disabled={isUploading}
        >
          {isUploading ? (
            <Loader className="w-5 h-5 animate-spin" />
          ) : (
            <Camera className="w-5 h-5" />
          )}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePhotoChange}
        className="hidden"
      />

      {error && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded-lg">
          {error}
        </div>
      )}

      <div className="mt-2 text-sm text-primary-600">
        {isUploading ? 'Processing...' : 'Click the camera icon to update your profile photo'}
      </div>
    </div>
  );
}