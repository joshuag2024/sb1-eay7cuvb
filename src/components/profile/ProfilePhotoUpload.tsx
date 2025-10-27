import React, { useRef } from 'react';
import { Camera, Loader } from 'lucide-react';
import { useProfilePhoto } from '../../hooks/useProfilePhoto';
import { useAuth } from '../../contexts/AuthContext';

interface ProfilePhotoUploadProps {
  currentPhotoUrl?: string;
  name: string;
}

export function ProfilePhotoUpload({ currentPhotoUrl, name }: ProfilePhotoUploadProps) {
  const { uploadPhoto } = useProfilePhoto();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string>(currentPhotoUrl || '');

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setError(null);

      // Upload and get new URL
      const newPhotoUrl = await uploadPhoto(file);
      setPreviewUrl(newPhotoUrl);

    } catch (err) {
      console.error('Failed to upload photo:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload photo');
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
        {isUploading ? 'Uploading...' : 'Click the camera icon to update your profile photo'}
      </div>
    </div>
  );
}